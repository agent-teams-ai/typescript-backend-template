import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readObject } from "./artifacts.ts";
import { repositoryRoot } from "./command.ts";
import { readFeatureProfile } from "./feature-profile.ts";

function record(value: unknown): asserts value is Record<string, unknown> {
  assert.ok(
    typeof value === "object" && value !== null && !Array.isArray(value),
    "cms.profile.invalid",
  );
}
function text(value: unknown): string {
  assert.ok(typeof value === "string" && value.length > 0, "cms.mapping.incomplete");
  return value;
}
function paths(value: unknown): readonly string[] {
  assert.ok(Array.isArray(value), "cms.mapping.incomplete");
  const values: readonly unknown[] = value;
  assert.ok(
    values.every((item): item is string => typeof item === "string" && item.length > 0),
    "cms.mapping.incomplete",
  );
  assert.equal(new Set(values).size, values.length, "cms.mapping.duplicate");
  return values;
}

async function checkCommands(root: string, checks: unknown): Promise<void> {
  const manifest = await readObject(join(root, "package.json"));
  record(manifest.scripts);
  const commands = {
    "architecture:check": "node scripts/check-features.ts",
    "foundation:check": "agent-teams-foundation check",
    test: "node --test tests/**/*.test.ts",
    "test:packed": "node scripts/packed-consumers.ts",
    "test:boundaries": "node scripts/boundary-consumer.ts",
    "test:rename": "node scripts/renamed-consumer.ts",
  };
  assert.deepEqual(
    paths(checks).toSorted(),
    Object.keys(commands)
      .map((name) => `pnpm ${name}`)
      .toSorted(),
    "cms.checks.incomplete",
  );
  for (const [name, command] of Object.entries(commands)) {
    assert.equal(manifest.scripts[name], command, "cms.command.changed");
  }
  const fast = text(manifest.scripts["check:fast"]).split(" && ");
  const complete = text(manifest.scripts.check).split(" && ");
  assert.ok(
    [...fast, ...complete].every((command) => /^pnpm [a-z0-9][a-z0-9:-]*$/u.test(command)),
    "cms.chain.invalid",
  );
  assert.ok(fast.includes("pnpm architecture:check"), "cms.chain.incomplete");
  for (const command of [
    "pnpm check:fast",
    ...Object.keys(commands)
      .filter((name) => name !== "architecture:check")
      .map((name) => `pnpm ${name}`),
  ]) {
    assert.ok(complete.includes(command), "cms.chain.incomplete");
  }
}

/** Checks this adopted starter slice. FMS/Foundation retain source and dependency semantics. */
export async function checkConsumerModuleStandard(root = repositoryRoot): Promise<void> {
  const local = (path: string) => {
    assert.ok(!isAbsolute(path) && !path.split(/[\\/]/u).includes(".."), "cms.path.outside");
    return join(root, path);
  };
  const profilePath = "architecture/consumer-module-standard.json";
  const profile = await readObject(join(root, profilePath));
  const origin = await readObject(
    join(root, "architecture/standards/get-modular-common-assembly.origin.json"),
  );
  const retained = await readFile(
    join(root, "architecture/standards/get-modular-common-assembly.md"),
  );
  assert.deepEqual(
    Object.keys(origin).toSorted(),
    ["anchor", "commit", "path", "repository", "sha256"],
    "cms.origin.invalid",
  );
  assert.equal(origin.repository, "agent-teams-ai/get-modular", "cms.origin.invalid");
  assert.equal(origin.path, "docs/architecture/common-assembly.md", "cms.origin.invalid");
  assert.equal(origin.anchor, "consumer-module-standard", "cms.origin.invalid");
  assert.match(text(origin.commit), /^[a-f0-9]{40}$/u, "cms.origin.invalid");
  assert.match(text(origin.sha256), /^[a-f0-9]{64}$/u, "cms.origin.invalid");
  assert.equal(
    createHash("sha256").update(retained).digest("hex"),
    origin.sha256,
    "cms.retained.digest",
  );
  assert.deepEqual(profile.standard, origin, "cms.pin.drift");
  assert.equal(profile.status, "adopted", "cms.adoption.required");
  assert.deepEqual(profile.exceptions, [], "cms.exception.unsupported");
  assert.equal(
    profile.featureAuthority,
    "architecture/feature-module-standard.json",
    "cms.feature-authority.invalid",
  );
  assert.deepEqual(
    paths(profile.packageAuthority).toSorted(),
    ["package.json", "pnpm-lock.yaml", "pnpm-workspace.yaml"],
    "cms.package-authority.invalid",
  );
  const decision = await readFile(local(text(profile.decisionPath)), "utf8");
  const frontmatter = decision.split("---")[1]?.split("\n") ?? [];
  assert.ok(
    frontmatter.includes(`id: ${text(profile.acceptingDecision)}`) &&
      frontmatter.includes("status: accepted") &&
      frontmatter.includes(`owner: ${text(profile.owner)}`),
    "cms.decision.invalid",
  );
  assert.ok(decision.includes(profilePath), "cms.decision.unlinked");
  const fms = await readFeatureProfile(root);
  const boundaries: (typeof fms.modules)[number][] = [];
  const ordinary: string[] = [];
  for (const module of fms.modules) {
    const manifest = await readObject(join(root, module.root, "package.json"));
    record(manifest.agentTeamsArchitecture);
    const dependencies = [
      manifest.dependencies,
      manifest.peerDependencies,
      manifest.optionalDependencies,
    ].flatMap((value) => {
      if (value === undefined) {
        return [];
      }
      record(value);
      return Object.keys(value);
    });
    if (
      dependencies.some((name) => name.startsWith("@get-modular/")) ||
      text(manifest.agentTeamsArchitecture.role).startsWith("composition")
    ) {
      boundaries.push(module);
    } else {
      ordinary.push(module.sourceRoot);
    }
  }
  assert.deepEqual(
    paths(profile.roots).toSorted(),
    boundaries.map((module) => module.sourceRoot).toSorted(),
    "cms.boundary.mismatch",
  );
  assert.ok(Array.isArray(profile.notAdopted), "cms.not-adopted.invalid");
  const notAdopted: readonly unknown[] = profile.notAdopted;
  const excluded = notAdopted.flatMap((value) => {
    record(value);
    for (const key of ["classification", "rationale", "owner", "reviewTrigger"]) {
      text(value[key]);
    }
    return paths(value.paths);
  });
  assert.deepEqual(excluded.toSorted(), ordinary.toSorted(), "cms.not-adopted.mismatch");
  const contracts = paths(profile.contracts);
  assert.deepEqual(
    contracts.toSorted(),
    fms.modules.flatMap((module) => module.publicApi).toSorted(),
    "cms.contract.mapping",
  );
  record(profile.staticComposition);
  record(profile.liveComposition);
  const composition = [
    profile.staticComposition.entry,
    profile.staticComposition.host,
    profile.staticComposition.cli,
    profile.liveComposition.entry,
  ].map(text);
  assert.deepEqual(
    composition.toSorted(),
    boundaries
      .flatMap((module) => [...module.compositionSurfaces, ...module.moduleComposition])
      .toSorted(),
    "cms.composition.mapping",
  );
  const tests = paths(profile.testMapping);
  // This starter's actual acceptance routes, independent of the adopted mapping.
  for (const required of [
    "tests/document-gm/composition.test.ts",
    "tests/document-gm/conformance.test.ts",
    "tests/document-gm/live-document.test.ts",
    "tests/document/store-contract.ts",
    "tests/document/store-contract.test.ts",
    "tests/consumers/gm-contracts.ts",
    "tests/consumers/gm.ts",
    "tests/consumers/live.ts",
  ]) {
    assert.ok(tests.includes(required), "cms.tests.incomplete");
  }
  for (const path of [
    text(profile.decisionPath),
    ...paths(profile.packageAuthority),
    ...contracts,
    ...composition,
    ...tests,
  ]) {
    assert.ok((await stat(local(path))).isFile(), "cms.path.missing");
  }
  await checkCommands(root, profile.checks);
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  assert.equal(process.argv[2], "--consumer", "Expected --consumer PATH.");
  assert.equal(process.argv.length, 4, "Expected --consumer PATH.");
  await checkConsumerModuleStandard(resolve(text(process.argv[3])));
  process.stdout.write("CMS profile, retained pin, inventory and command bindings PASS\n");
}
