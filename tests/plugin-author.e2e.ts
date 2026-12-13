import assert from "node:assert/strict";
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { isAbsolute, join, sep } from "node:path";
import test from "node:test";
import { repositoryRoot, runNode } from "../scripts/command.ts";
import {
  digest,
  isRecord,
  pluginAuthorProvenance,
  qualifyPluginAuthor,
  readRecord,
} from "../scripts/plugin-author.ts";

type AuthorProfile = Awaited<ReturnType<typeof qualifyPluginAuthor>>;

async function checkReceiverContract(profile: AuthorProfile): Promise<void> {
  const path = join(profile.project, "src/receiver-contract-control.ts");
  // The actual installed declarations must reject each explicit receiver while
  // still accepting ordinary functions and explicitly bound implementations.
  const source = `import type { QuotaPlugin, QuotaSettings, ReviewPlugin, ReviewSettings } from "@ef-qualification/document-review-contract";
const owner = {
  prefix: "bound: ",
  review(this: { prefix: string }, title: string, _settings: ReviewSettings) { return this.prefix + title; },
  format(this: { prefix: string }, finding: string) { return this.prefix + finding; },
};
const ordinary: ReviewPlugin["review"] = (title, _settings) => title;
const boundReview: ReviewPlugin["review"] = owner.review.bind(owner);
const boundFormat: NonNullable<Parameters<ReviewPlugin["review"]>[2]> = owner.format.bind(owner);
const closureReceiver: Parameters<ReviewPlugin["publishFinding"]>[1] = finding => finding.length > 0;
// @ts-expect-error The Host supplies no receiver to an exported review operation.
const receiverReview: ReviewPlugin["review"] = function(this: { prefix: string }, _title: string, _settings: ReviewSettings) { return this.prefix; };
// @ts-expect-error Finding publication also has no caller-supplied receiver.
const receiverPublish: ReviewPlugin["publishFinding"] = function(this: { allowed: boolean }, _finding: string) { return this.allowed; };
// @ts-expect-error Quota exports must work without a caller-supplied receiver.
const receiverQuota: QuotaPlugin["admitQueue"] = function(this: { allowed: boolean }, _queue: string, occupied: number, settings: QuotaSettings) { return { allowed: this.allowed, free: settings.capacity - occupied }; };
// @ts-expect-error Format callbacks must be closures or explicitly bound methods.
const receiverFormat: NonNullable<Parameters<ReviewPlugin["review"]>[2]> = function(this: { prefix: string }, finding: string) { return this.prefix + finding; };
// @ts-expect-error Effect receiver callbacks have the same receiver-free calling convention.
const receiverFinding: Parameters<ReviewPlugin["publishFinding"]>[1] = function(this: { allowed: boolean }, _finding: string) { return this.allowed; };
void [ordinary, boundReview, boundFormat, closureReceiver, receiverReview, receiverPublish, receiverQuota, receiverFormat, receiverFinding];
`;
  await writeFile(path, source, { flag: "wx" });
  try {
    await runNode(
      [join(profile.kit, "node_modules/typescript/bin/tsc"), "--project", "tsconfig.json"],
      profile.project,
      [0],
      profile.node,
      profile.options,
    );
  } finally {
    await rm(path);
  }
}

async function checkProjectJourney(profile: AuthorProfile): Promise<void> {
  const project = profile.evidence.project;
  assert.ok(isRecord(project) && isRecord(project.journey));
  const manifest = await readRecord(join(profile.projectSource, "project.json"));
  assert.equal(project.profile, pluginAuthorProvenance.project.profile);
  assert.deepEqual(project.lmu, {
    version: pluginAuthorProvenance.project.lmu.version,
    sha256: `sha256:${pluginAuthorProvenance.project.lmu.sha256}`,
  });
  assert.equal(project.lock, `sha256:${pluginAuthorProvenance.project.lockSha256}`);
  assert.deepEqual(project.sources, manifest.sources);
  const compilerInputs = project.journey.compilerInputs;
  assert.ok(isRecord(manifest.sources) && Array.isArray(compilerInputs));
  assert.ok(compilerInputs.every((input): input is string => typeof input === "string"));
  assert.deepEqual(compilerInputs.toSorted(), Object.keys(manifest.sources).toSorted());
  assert.ok(isRecord(profile.evidence.installed));
  assert.notEqual(project.journey.pid, profile.evidence.installed.processId);
  const observed = project.journey.observed;
  assert.ok(isRecord(observed));
  assert.equal(observed.completeCandidateCaptures, 3);
  assert.equal(observed.callerSnapshotPreserved, true);
  assert.equal(observed.plannerSnapshotPreserved, true);
  assert.equal(observed.unsupportedEvaluations, 0);
  assert.equal(observed.alteredPlanRefused, "refused");
  assert.equal(observed.lateSelectionAfterStart, true);
  assert.equal(observed.retainedA, "Title length 90 exceeds 80");
  assert.equal(observed.activeB, "Title length 9 exceeds 5");
  assert.equal(observed.configurationOnly, "Title length 7 exceeds 6");
  assert.equal(observed.stalePublication, "stale-project-basis");
  assert.equal(observed.receiverRevocationPreserved, true);
  assert.equal(observed.sameDomainGenerationDifferentInstallations, true);
  assert.equal(observed.disabledReason, "boundary-closed");
  assert.equal(observed.normalRemovedFiles, 5);
  assert.equal(observed.borrowedDataPreserved, true);
  assert.deepEqual(observed.acceptedFindings, ["Title length 9 exceeds 5"]);
  assert.ok(isRecord(observed.synchronousCloseFailure) && isRecord(observed.initialFailure));
  assert.equal(observed.synchronousCloseFailure.originalCloseCalls, 1);
  assert.equal(observed.synchronousCloseFailure.originalRejectionRetained, true);
  assert.equal(observed.initialFailure.originalCleanup, "incomplete");
  assert.equal(observed.initialFailure.retainedDescriptor, true);
  assert.equal(observed.initialFailure.closeAttempts, 1);
  assert.equal(observed.initialFailure.emergencyPhysicalCloseOnly, true);
}

async function retainAvailableEvidence(output: string, retained: string): Promise<void> {
  await mkdir(retained);
  for (const [source, name] of [
    ["result/authoring-evidence.json", "authoring-evidence.json"],
    [
      "result/ef-qualification-external-review-author-0.0.0.tgz",
      "ef-qualification-external-review-author-0.0.0.tgz",
    ],
    ["result/authoring-failure.json", "initial-authoring-failure.json"],
    ["refused-result/authoring-failure.json", "authoring-failure.json"],
    ["provenance.json", "provenance.json"],
  ] as const) {
    try {
      await copyFile(join(output, source), join(retained, name));
    } catch (error) {
      if (!isRecord(error) || error.code !== "ENOENT") {
        throw error;
      }
    }
  }
}

await test(
  "the template author works from a retained standalone kit with an independent editable project",
  { timeout: 600_000 },
  async (context) => {
    const pnpm = process.env.TEMPLATE_PLUGIN_PNPM;
    assert.ok(
      pnpm !== undefined && isAbsolute(pnpm),
      "Set TEMPLATE_PLUGIN_PNPM to the absolute pnpm11.20.0 executable.",
    );
    const retained = process.env.TEMPLATE_PLUGIN_EVIDENCE;
    assert.ok(
      retained === undefined || isAbsolute(retained),
      "TEMPLATE_PLUGIN_EVIDENCE must be a new absolute directory.",
    );
    const temporary = await mkdtemp(join(tmpdir(), "template-plugin-author-"));
    const output = join(temporary, "independent-profile");
    let completed = false;
    context.after(async () => {
      const failures: [string, unknown][] = [];
      try {
        if (retained !== undefined) {
          await retainAvailableEvidence(output, retained);
        }
      } catch (error) {
        failures.push(["Evidence retention", error]);
      }
      try {
        await rm(temporary, { recursive: true, force: true });
      } catch (error) {
        failures.push(["Temporary cleanup", error]);
      }
      for (const [operation, error] of failures) {
        context.diagnostic(`${operation} also failed: ${String(error)}`);
      }
      if (completed && failures.length > 0) {
        throw new AggregateError(
          failures.map(([, error]) => error),
          "Plugin evidence retention or temporary cleanup failed.",
        );
      }
    });
    const tools = process.env.TEMPLATE_PLUGIN_TOOLS;
    const profile = await qualifyPluginAuthor({
      output,
      node: process.env.TEMPLATE_PLUGIN_NODE ?? process.execPath,
      pnpm,
      ...(tools === undefined ? {} : { tools }),
    });
    const metadata = await readRecord(join(profile.project, "package.json"));
    assert.ok(isRecord(metadata.devDependencies));
    assert.deepEqual(Object.keys(metadata.devDependencies), [pluginAuthorProvenance.contract.name]);
    const semanticDependency = metadata.devDependencies[pluginAuthorProvenance.contract.name];
    assert.ok(typeof semanticDependency === "string" && semanticDependency.startsWith("file:"));
    assert.equal(metadata.dependencies, undefined);
    const lock = await readFile(join(profile.project, "pnpm-lock.yaml"), "utf8");
    for (const forbidden of [
      "@extension-foundation/",
      "@get-modular/",
      "live-module-updates",
      "effect@",
      "typescript@",
      "node-or-bun",
    ]) {
      assert.ok(!lock.includes(forbidden), `The author must not acquire ${forbidden}`);
    }
    assert.ok(profile.compilerFiles.includes("document-review-contract"));
    assert.ok(!profile.compilerFiles.includes(repositoryRoot));
    for (const file of profile.compilerFiles.trim().split("\n")) {
      assert.ok(
        file.startsWith(profile.output + sep),
        "The editable project must typecheck without either producer checkout.",
      );
    }
    const evidence = profile.evidence;
    assert.ok(isRecord(evidence.source));
    const sourceFiles = await Promise.all(
      ["index.ts", "title-finding.ts"].map(async (path) => {
        const original = await readFile(join(repositoryRoot, "examples/plugin-author/src", path));
        assert.deepEqual(await readFile(join(profile.project, "src", path)), original);
        return { path, digest: digest(original) };
      }),
    );
    assert.deepEqual(evidence.source.files, sourceFiles);
    assert.equal(
      digest(
        await readFile(join(profile.result, "ef-qualification-external-review-author-0.0.0.tgz")),
      ),
      evidence.archive,
    );
    assert.ok(isRecord(evidence.installed) && isRecord(evidence.restart));
    assert.notEqual(evidence.installed.processId, evidence.restart.processId);
    assert.equal(evidence.installed.checkpoint, evidence.restart.checkpoint);
    assert.ok(isRecord(evidence.installed.conformance));
    assert.equal(evidence.installed.conformance.totalCases, 28);
    assert.ok(isRecord(evidence.installed.lifecycle));
    assert.equal(evidence.installed.lifecycle.receipt, "committed");
    assert.equal(evidence.installed.lifecycle.incompatible, "unsupported-required-revision");
    assert.equal(evidence.installed.lifecycle.replacementDigest, evidence.signedArtifact);
    assert.ok(isRecord(evidence.restart.restart));
    assert.equal(evidence.restart.restart.originalReceiptReplayed, true);
    assert.equal(evidence.restart.restart.stagingEmpty, true);
    await checkReceiverContract(profile);
    await checkProjectJourney(profile);

    const helper = join(profile.project, "src/title-finding.ts");
    const original = await readFile(helper, "utf8");
    assert.ok(original.includes("title.length"));
    await writeFile(helper, original.replace("title.length", "Array.from(title).length"));
    const refused = join(profile.output, "refused-result");
    await runNode(
      [
        profile.cli,
        "--source",
        join(profile.project, "src"),
        "--output",
        refused,
        "--tools",
        profile.tools,
      ],
      profile.project,
      [1],
      profile.node,
      profile.options,
    );
    const failure = await readRecord(join(refused, "authoring-failure.json"));
    assert.equal(failure.status, "failed");
    assert.equal(failure.reason, "semantic-case-failed");
    assert.equal(failure.contractCase, "utf16-over-limit");
    assert.deepEqual(await readdir(refused), ["authoring-failure.json"]);
    context.diagnostic(
      JSON.stringify({
        profile: pluginAuthorProvenance.profile,
        kit: pluginAuthorProvenance.sha256,
        totalCases: 28,
        receiverTypeControls: 5,
        projectProfile: pluginAuthorProvenance.project.profile,
        projectLmu: pluginAuthorProvenance.project.lmu.version,
        knownBadControl: failure.contractCase,
      }),
    );
    completed = true;
  },
);
