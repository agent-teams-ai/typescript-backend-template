import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { readObject } from "../../scripts/artifacts.ts";
import { repositoryRoot, runNode } from "../../scripts/command.ts";

const profilePath = "architecture/consumer-module-standard.json";
const originPath = "architecture/standards/get-modular-common-assembly.origin.json";
const retainedPath = "architecture/standards/get-modular-common-assembly.md";
const reviewPath = "architecture/standards/get-modular-cms-053f057-f9b4a0e.review.tar.gz";

function checkCms(root: string, acceptedCodes: readonly number[] = [0]) {
  return runNode(
    [join(repositoryRoot, "scripts/check-cms.ts"), "--consumer", root],
    root,
    acceptedCodes,
  );
}

await test("the reviewed complete CMS identity and retained comparison are required together", async (context) => {
  const accepted = await checkCms(repositoryRoot);
  assert.match(accepted.stdout, /CMS profile, retained pin, inventory and command bindings PASS/u);

  const root = await mkdtemp(join(tmpdir(), "cms-pin-admission-"));
  context.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, "architecture/standards"), { recursive: true });
  const [profile, origin, retained, review] = await Promise.all([
    readObject(join(repositoryRoot, profilePath)),
    readObject(join(repositoryRoot, originPath)),
    readFile(join(repositoryRoot, retainedPath)),
    readFile(join(repositoryRoot, reviewPath)),
  ]);

  const reject = async (diagnostic: string, changes: Record<string, string | Uint8Array>) => {
    const files = {
      [profilePath]: JSON.stringify(profile),
      [originPath]: JSON.stringify(origin),
      [retainedPath]: retained,
      [reviewPath]: review,
      ...changes,
    };
    await Promise.all(
      Object.entries(files).map(([path, bytes]) => writeFile(join(root, path), bytes)),
    );
    const result = await checkCms(root, [1]);
    assert.ok(result.stderr.includes(diagnostic), result.stderr);
  };

  await reject("cms.pin.drift", { [profilePath]: JSON.stringify({ ...profile, standard: {} }) });

  // Matching profile and retained bytes still cannot authorize a different commit.
  const old = { ...origin, commit: "053f0577e363ffce7dfd0375d5aefe8824ab6ec5" };
  await reject("cms.origin.unreviewed", {
    [profilePath]: JSON.stringify({ ...profile, standard: old }),
    [originPath]: JSON.stringify(old),
  });

  await reject("cms.retained.digest", {
    [retainedPath]: Buffer.concat([retained, Buffer.from("changed")]),
  });
  await reject("cms.review.digest", {
    [reviewPath]: Buffer.concat([review, Buffer.from("changed")]),
  });
});
