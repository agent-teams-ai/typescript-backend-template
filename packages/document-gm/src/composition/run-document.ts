import { assemblyFor, declareModule, input, type Assembly } from "@get-modular/assembly";
import { createScope } from "@get-modular/resources";
import type {
  DocumentStore,
  RenameDocument,
  RenameDocumentResult,
} from "@starter/document-contracts";
import {
  documentEntry,
  StoreCapability,
  type DocumentCapabilities,
} from "../features/document/composition/module.js";

export const borrowedStoreInput = input<DocumentCapabilities>()(
  declareModule({
    moduleId: "starter/host-store",
    implementationId: "starter/host-store/selected",
    owner: { authority: "starter", path: ["node-host"] },
    provides: [StoreCapability.provide()],
    slots: [],
  }),
);

/** One static composition root, shared by production and the native conformance tools. */
export function prepareDocument(api: Assembly<DocumentCapabilities>) {
  return api.prepare({
    profileId: "starter/node",
    modules: [documentEntry],
    roots: { document: documentEntry },
    inputs: { store: borrowedStoreInput },
  });
}

/** The Host owns the store; each prepared feature instance borrows it. */
export async function runDocument(
  store: DocumentStore,
  { title, expectedRevision }: RenameDocument,
): Promise<RenameDocumentResult> {
  const preparation = await prepareDocument(assemblyFor<DocumentCapabilities>());
  if (preparation.status !== "prepared") {
    throw new Error("Document composition was refused.", { cause: preparation });
  }
  const lifetime = createScope({ name: "document-host" });
  await using control = lifetime.control;
  void control;
  const result = await preparation.prepared.run({
    scope: lifetime.resources,
    inputs: { store: { [StoreCapability.id]: store } },
  });
  if (result.status !== "succeeded") {
    throw new Error("Document activation failed.", { cause: result });
  }
  return await result.roots.document.rename({ title, expectedRevision });
}
