import assert from "node:assert/strict";
import { fstatSync } from "node:fs";
import { mkdtemp, open, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { assemblyFor, declareModule, implement } from "@get-modular/assembly";
import { required } from "@get-modular/core";
import { createScope, scoped, type ModuleContext } from "@get-modular/resources";
import { createDocument } from "@starter/document";
import { createMemoryDocumentStore } from "@starter/document/memory";
import {
  DocumentCapability,
  StoreCapability,
  type DocumentCapabilities,
} from "@starter/document-gm-contracts";
import { borrowedStoreInput } from "@starter/document-gm/host";

function refused(outcome: unknown) {
  assert.ok(outcome !== null && typeof outcome === "object");
  assert.ok("status" in outcome && outcome.status === "failed");
  assert.ok("code" in outcome && "phase" in outcome && "created" in outcome);
  assert.equal(outcome.code, "assembly.run.invalid-context");
  assert.equal(outcome.phase, "context");
  assert.deepEqual(outcome.created, []);
}

await test("Document scope admission precedes every factory and pure entries need no scope", async (context) => {
  const directory = await mkdtemp(join(tmpdir(), "document-scope-admission-"));
  context.after(() => rm(directory, { recursive: true, force: true }));
  const store = createMemoryDocumentStore();
  let pureCalls = 0;
  let ownerCalls = 0;
  let descriptor = -1;
  const pure = implement<DocumentCapabilities>()(
    declareModule({
      moduleId: "starter/preflight",
      implementationId: "starter/preflight/pure",
      owner: { authority: "starter", path: ["preflight"] },
      provides: [],
      slots: [],
    }),
    async () => {
      pureCalls += 1;
      return { instance: undefined, capabilities: {} };
    },
  );
  const owned = implement<DocumentCapabilities>()(
    declareModule({
      moduleId: "starter/scope-admission-document",
      implementationId: "starter/scope-admission-document/file",
      owner: { authority: "starter", path: ["scope-admission-document"] },
      provides: [DocumentCapability.provide()],
      slots: [StoreCapability.slot("store", required())],
    }),
    async ({ store: borrowedStore }, { resources }: ModuleContext) => {
      ownerCalls += 1;
      const file = await resources.setup({
        name: "document-file",
        setup: () => open(join(directory, "document.txt"), "w+"),
        cleanup: (value) => value.close(),
      });
      descriptor = file.fd;
      const instance = createDocument(borrowedStore);
      return { instance, capabilities: { [DocumentCapability.id]: instance } };
    },
    scoped,
  );
  const preparation = await assemblyFor<DocumentCapabilities>().prepare({
    profileId: "starter/document-scope-admission",
    modules: [pure, owned],
    roots: { pure, document: owned },
    inputs: { store: borrowedStoreInput },
  });
  assert.ok(preparation.status === "prepared");
  const inputs = { store: { [StoreCapability.id]: store } };
  const { prepared } = preparation;
  const requiresScope: { inputs: typeof inputs } extends Parameters<typeof prepared.run>[0]
    ? false
    : true = true;
  assert.equal(requiresScope, true);
  refused(await Reflect.apply(prepared.run, prepared, [{ inputs }]));
  const valid = createScope({ name: "valid-document-run" });
  await using control = valid.control;
  void control;
  refused(await preparation.prepared.run({ inputs, scope: { ...valid.resources } }));
  const closed = createScope({ name: "closed-document-run" });
  await closed.control.close();
  refused(await preparation.prepared.run({ inputs, scope: closed.resources }));
  const closing = createScope({ name: "closing-document-run" });
  const release = Promise.withResolvers<void>();
  await closing.resources.setup({
    name: "held-cleanup",
    setup: async () => true,
    cleanup: () => release.promise,
  });
  const closingReport = closing.control.close();
  try {
    refused(await preparation.prepared.run({ inputs, scope: closing.resources }));
  } finally {
    release.resolve();
    await closingReport;
  }
  assert.deepEqual([pureCalls, ownerCalls, descriptor], [0, 0, -1]);
  const result = await preparation.prepared.run({ inputs, scope: valid.resources });
  assert.ok(result.status === "succeeded");
  assert.deepEqual([pureCalls, ownerCalls], [1, 1]);
  assert.ok(fstatSync(descriptor).isFile());
  assert.equal(
    (await result.roots.document.rename({ title: "Scoped", expectedRevision: 0 })).status,
    "saved",
  );
  assert.equal((await valid.control.close()).complete, true);
  assert.throws(() => fstatSync(descriptor), { code: "EBADF" });
  const purePreparation = await assemblyFor<DocumentCapabilities>().prepare({
    profileId: "starter/pure-exemption",
    modules: [pure],
    roots: { pure },
  });
  assert.ok(purePreparation.status === "prepared");
  assert.equal((await purePreparation.prepared.run()).status, "succeeded");
  assert.equal(pureCalls, 2);
  assert.equal((await store.load()).status, "found");
});
