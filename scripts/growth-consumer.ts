import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { readObject } from "./artifacts.ts";
import { qualifyConsumerInstall, runPnpm } from "./command.ts";
import { assertCopyPath } from "./copy-consumer.ts";

interface GrowthFeature {
  readonly id: string;
  readonly feature: string;
  readonly source: string;
  readonly consumer: string;
  readonly dependencies: readonly string[];
}

function object(value: unknown): Record<string, unknown> {
  assert.ok(typeof value === "object" && value !== null && !Array.isArray(value));
  return Object.fromEntries(Object.entries(value));
}

function items(value: unknown): readonly unknown[] {
  assert.ok(Array.isArray(value));
  const result: readonly unknown[] = value;
  return result;
}

function replaceOnce(bytes: string, from: string, to: string): string {
  assert.equal(bytes.split(from).length, 2, "Growth fixture expects one maintained insertion point.");
  return bytes.replace(from, to);
}

async function updateText(root: string, path: string, edit: (bytes: string) => string) {
  await assertCopyPath(root, path);
  const target = join(root, path);
  await writeFile(target, edit(await readFile(target, "utf8")));
}

async function updateJson(
  root: string,
  path: string,
  edit: (value: Record<string, unknown>) => void,
) {
  await updateText(root, path, (bytes) => {
    const parsed: unknown = JSON.parse(bytes);
    const value = object(parsed);
    edit(value);
    return JSON.stringify(value, null, 2) + "\n";
  });
}

const packageRoot = (id: string) => "packages/" + id;
const sourceRoot = (id: string) => packageRoot(id) + "/src";
const featureRoot = (feature: GrowthFeature) => sourceRoot(feature.id) + "/features/" + feature.feature;
const apiPath = (feature: GrowthFeature) => featureRoot(feature) + "/application/api.ts";
const consumerPath = (id: string) => "tests/" + id + "/consumer.ts";

function growthFeatures(scope: string): readonly GrowthFeature[] {
  return [
    {
      id: "csv-format",
      feature: "csv",
      dependencies: [],
      source: [
        "/** Encode a text cell without assuming a locale or a storage provider. */",
        'export function encodeCsvField(value: string): string {',
        '  return \'"\' + value.replaceAll(\'"\', \'""\') + \'"\';',
        "}",
      ].join("\n") + "\n",
      consumer: [
        'import { encodeCsvField } from "' + scope + 'csv-format";',
        '',
        'if (encodeCsvField(\'a,"b"\\n\') !== \'"a,""b""\\n"\') {',
        '  throw new Error("The independent CSV consumer received a malformed cell.");',
        '}',
      ].join("\n") + "\n",
    },
    {
      id: "document-export",
      feature: "export",
      dependencies: ["document-contracts", "csv-format"],
      source: [
        'import type { DocumentApi } from "' + scope + 'document-contracts";',
        'import { encodeCsvField } from "' + scope + 'csv-format";',
        "",
        'export type ExportResult =',
        '  | { readonly status: "ready"; readonly content: string }',
        '  | { readonly status: "empty" }',
        '  | { readonly status: "unavailable" };',
        "",
        'export async function exportDocument(source: Pick<DocumentApi, "read">): Promise<ExportResult> {',
        '  const result = await source.read();',
        '  if (result.status !== "found") {',
        '    return result;',
        '  }',
        '  const { title, revision } = result.document;',
        '  return { status: "ready", content: encodeCsvField(title) + "," + String(revision) + "\\r\\n" };',
        '}',
      ].join("\n") + "\n",
      consumer: [
        'import { createDocument } from "' + scope + 'document";',
        'import { createMemoryDocumentStore } from "' + scope + 'document/memory";',
        'import { exportDocument } from "' + scope + 'document-export";',
        "",
        'const document = createDocument(createMemoryDocumentStore());',
        'if ((await exportDocument(document)).status !== "empty") {',
        '  throw new Error("Export must preserve the empty outcome.");',
        '}',
        'const saved = await document.rename({ title: \'A,"B"\', expectedRevision: 0 });',
        'if (saved.status !== "saved") {',
        '  throw new Error("The installed Document must create a revision.");',
        '}',
        'const exported = await exportDocument(document);',
        'if (exported.status !== "ready" || exported.content !== \'"A,""B""",1\\r\\n\') {',
        '  throw new Error("The installed Export and CSV library must compose.");',
        '}',
        'const unavailable = await exportDocument({ read: () => Promise.resolve({ status: "unavailable" }) });',
        'if (unavailable.status !== "unavailable") {',
        '  throw new Error("Export must preserve the unavailable outcome.");',
        '}',
      ].join("\n") + "\n",
    },
  ];
}

async function addPackage(root: string, scope: string, feature: GrowthFeature) {
  const path = packageRoot(feature.id);
  await mkdir(join(root, path));
  await mkdir(join(root, "tests", feature.id));
  await mkdir(join(root, dirname(apiPath(feature))), { recursive: true });
  const template = await readObject(join(root, "packages/document-contracts/package.json"));
  const entry = "./dist/features/" + feature.feature + "/application/api";
  const manifest = {
    ...template,
    name: scope + feature.id,
    exports: { ".": { types: entry + ".d.ts", import: entry + ".js" } },
    agentTeamsArchitecture: { role: "portable-feature", ownerDocument: "architecture.starter" },
    ...(feature.dependencies.length === 0
      ? {}
      : { dependencies: Object.fromEntries(feature.dependencies.map((id) => [scope + id, "workspace:*"])) }),
  };
  const compiler = await readObject(join(root, "packages/document-contracts/tsconfig.json"));
  if (feature.dependencies.length > 0) {
    compiler.references = feature.dependencies.map((id) => ({ path: "../" + id }));
  }
  const files = {
    [path + "/package.json"]: JSON.stringify(manifest, null, 2) + "\n",
    [path + "/tsconfig.json"]: JSON.stringify(compiler, null, 2) + "\n",
    [apiPath(feature)]: feature.source,
    [consumerPath(feature.id)]: feature.consumer,
  };
  for (const [file, bytes] of Object.entries(files)) {
    await writeFile(join(root, file), bytes, { flag: "wx" });
  }
}

function moduleProfile(feature: GrowthFeature) {
  return {
    id: feature.id,
    role: "portable-feature",
    root: packageRoot(feature.id),
    sourceRoot: sourceRoot(feature.id),
    features: [{
      id: feature.feature,
      root: featureRoot(feature),
      layers: [{ role: "application", root: featureRoot(feature) + "/application" }],
    }],
    testRoots: ["tests/" + feature.id],
    generatedRoots: [],
    publicApi: [apiPath(feature)],
    compositionSurfaces: [],
    moduleComposition: [],
    featuresRoots: [sourceRoot(feature.id) + "/features"],
    useEdges: [],
    featureTests: { testRoots: [] },
  };
}

async function addArchitecture(root: string, features: readonly GrowthFeature[]) {
  await updateJson(root, "architecture/feature-module-standard.json", (value) => {
    value.modules = [...items(value.modules), ...features.map(moduleProfile)];
    value.excludedRoots = [...items(value.excludedRoots), ...features.map((f) => packageRoot(f.id) + "/dist")];
  });
  await updateJson(root, "architecture/consumer-module-standard.json", (value) => {
    value.contracts = [...items(value.contracts), ...features.map(apiPath)];
    value.notAdopted = [...items(value.notAdopted), {
      paths: features.map((f) => sourceRoot(f.id)),
      classification: "ordinary portable library and feature",
      rationale: "The fixed semantic and text-format contracts need no dynamic assembly.",
      owner: "architecture",
      reviewTrigger: "independent replacement or cross-feature composition",
    }];
  });
}

async function addBuildScope(root: string, scope: string, features: readonly GrowthFeature[]) {
  await updateJson(root, "package.json", (value) => {
    value.devDependencies = {
      ...object(value.devDependencies),
      ...Object.fromEntries(features.map((f) => [scope + f.id, "workspace:*"])),
    };
  });
  await updateJson(root, "tsconfig.json", (value) => {
    value.references = [...items(value.references), ...features.map((f) => ({ path: packageRoot(f.id) }))];
  });
  await updateJson(root, "tsconfig.quality.json", (value) => {
    value.include = [...items(value.include), ...features.map((f) => sourceRoot(f.id) + "/**/*.ts")];
  });
  await updateJson(root, "toolchain.config.json", (value) => {
    const lint = object(value.lint);
    lint.paths = [...items(lint.paths), ...features.map((f) => sourceRoot(f.id))];
    value.lint = lint;
  });
  await updateJson(root, ".oxlintrc.type-aware.json", (value) => {
    value.overrides = items(value.overrides).map((entry) => {
      const override = object(entry);
      if ("no-restricted-globals" in object(override.rules)) {
        override.files = [...items(override.files), ...features.map((f) => sourceRoot(f.id) + "/**")];
      }
      return override;
    });
  });
}

async function addSourcePolicy(root: string, scope: string, features: readonly GrowthFeature[]) {
  const roots = features.map((f) => "  - " + sourceRoot(f.id) + "\n").join("");
  const csv = features[0];
  const exporting = features[1];
  assert.ok(csv !== undefined && exporting !== undefined);
  const boundary = (feature: GrowthFeature, id: string, allowed: readonly string[]) => [
    "  - id: " + id,
    "    roots: [" + sourceRoot(feature.id) + "]",
    '    packageExports: ["."]',
    "    entrypoints: [" + apiPath(feature) + "]",
    "    allow:",
    "      boundaries: [" + allowed.join(", ") + "]",
    "      packages: " + JSON.stringify(feature.dependencies.map((dep) => scope + dep)),
    "      builtins: []",
    "      runtimeReferences: []",
    "",
  ].join("\n");
  await updateText(root, "architecture/foundation/source-dependencies.yaml", (bytes) => {
    let next = replaceOnce(bytes, "  - scripts\n", roots + "  - scripts\n");
    next = replaceOnce(
      next,
      "  - id: repository.tools\n",
      boundary(csv, "csv.format", []) +
      boundary(exporting, "document.export", ["document.ports", "csv.format"]) +
      "  - id: repository.tools\n",
    );
    const tests = "  - id: repository.tests\n";
    const parts = next.split(tests);
    const before = parts[0];
    const tail = parts[1];
    assert.ok(parts.length === 2 && before !== undefined && tail !== undefined);
    const changed = replaceOnce(tail, "document.host]", "document.host, csv.format, document.export]");
    return before + tests + replaceOnce(
      changed,
      '"@get-modular/core", "@get-modular/resources"]',
      '"@get-modular/core", "@get-modular/resources", ' +
        features.map((f) => JSON.stringify(scope + f.id)).join(", ") + "]",
    );
  });
  await updateText(root, "architecture/package-catalog.yaml", (bytes) => bytes + features.map((f) => [
    "  - id: starter." + f.id,
    "    role: portable-feature",
    "    path: " + packageRoot(f.id),
    "    package_name: " + JSON.stringify(scope + f.id),
    "    owner_document: architecture.starter",
    "",
  ].join("\n")).join(""));
}

async function addInstalledProfiles(root: string) {
  await updateText(root, "scripts/packed-consumers.ts", (bytes) => {
    const anchor = '    { id: "contracts", packages: [contracts], peers: {}, portable: true },';
    const profiles = [
      anchor,
      '    {',
      '      id: "csv-format",',
      '      packages: [packedPackage(packages, "csv-format")],',
      '      peers: {},',
      '      portable: true,',
      '      source: "tests/csv-format/consumer.ts",',
      '    },',
      '    {',
      '      id: "document-export",',
      '      packages: [contracts, feature, packedPackage(packages, "csv-format"), packedPackage(packages, "document-export")],',
      '      peers: {},',
      '      portable: true,',
      '      source: "tests/document-export/consumer.ts",',
      '    },',
    ].join("\n");
    return replaceOnce(bytes, anchor, profiles);
  });
}

/** Extend only the disposable, already qualified copy; never change a retained project. */
export async function qualifyGrowth(root: string, scope: string): Promise<void> {
  await assertCopyPath(root, "packages", "directory");
  await assertCopyPath(root, "tests", "directory");
  const features = growthFeatures(scope);
  for (const feature of features) {
    await addPackage(root, scope, feature);
  }
  await addArchitecture(root, features);
  await addBuildScope(root, scope, features);
  await addSourcePolicy(root, scope, features);
  await addInstalledProfiles(root);
  await qualifyConsumerInstall(root);
  await runPnpm(["clean"], root);
  await runPnpm([
    "exec", "stack-toolchain", "fix", "--", "scripts/packed-consumers.ts",
    ...features.flatMap((f) => [apiPath(f), consumerPath(f.id)]),
  ], root);
  await runPnpm(["quality:topology:write"], root);
  await runPnpm(["check:fast"], root);
  await runPnpm(["foundation:check"], root);
  const packed = await runPnpm(["test:packed"], root);
  for (const feature of features) {
    assert.ok(packed.stdout.includes(feature.id + ": native archive, frozen install, declarations, runtime and closure PASS"));
  }
  process.stdout.write("Growth: Document Export and independent CSV library, architecture, build and installed consumers PASS\n");
}
