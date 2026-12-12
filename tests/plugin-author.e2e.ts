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

await test(
  "the template author works from a retained standalone kit with an independent editable project",
  { timeout: 600_000 },
  async (context) => {
    const pnpm = process.env.TEMPLATE_PLUGIN_PNPM;
    assert.ok(
      pnpm !== undefined && isAbsolute(pnpm),
      "Set TEMPLATE_PLUGIN_PNPM to the absolute pnpm11.20.0 executable.",
    );
    const temporary = await mkdtemp(join(tmpdir(), "template-plugin-author-"));
    context.after(() => rm(temporary, { recursive: true, force: true }));
    const tools = process.env.TEMPLATE_PLUGIN_TOOLS;
    const profile = await qualifyPluginAuthor({
      output: join(temporary, "independent-profile"),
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
    const retained = process.env.TEMPLATE_PLUGIN_EVIDENCE;
    if (retained !== undefined) {
      assert.ok(isAbsolute(retained), "TEMPLATE_PLUGIN_EVIDENCE must be a new absolute directory.");
      await mkdir(retained);
      for (const name of [
        "authoring-evidence.json",
        "ef-qualification-external-review-author-0.0.0.tgz",
      ]) {
        await copyFile(join(profile.result, name), join(retained, name));
      }
      await copyFile(
        join(refused, "authoring-failure.json"),
        join(retained, "authoring-failure.json"),
      );
      await copyFile(join(profile.output, "provenance.json"), join(retained, "provenance.json"));
    }
    context.diagnostic(
      JSON.stringify({
        profile: pluginAuthorProvenance.profile,
        kit: pluginAuthorProvenance.sha256,
        totalCases: 28,
        knownBadControl: failure.contractCase,
      }),
    );
  },
);
