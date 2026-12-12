import { declareModule, implement } from "@get-modular/assembly";
import { required } from "@get-modular/core";
import { createDocument } from "@starter/document";
import {
  DocumentCapability,
  StoreCapability,
  type DocumentCapabilities,
} from "@starter/document-gm-contracts";

export { DocumentCapability, StoreCapability } from "@starter/document-gm-contracts";
export type { DocumentCapabilities, DocumentContracts } from "@starter/document-gm-contracts";

export const documentEntry = implement<DocumentCapabilities>()(
  declareModule({
    moduleId: "starter/document",
    implementationId: "starter/document/portable",
    owner: { authority: "starter", path: ["document"] },
    provides: [DocumentCapability.provide()],
    slots: [StoreCapability.slot("store", required())],
  }),
  async ({ store }) => {
    const instance = createDocument(store);
    return { instance, capabilities: { [DocumentCapability.id]: instance } };
  },
);
