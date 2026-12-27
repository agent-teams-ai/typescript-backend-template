import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { assertReviewedCmsPin } from "../../scripts/check-cms.ts";

const origin: unknown = JSON.parse(
  await readFile(
    new URL(
      "../../architecture/standards/get-modular-common-assembly.origin.json",
      import.meta.url,
    ),
    "utf8",
  ),
);
const retained = await readFile(
  new URL("../../architecture/standards/get-modular-common-assembly.md", import.meta.url),
);
const review = await readFile(
  new URL(
    "../../architecture/standards/get-modular-cms-053f057-f9b4a0e.review.tar.gz",
    import.meta.url,
  ),
);

await test("the reviewed complete CMS identity and retained comparison are required together", () => {
  assert.doesNotThrow(() => {
    assertReviewedCmsPin(origin, origin, retained, review);
  });
  assert.throws(() => {
    assertReviewedCmsPin(origin, {}, retained, review);
  }, /cms.pin.drift/u);
  const old = {
    repository: "agent-teams-ai/get-modular",
    path: "docs/architecture/common-assembly.md",
    anchor: "consumer-module-standard",
    commit: "053f0577e363ffce7dfd0375d5aefe8824ab6ec5",
    sha256: "10ab5f59997da8163b24fdab534d73782ef3bfe0af6365f110f99ad1b8a2de4c",
  };
  assert.throws(() => {
    assertReviewedCmsPin(old, old, retained, review);
  }, /cms.origin.unreviewed/u);
  assert.throws(() => {
    assertReviewedCmsPin(origin, origin, Buffer.concat([retained, Buffer.from("changed")]), review);
  }, /cms.retained.digest/u);
  assert.throws(() => {
    assertReviewedCmsPin(origin, origin, retained, Buffer.concat([review, Buffer.from("changed")]));
  }, /cms.review.digest/u);
});
