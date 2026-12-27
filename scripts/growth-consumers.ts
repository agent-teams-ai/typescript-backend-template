import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { readObject } from "./artifacts.ts";
import { assertCopyPath } from "./copy-consumer.ts";

function object(value: unknown): Record<string, unknown> {
  assert.ok(typeof value === "object" && value !== null && !Array.isArray(value));
  return Object.fromEntries(Object.entries(value));
}
function items(value: unknown): readonly unknown[] {
  assert.ok(Array.isArray(value));
  const result: readonly unknown[] = value;
  return result;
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
    const value = object(JSON.parse(bytes) as unknown);
    edit(value);
    return JSON.stringify(value, null, 2) + "\n";
  });
}
function replaceOnce(bytes: string, from: string, to: string): string {
  assert.equal(bytes.split(from).length, 2, "Growth expects one maintained insertion point.");
  return bytes.replace(from, to);
}
const consumerPath = (id: string) => "tests/" + id + "/consumer.ts";

export async function addInstalledProfiles(root: string, scope: string) {
  await updateJson(root, "toolchain.config.json", (value) => {
    const consumers = object(value.consumers);
    consumers.profiles = [
      ...items(consumers.profiles),
      {
        id: "csv-format",
        packages: [scope + "csv-format"],
        entry: consumerPath("csv-format"),
        portable: true,
      },
      {
        id: "document-export",
        packages: [
          scope + "document-contracts",
          scope + "document",
          scope + "csv-format",
          scope + "document-export",
        ],
        entry: consumerPath("document-export"),
        portable: true,
      },
    ];
    value.consumers = consumers;
  });
  await updateText(root, "scripts/packed-consumers.ts", (bytes) => {
    const anchor = '    { id: "contracts", packages: [contracts], peers: {}, portable: true },';
    const profiles = [
      anchor,
      "    {",
      '      id: "csv-format",',
      '      packages: [packedPackage(packages, "csv-format")],',
      "      peers: {},",
      "      portable: true,",
      '      source: "tests/csv-format/consumer.ts",',
      "    },",
      "    {",
      '      id: "document-export",',
      '      packages: [contracts, feature, packedPackage(packages, "csv-format"), packedPackage(packages, "document-export")],',
      "      peers: {},",
      "      portable: true,",
      '      source: "tests/document-export/consumer.ts",',
      "    },",
    ].join("\n");
    return replaceOnce(bytes, anchor, profiles);
  });
}

export function assertNativeGrowthConsumers(
  stdout: string,
  scope: string,
  ids: readonly string[],
): void {
  const nativeLine = stdout
    .split("\n")
    .find((line) => line.startsWith('{"schemaVersion":1,"command":"consumer:check"'));
  assert.ok(nativeLine !== undefined, "Growth must execute the native installed-consumer gate.");
  const native = object(JSON.parse(nativeLine) as unknown);
  const details = object(native.details);
  assert.equal(native.exitCode, 0);
  assert.equal(native.status, "passed");
  for (const id of ids) {
    assert.ok(items(details.profiles).includes(id));
    assert.ok(items(details.packages).includes(scope + id));
  }
}
