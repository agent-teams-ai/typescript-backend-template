# TypeScript Foundation starter — implementation plan

## Construction signal and CMS review — 26 December 2026

The current pin moves from `0a7d5ed2b0a95d517ffcd3dac94373d1164a5f64` to
`053f0577e363ffce7dfd0375d5aefe8824ab6ec5`, retaining complete upstream bytes
with SHA-256 `10ab5f59997da8163b24fdab534d73782ef3bfe0af6365f110f99ad1b8a2de4c`.
The reviewed delta adds the aggregate diagnostic candidate-reference allocation
ceiling and its early refusal; it changes no construction or cleanup ownership.
The current profile, origin and owner guide use that pin. Existing CMS retained-
byte/pin rejecting controls remain required through `test:boundaries`.
The pin review does not qualify the registry Assembly 0.8.0 artifact at the newly
documented diagnostic ceiling: that source-versus-registry qualification remains
with the GM provider. This starter's one implementation and one borrowed input
stay far below it; no upper-bound package claim follows from the consumer test.

Both the native preparation owner and Assembly construction now use the same
signal. The focused live test checks that exact signal and holds a real file
while construction is pending, then observes LMU 0.4.0 shutdown, failed late
preparation, no publication and actual cleanup after settlement. Existing failed
preparation and held-invocation tests remain part of the same route. This is
version-bound observation, not a permanent requirement that LMU lack cancellation.

The reusable gap belongs to LMU's preparation/custody contract: a stop request
must reach a construction-only signal before pending `prepare()` settles while
native cleanup still waits for that settlement. A consumer-local stop manager or
wrapper would duplicate that owner. The two consumer changes are one argument
each; no shared wrapper is warranted. Native Effect and the existing LMU/lifecycle
ownership choice are recorded in the [owner guide](docs/owners/starter.md#use-the-complete-supported-lifecycle).
The ordinary Promise/Resources profile stays selected; real cooperative
construction cancellation awaits the upstream contract and installed qualification.

## Published EF 0.2.0 archives — 25 December 2026

**Status: CLOSED. This is the current kit cohort.**

The plugin-author kit now comes from the EF release commit
`d05149a0074198504dd24edbc02f24c008098deb`
([package run](https://github.com/agent-teams-ai/extension-foundation/actions/runs/51730168549),
artifact `17828480407`). Its Core `0.2.0`, node-artifact `0.2.0` and
artifact-planner `0.2.0` archives have the same SHA-256 as the npm tarballs, so
the template no longer depends on unpublished bytes of those three libraries.
The kit still carries its private `0.0.0` TEST packages. The
[provenance record](tests/fixtures/plugin-author/provenance.json) owns the exact
identities. The kit keeps local `file:` references because its frozen lock and
digests are part of the qualification. The semantic contract image is unchanged.
This closes the pending migration recorded in
[the 21 December trial](plans/ef-main-template-test-20261221.json). The sections
below are the history of the earlier private cohorts.

## Current EF multi-plugin adoption — 13 December 2026

**Historical record, superseded by the 0.2.0 section above. Status at that time:
OPEN — matched successor and native executable acceptance passed on
the recorded code checkpoint; final documentation-head checks and merge remain.**
The historical baseline is [Template #8](https://github.com/agent-teams-ai/typescript-foundation-template/pull/8)
at `9607f88c953e607d1a61fabf6ed307898ee99ceb`. Its provenance selected EF
`246fb4b1fd34623d2733ad72d7640e7318384c5d`, which includes EF #96 and #98.
Do not discard that successful one-executable-domain evidence or mix private
`0.0.0` archives from different cohorts.

### Selected successor: EF #100

The owner merged [#100](https://github.com/agent-teams-ai/extension-foundation/pull/100)
at `7cbfc64d16f4fbffd4330a05eb9249a7b0243b3d`. Its actual-main CI, Package
conformance, Plugin qualification and Docs workflows all succeeded.
The [source-bound package run](https://github.com/agent-teams-ai/extension-foundation/actions/runs/49129526105)
produced artifact `16683276057`, ZIP SHA-256
`5d25ab8198da8b32b30cae73b6312ff1bd7764a328273a6a24f35455dbf0ebc4`.
The original ZIP and retained kit were verified; 39 manifest-listed
archive/file digests match. A read-only GitHub transfer independently verified
both digests; the resulting Git blob matches the original local kit.
The [new exact provenance](tests/fixtures/plugin-author/provenance.json) binds
the retained kit and unchanged contract image. Provider PostgreSQL
reconstruction and scale results remain provider-only observations.

The implemented acceptance now observes both independent domains, the original
old archive/contract identity with a newly signed envelope, the exact
dependency closure and a forbidden runtime-import refusal. The disposable
copy also exercises native Foundation Plan/review/Apply, two new package
boundaries, the Export read port and the independent CSV library.

### Executed template qualification — 13 December 2026

At exact source `319b09ff38b1bada5f7b59163bbf58f868f78c6f`, the
[completed CI 49141247903](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/49141247903)
passed both Node 24.22.3 and Node 26.12.1. Each lane ran 50 tests with no
failures, native Foundation checks, baseline archive consumers, rejecting
CMS controls, independent renamed copy and actual native Plan/Apply of two
new library boundaries. Both lanes reported the completed Export/CSV
architecture, build and installed-consumer journey. The scaffold transaction
workspace retains its native evidence until the disposable operation ends;
the new development copy verifies the original files, Plan and Receipt,
then registers both source and suppression-policy roots. Earlier red runs
identified invalid JSON cleanup arguments, package formatting and orphaned
native retirement evidence; none is counted as success.

Node 26 additionally passed the independent EF #100 gate with 28 semantic
cases, five receiver controls, two independent domains, exact historical
executable compatibility, locked `strip-ansi-v1` authoring and native
negative controls. The [retained evidence artifact](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/49141247903/artifacts/16687965739)
has ZIP digest
`sha256:b2299ee5993ca41572a3bb998d76ca04a32c4796a904404a9978bf5c6bec30b0`.
The earlier actual EF execution at `01712ba8` also passed; its original
[artifact 16686479497](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/49139070404/artifacts/16686479497)
was independently downloaded and both produced archive digests checked.

The [managed Docs run 49141248103](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/49141248103),
repository admission and dependency review succeeded on the same code
checkpoint. The original historical receipts remain unchanged. The final
documentation successor and actual main still require their own checks.

### Historical #99 observation and scope

EF [#99](https://github.com/agent-teams-ai/extension-foundation/pull/99) merged at
`4e094b3437f9c585a8447b9b43cb8974374570f9`. Its actual-main
[Package conformance](https://github.com/agent-teams-ai/extension-foundation/actions/runs/49119674181),
[Plugin qualification](https://github.com/agent-teams-ai/extension-foundation/actions/runs/49119674111) and
[CI](https://github.com/agent-teams-ai/extension-foundation/actions/runs/49119674117) succeeded. The package run reports the
nonexpired artifact `16679091837` (`qualified-extension-packages`),
ZIP digest `sha256:e28c0ffd7a16815a467c3613e6224576e1be011ca981f0cb1ad5b82374972f18`.
The original provider ZIP was downloaded and its SHA-256 matched GitHub.
The previous original ZIP (artifact `16647558246`) was also downloaded and
matched its retained provenance. At this earlier observation the template still referenced that older kit. The new provider
[reference](https://github.com/agent-teams-ai/extension-foundation/blob/main/fixtures/composed-review-consumer/README.md#compose-independent-domains-in-one-project) adds two useful owner domains
and a shared inert artifact, preserved old artifact compatibility evidence
and an opt-in pinned dependency authoring profile. It does not qualify a
generic Host, all npm packages or multi-domain transactions.
EF release [#97](https://github.com/agent-teams-ai/extension-foundation/pull/97) remains separate and open at this observation.

### Exact artifact comparison (read-only, 13 December 2026)

48 manifest, source, lock, archive and receipt identity comparisons passed
against the actual downloaded #99 kit. The original old and new contract and
reference-author archives are byte-identical; the embedded old reference
archive also matches both. The kit itself changed. The new producer reports:

- Kit SHA-256 `9c14c91e90704545bfc27e1af714a0bcfa8ea760e5bdf5d86fdcd699e1325935`.
- Kit manifest SHA-256 `4956f784e92c317204fd21f80231b10775339c2814159f65aef74499ca1bfc7c`.
- Project manifest SHA-256 `e2a8e8c034dab39d52c769120ed73dee198659f4b6d3492bc4b49a90a01f9b7b`.
- Project lock remains byte-identical to the existing selected lock; the
  outer kit lock changed. The semantic contract archive remains byte-identical
  to the existing template's recorded contract digest.

The native `project-review-journey.json` reports two Review evaluations,
one Quota evaluation, unchanged Quota head, retained Quota resource,
drained Quota, useful Review after removal and three released owned files.
The `compatibility` record reports `oldBytesUsed: true`; the old archive and
semantic declarations are retained, while the signed envelope is reissued for
the new single/multi-domain selection. This is executable/contract compatibility,
not a claim that the previous signed envelope's digest remained unchanged.
The `dependency-authoring-evidence.json` reports `passed`, 28 semantic cases,
the exact dependency closure and license digests and orderly restart.
These are inspected producer observations, not an executed new template run.

### Review continuation: practical project growth

The 40-area follow-up review found three concrete growth issues in the existing
starter tooling: cleanup enumerated four original package names, native packing
could silently include a package without an installed consumer, and the CMS
mapping treated the original two composition routes as the only possible ones.
The bounded correction derives cleanup from adopted Library package roots,
requires installed-consumer coverage, and retains the original CMS routes
while checking additional FMS-declared composition through native layout.
New positive/refusing controls cover growth, cleanup preflight and missing
consumer registration; the additional root exercises the native CMS path.
The later growth increment adds the real second feature/library scenario; its exact-head execution is recorded separately.
No new resolver, generator, runtime framework, policy engine or owner registry.

### Required adoption steps

1. Obtain the original successful provider artifact via authenticated normal
   delivery. Verify source closure, ZIP digest, all native archive digests,
   manifests, locks and toolchain. Compare the contract bytes and provenance;
   update the complete matching cohort (including retained contract image)
   together only after verification. If the release or source changes, review
   the new owner receipt before selecting it. Never reconstruct a supposedly
   original old signed artifact or edit its historical receipt.
2. Preserve the existing independent author and one-domain E2E. Add explicit
   native observations for two useful domains, one shared inert requirement,
   late addition, Review A-to-B with admitted A and unaffected Quota, removal
   of Quota without restarting Review, independently owned cleanup and
   current-authority refusal. Confirm exact selected descriptors, unchanged
   sibling closure/head and native lifecycle, not just final booleans.
   Use the existing EF kit/GM/Effect/LMU APIs, not a new registry or coordinator.
3. Consume the producer's unchanged old executable/declarations and compatibility
   witness in the new installed cohort. Assert the original archive and executable
   identity separately from the reissued signed envelope and its new identity;
   retain actual rejection of unsupported revisions. Keep EF payload, executable
   ABI, GM descriptor, LMU facade and generation identity distinct.
4. Qualify the producer's opt-in dependency author path via its existing
   `strip-ansi-v1` option, with the exact reviewed lock, bundled closure,
   declarations, integrity and license notices and the owner's negative
   controls. Keep the default semantic-only author free of runtime
   dependencies. Expose the supported option through the existing template
   command only if the installed kit contract provides it; no generic package
   manager or duplicated authoring engine.
5. Exercise the maintained feature-to-library recipe on a disposable renamed
   consumer: add a genuinely useful sibling feature, narrow public dependency,
   and one reusable package with independent installed consumer. Update FMS
   graph/ownership, CMS, quality topology and native package checks through
   their existing mechanisms. This is a recipe qualification, not permanent
   product behavior or another template application.
6. Distinguish the old exact packet instructions from current owner guidance.
   Keep the short AGENTS route and original FMS/CMS/library-first links.
   Run Docs authority checks, the complete ordinary gate on both Node lanes,
   the separate native plugin gate, and actual renamed/installed consumers.
   Review exact HEAD and repeat affected hosted gates after permitted merge.
   Record results only when executed, with original source and artifact IDs.

**Estimates (handwritten, provisional):** 80–200 LOC adapter/provenance,
150–350 LOC native plugin acceptance, 150–300 LOC disposable growth
qualification, 60–120 LOC guidance. Provider archive bytes are separate.
Complexity 6/10, expected reliability after qualification 9/10, confidence 7/10.
If the existing owner runner already exposes a required observation, consume
it rather than duplicate its test implementation.

**Out of scope:** EF public release #97, new generic SDK/registry/updater,
product state or permissions service, new FMS or CMS rules, unrelated
repository migrations. LMU 0.5.0 browser support is a separate published-cohort
adoption once registry bytes and appropriate consumer evidence exist.
EF/GM/PostgreSQL combined crash recovery, browser/desktop execution and
hostile-code containment remain target-specific qualification. The executed
template evidence above is bounded to its exact source, runtime and kit.

## Current modularity and plugin refresh — 13 December 2026

Owner request: recheck current organization rules, FMS/CMS, reusable libraries,
SOLID/Clean Architecture/DRY/DDD and actively evolving plugin contracts. Make the
starter easy for an agent to extend, with direct links to the actual owners.

Delivered baseline: [PR #7](https://github.com/agent-teams-ai/typescript-foundation-template/pull/7),
template main `8527179c373237981e805ab771e22079809329f6`, with actual Node 24/26,
installed-consumer, copy and plugin checks. Central
[PR #611](https://github.com/agent-teams-ai/.github/pull/611) admitted and bound that
exact source at `36b1c64d235cfe5a1e9b3474dc35aed63e9b1611`. The dated sections below
retain their original evidence and do not qualify this follow-up before execution.

### Findings and bounded changes

1. **Preserve the complete native FMS facts.** The current decoder and adapter
   drop feature-use edges, republications and ownership surfaces before calling
   the public checker. Missing `useEdges` lets it omit its undeclared-use check.
   Forward applicable facts, represent an empty graph explicitly, and qualify a
   temporary two-feature fixture through this same adapter. Distinguish public
   black-box tests from feature-owned tests. Reuse FMS; no second rule engine.
2. **Use the currently qualified EF author artifact.** Parallel
   [PR #9](https://github.com/agent-teams-ai/typescript-foundation-template/pull/9)
   delivered main `718b97aa249d9fcc7f5269845e8e0a8a4d283757` with EF source
   `246fb4b1fd34623d2733ad72d7640e7318384c5d`
   ([run 49047313705](https://github.com/agent-teams-ai/extension-foundation/actions/runs/49047313705)).
   Preserve its original kit, contract bytes and provenance; the kit and contract
   are byte-identical to the previously reviewed `27c744b` artifact. Extend the
   existing adapter/E2E with receiver-free callback controls and the native
   editable project journey on LMU 0.4.0. Retain its output and explain its
   supported route without writing another Host. Public EF publication remains
   separate. [PR #10](https://github.com/agent-teams-ai/typescript-foundation-template/pull/10)
   already corrected the inert-project description; preserve that correction and
   make the project entrypoint and native evidence explicit in this increment.
3. **Teach the normal feature-to-library path.** Strengthen AGENTS/README and the
   existing owner guide. Distinguish a cohesive feature, private sub-feature,
   sibling feature, reusable library, GM assembly seam and installed extension.
   Explain a second capability through public contracts, inward dependencies,
   a declared graph and existing composition. State library-first reuse and
   contract/implementation separation at independent consumption seams. Use one
   semantic-owner feature card and original organization/FMS/CMS/EF references.
4. **State release boundaries accurately.** Keep root LMU 0.4.0 while source-
   qualified 0.5.0/browser lacks its published-artifact receipt. Link the actual
   browser/desktop profile and publication prerequisite. Preserve FMS/CMS pins
   with unchanged normative bytes and current qualified Foundation/FMS/Stack.

### Verification and delivery

- Exercise the real FMS adapter: missing/undeclared graph refusals, declared-use
  success and applicable visibility/republication/test ownership checks.
- Run the current EF kit with independent source, changed-author refusal,
  installed live/disable/remove/restart and project-source journey. Prove a
  receiver-bound callback is rejected by the actual strict compiler.
- Reuse Docs authoring, metadata and owners. Review links and examples against
  actual source; preserve historical receipts and accepted decisions.
- Run focused checks, the complete consumer gate, installed packages and a real
  renamed copy. Run the explicit plugin gate separately. Preserve both required
  Node job identities and hosted Docs qualification.
- Review implementation and evidence independently, fix material findings and
  deliver one coherent PR. Existing administrative identity/Actions follow-up
  stays separate; no protections, bypass or credentials changes.

Estimate: 120–250 handwritten tooling/config LOC, 120–240 meaningful regression/
E2E LOC and 180–300 guidance LOC; original provider artifact bytes are separate.
Complexity 5/10, expected reliability 8/10, confidence 8/10. Out of scope: new
production features, database/browser deployment, public EF publication, new
registries/updaters/permission stores, generators or cross-repository rewrite.

## Receiver-free EF author cohort — 13 December 2026

Delivered by [PR #9](https://github.com/agent-teams-ai/typescript-foundation-template/pull/9).
This dated adoption record is retained; the current follow-up above extends its
runner, tests and guidance without replacing its qualified artifact cohort.

Current baseline: [PR #7](https://github.com/agent-teams-ai/typescript-foundation-template/pull/7)
delivered source `8527179c373237981e805ab771e22079809329f6`; both complete Node
lanes, the separate EF author exercise and all four managed Docs roles passed.
[Central #611](https://github.com/agent-teams-ai/.github/pull/611) admitted that
exact source and passed its post-merge checks. Earlier sections retain their
dated evidence; this increment owns the remaining private EF adoption.

Adopt the complete author kit from EF
[`246fb4b1fd34623d2733ad72d7640e7318384c5d`](https://github.com/agent-teams-ai/extension-foundation/tree/246fb4b1fd34623d2733ad72d7640e7318384c5d)
after its [native package qualification](https://github.com/agent-teams-ai/extension-foundation/actions/runs/49047313705).
Replace its two original archives, matching contract image and provenance as one
cohort. The semantic exports/callbacks declare `this: void`; the selected
executable ABI/GM descriptor and invocation facade use their second revisions.
The existing author API, CLI, evidence schema and 28 semantic cases remain
compatible. Root manifest/catalog/lock, runner, author source and test assertions
remain unchanged. The review fixture retains Node 26.12.1 / pnpm 11.20.0 / LMU
0.2.0. The native `review-author.mjs` also compiles and executes the embedded
`project-review-integration-v1` journey with its own locked LMU 0.4.0. Its separate
project evidence does not change the template's root dependency selection.

The principal risk is mixing private `0.0.0` artifact revisions. The provider ZIP,
kit, contract and manifest file/archive digests and bindings were verified.
The existing E2E independently installs the contract archive, compares all three
files with the retained image, compiles the unchanged author and checks native
semantic refusal, live lifecycle and separate-process disabled restart.

Acceptance: frozen root install and native compiler metadata preflight;
`pnpm check:changed`, complete `pnpm check` on both existing Node lanes and
separate Node 26 `pnpm test:plugin-author`; independent final-diff review,
required hosted checks and resulting-main verification. Historical receipts
retain their source identities. Rollback reverts this coherent adoption commit.
Identity/Actions enforcement remains a separate administrative operation.

Estimated handwritten runtime/test change: 0 LOC; current guidance/provenance:
45–65 LOC, plus two original archives and the native declaration image.
Complexity 2/10, expected reliability after qualification 9/10, confidence 9/10.
Independent owner-contract review confirmed unchanged runner/API/evidence
compatibility; successor execution results are recorded with its delivery.

### Executed project journey clarification

[PR #9](https://github.com/agent-teams-ai/typescript-foundation-template/pull/9)
delivered this cohort; its [resulting-main run](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/49112102764)
passed both complete Node lanes and the independent EF author exercise. Final
inspection of the native CLI and `project.journey` evidence corrected the earlier
assumption that an empty root workspace package list made the embedded project
inert. The native command compiles that packet and runs it in a separate process.

Scope: this plan and the starter owner guide, 20–35 guidance LOC and zero
runtime/test LOC. Complexity 1/10, expected reliability 9/10, confidence 9/10.
Verify the description against the original CLI and installed evidence, retain
independent review, and require the unchanged hosted checks plus resulting-main
verification. The original kit, locks, runner and qualification assertions remain
unchanged; this correction introduces no new installation or product guarantee.

## Historical baseline before PR #7

Status at that checkpoint: template setting enabled; PR #5 and PR #6 delivered the published
Foundation/FMS scaffold correction and native portable copy route. Complete
post-main Node 24/26 checks and engineering inspection passed at
`91a75ad997008478355255958a745a7ff3f30049`. This increment includes a source-bound
native Plan/Apply/Check for the qualified successor Docs cohort and reuses native
ownership for disposable and persistent portable copies. Hosted execution and
remote enforcement have their separate owner requirements. See the
[current readiness checkpoint](#current-readiness-correction--12-december-2026)
and [PR #7](https://github.com/agent-teams-ai/typescript-foundation-template/pull/7)
for the associated source and hosted results.
Owner requests: 11 December 2026; readiness and maintenance review on 12 December 2026.

## Complete architecture and executable profiles — 12 December 2026

Owner request: make this starter a complete, understandable basis for agents,
including current shared module/plugin/update capabilities, and qualify it end to
end. This increment continues PR #7 and preserves its native copy/Docs work.

### Bounded implementation

1. Adopt a source-pinned Consumer Module Standard through ADR-0002. Separate the
   GM descriptors from the implementation into `document-gm-contracts`; keep the
   semantic `document-contracts` package free of GM. Use readonly function ports,
   named capability maps and original structured preparation/activation outcomes.
2. Add the optional `document-gm/live` preparation adapter over the public
   LMU 0.4.0 release and GM Resources. The Host supplies state and update
   authority. Keep LMU's native publication, drain, refusal, cleanup and recovery
   handles available; do not introduce another coordinator, registry or lease owner.
3. Add an independent two-file plugin author and a command that uses the retained,
   exact EF qualified standalone kit. Preserve its Linux x64 / Node 26.12.1 /
   pnpm 11.20.0 profile and original artifact/signature/Host tests. The kit is an
   inert test input, outside production package archives and dependencies.
4. Make AGENTS a short entry route and the existing owner guide the decision path:
   applicable foundation owners, contracts, state/pending work, permissions,
   resources/cancellation, update/recovery, and optional database/offline/UI profiles.
   Current upstream links provide navigation; manifests and exact provenance bind
   executed versions. Do not copy another capability catalog into the template.
5. Extend actual FMS/source/quality ownership, native packed consumers, the fresh
   renamed-copy route and CI. Preserve required gates and genuine managed admission;
   do not convert missing authorization or a skipped job into qualification.

### Acceptance and review

- A fresh contract-only installed consumer resolves no Document implementation or
  Host. The portable semantic consumer resolves no GM or Node dependency. A too-
  narrow storage adapter is rejected by the real strict compiler.
- A useful A invocation remains held while B publishes and accepts a new call;
  canonical store state survives. Incompatible input is refused before acquisition.
  The old scope releases only after its in-flight work settles. Native authority
  conformance and cleanup/close outcomes remain visible.
- A copied independent author compiles against only its semantic contract, builds
  and signs an actual artifact, and executes the owner kit's installed semantic,
  live update, disable/remove and separate-process restart checks. A deliberately
  changed author is rejected by the semantic oracle. No producer source checkout
  supplies the author or Host at execution time.
- Both existing Node consumer lanes run the complete native template gate. The
  plugin profile has its own explicit qualified toolchain and required successful
  run; ordinary tests do not count it as a skipped success. A permanent renamed
  copy retains all maintained examples, artifacts and commands with its own identity.
- Independent review covers contracts/ownership, implementation and final executed
  evidence. Repeat review/fix/verification for actionable findings. Report exact
  source and hosted results, including unresolved external authority separately.

Estimated added/changed handwritten runtime and tooling: 450–650 LOC; meaningful
consumer/E2E checks: 300–500 LOC; maintained guidance: 250–400 LOC. Complexity 6/10,
expected reliability after qualification 8/10, confidence 8/10 (planning judgments).
Independent implementation reviews added native GM contract suites and a bounded
CMS adoption check in the existing architecture route. The check binds retained
whole-document bytes, adopted scope and paths to the actual FMS/package inventory,
and verifies the real required command chain. Rejecting controls cover pin/byte
drift, undeclared GM adoption, invalid exceptions, missing mappings and no-op or
failure-masking command changes. It does not replace FMS/Foundation import rules.

The original required Node 24.22.3/26.12.1 jobs retain their identities and the
qualified Docs controller is explicitly selected. Hosted strict installation
rejected newer Node patches because LMU qualifies exactly this runtime tuple.
The public 0.4.0 release retains that constraint. Runtime updates require upstream
qualification; engine checks remain strict. The required Node 26.12.1 lane
additionally executes the independent plugin author with its separate pinned
pnpm and native tool installer, retaining positive and rejecting evidence.

No production Host integration, upstream package publication, database deployment, new
synchronization framework or broad upstream refactor is included. Preserve the
qualified managed Docs controller; evaluate runtime updates separately from its
source-bound receipt rather than silently changing the cohort.

The initial public-release adoption used LMU 0.3.1 from source
`51b1d9c5a56d40e87feffdbaf2f2de420b41fbb7` after its
[successful release run](https://github.com/agent-teams-ai/live-module-updates/actions/runs/49020248510)
and installed consumers on both supported runtimes. Its registry
archive, SRI, source attestation and release identity remain in the
[original candidate's immutable 0.3.1 provenance](https://github.com/agent-teams-ai/typescript-foundation-template/blob/7786b6eb831c60f1aa0c21d2af1458c1ab14eb3f/tests/fixtures/live-module-updates-provenance.json).
All 38 published implementation/declaration files match the
previous qualified private 0.3.0 artifact. Native `npm audit signatures` verified
the registry signatures and attestations during that adoption. That release
replaced the private LMU override. The EF kit retains its independently qualified
LMU 0.2.0 closure.

The current live profile selects public LMU 0.4.0 from source
`1bdad4636500efd4adad0270d6f1aa18494dfab2`, after the actual
[release qualification](https://github.com/agent-teams-ai/live-module-updates/actions/runs/49031265815)
passed its clean installed consumers on both exact supported Node runtimes.
The registry archive and SLSA provenance bind that source and release attempt;
native `npm audit signatures` verified both installed packages' signatures and
attestations. Of the previous 38 implementation/declaration files, 36 are byte
identical and two add only the cleanup-report re-export. The optional PostgreSQL
Host is a separate entry and is documented through its maintained owner; the
existing preparation adapter requires no API change. Node declarations move to
the latest published 24.x patch, 24.19.5, preserving the supported Node 24 API
baseline. The original adoption at `d51137cd3853e872ee13fec17fdbd1039aba7265`
passed native strict frozen installation, `check:fast`, all 33 tests on Node
26.12.1, all 12 live cases on Node 24.22.3 and
all five independently packed consumers. Static GM stays free of LMU; the live
consumer verifies public 0.4.0 and its SRI without installing PostgreSQL peers.

## Current readiness correction — 12 December 2026

The new review checks first use, copy boundaries, released tool provenance,
maintenance and actual hosted authority independently. All selected own tools are
still their latest published stable versions: Foundation 4.3.3, FMS 0.4.16, Docs
0.7.3, managed adapter 0.11.2, Stack 0.6.0, node-or-bun 0.3.0, GM core/assembly
0.8.0 and Resources 0.2.3. Foundation/FMS provenance points to producer main
`c7253c803529f57aef94c259cdbcaefd75fe1b79`; the other adopted package APIs have
not changed since publication. Retain the qualified Node 26.12.1 controller,
Node 24.22.3 consumer and pnpm 11.28.10 tuple. A newer unrelated upstream tag
does not replace an exact qualified closure.

Bounded implementation in the existing PR #7:

1. Make cold setup executable with an explicit pinned pnpm installation. Node 26
   does not bundle Corepack. Put the first-project and maintenance navigation
   before historical administration records; repair the stale admission anchor.
2. Select Git source files with Git's own index and ignore handling. Copy current
   working-tree bytes, retain tracked files even if a later ignore rule matches,
   and reject non-ignored untracked inputs for a permanent copy. Disposable
   development qualification still includes new non-ignored source files.
   Git selection follows the existing read-only native ownership guards and
   precedes destination creation. Git errors must not select the directory
   fallback; a worktree's `.git` metadata file still selects the Git route.
   Preserve the existing portable-to-portable directory route without Git;
   document that its clean source directory is the caller's responsibility.
   Exclude the existing native temporary directories and Docs cache in both
   routes. Do not add a secret-name denylist, source manifest or ignore parser.
3. Keep actual managed source validation and every positive consumer gate in
   both modes. Run the deliberately damaged managed-asset fixture only in
   disposable qualification, not while creating a user's permanent project.
4. Verify real filesystem selection with inert local fixtures, rejected output
   and source preservation. Run the complete native gate on physical Node
   26.12.1 and 24.22.3, and exercise retained managed-to-portable followed by
   portable-to-portable copying. Hosted results must bind the final PR source.

Estimated handwritten production change: 60–100 LOC; focused regression tests:
50–90 LOC; current guidance: 50–100 LOC. Complexity: 4/10; expected reliability
after qualification: 8/10; confidence: 8/10. These are planning judgments.
Review rounds cover native ownership/toolchain, Git/file boundaries and final
source plus actual qualification. The integration owner edits shared guidance
and publishes; the copy implementation has one owner. No package or lock update
is required for these fixes.

The first two independent plan reviews accepted this scope with explicit checks
for tracked-but-now-ignored inputs, worktree metadata files, refusal before
destination creation, and preservation of the native ownership diagnostic before
Git commands. The final review must inspect implementation and executed results;
this plan review alone is not delivery approval.

Keep the existing two complete CI lanes and check names. The latest completed
PR run used 190 runner seconds across both jobs; this correction does not justify
a new change-selector framework. Existing conditional workflow/event ownership
and final required-check semantics remain unchanged.

The reviewed copy correction at `c97b643873d205ceca1a07fac86ccf571465299c`
passed [hosted CI 49040376682](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/49040376682):
35/35 tests, five packed consumers and 14 rejecting controls in each Node lane;
the Node 26 lane also passed the independent EF author's 28 cases and its UTF-16
rejecting control. These results bind c97; the combined native/docs source must
receive its own hosted execution.

The earlier census and canonical-run-selection blockers are resolved through
Central's existing owners. [Central #607](https://github.com/agent-teams-ai/.github/pull/607)
merged at `892b51f09f8370c14ac7cc08a73d3c4959d1432b` after the actual immutable
[Source26 r14 qualification](https://github.com/agent-teams-ai/.github/actions/runs/49036675053)
passed all 6,777 native cases; its resulting-main CI and Node 24 lane also passed.
[Central #606](https://github.com/agent-teams-ai/.github/pull/606) then merged at
`c5074ca752be93a598730841a9f51c5e4750796e` after genuine complete-census comparison
and all required checks. It completed the four-registration handoff, retained
the four existing full-FMS requirements and left 15 census discoveries pending.
The historical ledger and previous evidence remain unchanged. The canonical
push selector was corrected in Central; no Runtime nightly-caller edit or
Runtime-owner pause remains a prerequisite for this template.

The successor `docs-2026-12-12-typescript-starter-v3-r2` was published by
[Central #608](https://github.com/agent-teams-ai/.github/pull/608) at
`df703f43b99deb966865b691644fbcc4b62bc78b` and qualified by
[Central #609](https://github.com/agent-teams-ai/.github/pull/609) at
`d4be946d849a813660841eaed55546166bd437e4`. From reviewed template source
`c97b643873d205ceca1a07fac86ccf571465299c`, the refreshed native
[Plan](plans/managed-docs-2026-12-12-r2/native-plan.json),
[digest-bound Apply](plans/managed-docs-2026-12-12-r2/native-apply.json) and
[Check](plans/managed-docs-2026-12-12-r2/native-check.json) completed without issues.
Apply created the caller and managed state; Check reported all five assets current.
This is the source-bound native checkpoint, not hosted admission or enforcement.
The [bootstrap owner](BOOTSTRAP.md#first-managed-docs-adoption-and-hosted-admission)
records the required order: qualified lifecycle, native first adoption,
desired-only bootstrap admission, actual PR and resulting-main Docs jobs,
native observed/bound admission, then additive administration with real readbacks.
Read [PR #7](https://github.com/agent-teams-ai/typescript-foundation-template/pull/7)
and [Central's live policy](https://github.com/agent-teams-ai/.github/blob/main/governance/docs-protocol-policy-v2.json)
for the corresponding hosted state. Earlier native receipts and 7786/d511 results
remain historical evidence of their own exact source and execution.


### Follow-up review of configured source `0703b0a`

The next correction gives the static GM feature separate declaration,
implementation and group files, plus a named outer root and explicit Host inputs.
Foundation's published `observeSourceGraph` supplies actual source facts to native
`checkModuleLayout`; no second parser is introduced. Existing namespace/wiring,
isolation, cleanup and installed-consumer checks exercise the actual group.
The live adapter keeps its bounded Host-owned TEST preparation contract and its
explicit FMS placement mapping; source-layout checks do not grant dynamic admission.

The parallel copy correction addresses the reviewed source-selection, identity
rewrite and destination-boundary cases, and clean includes all four package outputs.
Qualify the combined source through the unchanged complete gate and its own hosted
runs. The earlier c97 CI and r2 native receipts above remain evidence of their
original source; this review does not relabel them as the new source's results.

### Copy inventory and interruption follow-up

Published source `f58e2378047762f06dde51adffb3a2cb40d70c9f` passed the complete
local gate: 41 tests, five installed consumers, fourteen rejecting controls and
an actual managed-to-portable copy. Three further review findings concern the
existing copy tool; this bounded follow-up does not change the module, plugin,
managed Docs or dependency contracts.

- Read Git's NUL-delimited inventory as data through the existing native process
  adapter/executor. Preserve native exit, cancellation and cleanup ownership;
  ordinary diagnostics retain their 2 MiB capture limit. Prove a real inventory
  above that limit, complete UTF-8 paths and unchanged Git index bytes.
- Apply strict Git selection whenever the result is retained at an explicit
  destination, independent of the command spelling. Reject untracked inputs
  before destination creation.
- Handle interruption over the owned destination lifecycle. Let active work
  settle, prevent successful retention after cancellation, clean only a directory
  this invocation created and preserve the signal exit status. Exercise a real
  signal in a controlled temporary copy; existing destinations remain untouched.

Estimated handwritten change: 65–100 tooling LOC and 80–130 regression-test LOC.
Complexity 5/10, expected reliability after qualification 8/10, confidence 8/10
are planning judgments. Independent review and the unchanged complete local and
hosted gates qualify the final source. No second process runner, SDK release,
global capture-limit relaxation or new lifecycle framework is in scope.

### Native Docs and private contract fixture integration

The real hosted Docs run `49049556197` on `ffe2e3e2e2d9f192ed2ef4fa04c03ef5ebca7fcb`
reached the admitted bootstrap controller and rejected the private EF contract's
file-valued global override. Its ordinary Node 24/26 and plugin checks passed;
the failed Docs result remains a failure. Central requires exact registry
override targets, and the installed pnpm/Foundation owners do not accept file
catalog entries. Preserve those shared rules.

Represent the existing private contract as a development-only workspace fixture
using the three unchanged files from its retained native archive. Put that image
under `fixtures/ef-document-review-contract`, outside handwritten source rewrite
and formatting roots. Root and author metadata use the existing `workspace:`
protocol; remove the artificial registry catalog coordinate and global override.
Register the exact fixture package root with Foundation and regenerate the real
lockfile through pnpm. The four product package boundaries and packing scope
remain owned by their current FMS adoption.

Give the fixture its own development source boundary with empty dependency
allowances. Classify only this external archive image in the existing FMS
excluded-root projection so handwritten quality tools preserve its original
bytes. Native source boundaries and installed-archive equality still check it;
all prior production, tooling and test paths retain their existing coverage.

The existing independent author qualification compares all three fixture files
with the separately installed native archive before compiling the author. The
archive and kit provenance remain authoritative. This introduces neither a new
semantic contract nor an SDK publication, validator exception or alternative
dependency resolver.

Estimated change: 15–30 handwritten code/config LOC, three verbatim artifact
files and this documentation; complexity 3/10, expected reliability 8/10,
confidence 9/10. Qualification requires native lock validation against the
actual qualified cohort, frozen install, unchanged Foundation/source/quality
checks, complete copy and installed-consumer checks, and real hosted Docs plus
the existing EF author lifecycle. The local lock validator proves metadata
compatibility only; it cannot replace hosted authorization or receipts.

### Explicit optional-runtime build decision

On source `ab91bbfb5ea850f7cc884c8f363233b97c778ebe`, real Docs run
`49051402595` passed authorization, structure and generation-3 qualification.
The semantic job's ordinary frozen install then rejected the undecided build
script of Stack 0.6.0's optional `bun@1.4.3`; this result remains a failure.
The Node profile uses the selected external Node binary and does not require
Bun's installer. Record the exact native pnpm `allowBuilds` decision as false
for `bun@1.4.3`, preserving strict decisions for all other lifecycle scripts.
Do not change the shared workflow, dependency tuple or lockfile.

Scope: two configuration lines and a short setup explanation; complexity 1/10,
expected reliability 9/10, confidence 9/10. Verify a fresh native frozen install
without `--ignore-scripts`, the semantic command, unchanged managed metadata and
the complete existing hosted checks. No alternate installer or new test harness
is required.

## Scope

Create a public Apache-2.0 GitHub template for Node/TypeScript projects using the
organization's existing language-neutral seed and exact released engineering
tools. Its maintained example demonstrates a contract-only package, portable
feature behavior, replaceable storage adapters and outer Get Modular composition.
All npm packages remain private. No release, deployment or product qualification
is implied by copying the template.

## Delivery sequence

1. Select and install the exact reviewed Foundation/FMS/Stack/Docs/GM cohort with
   a native lock. Use the existing Foundation library-boundary recipe through
   saved Plan, review and Apply for the three packages.
2. Initialize portable Docs through dry-run, reviewed digest and explicit Apply
   on POSIX. Keep AGENTS.md as the canonical agent route.
3. Implement one document-title feature and an application-owned store contract.
   Supply a memory adapter and a single-Host file-backed demonstration adapter.
   Keep ORM, Node and GM imports out of public contracts and portable behavior.
4. Assemble the feature through the actual public GM APIs. The Host selects the
   adapter and owns its lifetime. Keep state outside the composed feature.
5. Wire Foundation source policy, full FMS, source coverage, suppression policy,
   strict compiler, Stack lint/format and complete native checks into CI.
6. Run the same store contract against both adapters, GM refusal before effects,
   real file restart and an independently installed packed consumer. Verify a
   renamed copy uses its own configuration and contains no scratch paths.
7. Document adaptation, component ownership and the maintenance route. Inherit
   the Central Renovate preset; review exact cohort updates with frozen installs,
   native checks and fresh consumer evidence. Runtime PostgreSQL, EF, LMU, Sync,
   browser and Desktop integrations keep explicit applicability and entry gates.

## Estimates and review

| Area | Estimated handwritten LOC |
| --- | ---: |
| Contracts and runtime example | 180–350 |
| Meaningful tests and consumer qualification | 250–450 |
| Configuration and native tooling adapters | 300–550 |
| Maintained documentation | 200–350 |

Complexity: 5/10. Expected reliability after qualification: 8/10. Confidence in
this bounded plan: 8/10. These are planning judgments, not measured reliability.
Review the ownership design, actual source boundaries and final executed gates
separately. Root owns publication, remote settings and cross-repository changes.
The concrete [hosted setup matrix](BOOTSTRAP.md#hosted-setup-and-pending-authority)
separates the created template, installed canonical callers and hosted results
from pending Central inventory, first Docs admission and remote enforcement.
None is inherited from local preparation or from another consumer's registration.

## Repository and onboarding decision

The owner created public repository `agent-teams-ai/typescript-foundation-template`,
GitHub ID `1493257728`, with default branch `main`. All 99 prepared source files
were published at `73b794493c82bb0b79e4a31ee827d700f0d4abe5` as a candidate.
The repository API later confirmed `is_template: true` on 12 December 2026;
[the bootstrap record](BOOTSTRAP.md#qualification-record) binds that observation
separately from actual hosted checks and pending remote enforcement.

Select the existing managed generation-3 onboarding route for this organization
consumer. Use a newly qualified exact published cohort, the real repository ID,
a complete Central census and inventory handoff, and native digest-bound Plan/Apply.
The selection is explicit project configuration under the existing setup request,
not a separate authority mechanism or a claim that admission has passed. The native managed transition has now been reviewed and applied from the genuine
qualified Central projection; earlier portable preimages and native outputs retain
their original evidence.

## Evidence

The first clean consumer exposed a repeated-PID terminal-evidence collision in
Foundation 4.3.2. Its failed state is retained separately, unchanged. The original
successful bootstrap used the reviewed source candidate; those receipts did not
qualify the published 4.3.2 artifact. The new
[public correction qualification](#published-scaffold-correction-adoption) below
uses actual released artifacts and fresh native operations. No native journal
recovery is bypassed.

Record actual source/artifact identity and commands only after they execute.
Queued, cancelled, skipped, missing or failed work is never PASS. Historical
scaffold receipts remain evidence of their original input identities; a copied
project initializes its own authority and never reapplies those receipts.

## Completed local qualification

The selected cohort was installed through native pnpm with lifecycle scripts
disabled and strict engines/peers. After configuration changes, native lock
generation and a frozen offline installation both passed. The final `pnpm check`
exited zero on Linux with Node 26.12.1 and pnpm 11.28.10. It executed:

- strict build/typecheck and Stack syntax plus typed lint over production,
  development scripts and tests; formatting, full FMS and generated topology;
- native coverage, suppression, source and dependency policies; all five declared
  Foundation engineering capabilities, development-only and registry assertions;
- all 12 meaningful runtime tests, with no skips;
- three separate native archive consumers: contracts only, ordinary library and
  GM composition; each used native lock generation, frozen installation, strict
  declaration consumption, runtime behavior and verified dependency closure;
- four rejecting native source controls and a restored passing baseline;
- a fresh uniquely renamed project and package scope, with native lock/frozen
  installation, explicit Stack cleanup of rewritten source, full source checks,
  runtime tests, Foundation and the three installed consumers again.

A public Host input-snapshot regression failed against the preceding compiled
implementation (one test, one failure), then passed after primitive command input
was captured before asynchronous preparation. Independent source review covered
the port snapshots, file commit/cleanup semantics, actual GM factories and the
public Resources disposal contract. The full final route passed after those fixes.

The file IO failure test covers a real pre-ownership filename-limit refusal and
preservation of completed bytes. It does not establish injected post-open cleanup
failure, multiprocess locking or power-loss recovery. The separate scaffold
retirement correction has its own upstream OLD/RED and NEW/GREEN evidence.

The final renamed consumer used project
`qualification-67b4a77e-f56c-487a-a4b2-7bfbd83d9a1a` and scope
`@qualification-67b4a77e-f56c-487a-a4b2-7bfbd83d9a1a/`. These are disposable
qualification identities, not repository registrations or new runtime contracts.
The rename route generates another identity on every execution.

The released correction now has its own
[public bootstrap and complete native qualification](#published-scaffold-correction-adoption).
The final adopted source still requires its hosted delivery checks. The hosted
setup matrix owns the separate real repository,
GitHub template flag, registration, canonical callers and enforcement. Its
[first Docs admission section](BOOTSTRAP.md#first-managed-docs-adoption-and-hosted-admission) records the
existing managed generation-3 route and the still-unimplemented portable-first
alternative. The existing managed route is selected; its new qualification
remains pending.

## Cold-runner correction

The first [hosted run](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48892750837)
failed in `test:rename` on both Node 24.22.3 and 26.12.1. Initial offline lock
resolution lacked Foundation/FMS registry metadata. The preceding source gates,
runtime tests, actual packed consumers and four negative boundaries passed.

Use one shared native install helper for fresh renamed and packed consumers:
online lock generation, an online frozen install, then an offline frozen replay.
Lifecycle scripts stay disabled and strict engines/peers remain enabled. Compare
the final lock bytes with the originally generated lock; never manufacture cache
metadata. The template demonstrates the Universal SDK **Library** profile.

The corrected complete `pnpm check` passed locally on Node 26.12.1 and pnpm
11.28.10, including the uniquely renamed project
`qualification-42c7c260-b78e-46d6-8a69-82212218dc37`. This local result does not
replace a new run on clean hosted runners for both supported Node versions.

## Hosted qualification and current remainder

[PR #1](https://github.com/agent-teams-ai/typescript-foundation-template/pull/1)
merged the cold-consumer correction at
`e8ba7c467393bb93a85296a81460da35e98c686b`. Both PR lanes passed; the separate
[post-merge run 48894924992](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48894924992)
also passed the complete native gate on Node 24.22.3 and 26.12.1. This includes
all 12 runtime tests, all five Foundation capabilities, all three independently
installed package consumers, four rejecting controls and the freshly renamed
project journey in each lane. The failed initial run above remains historical.

Central #594 and #598 are merged, with protected main
`28c6ba8a15cb0703eb57549202c7bf18b974afb3` and successful post-merge CI. The
first managed-onboarding preparation is merged through
[Central #599](https://github.com/agent-teams-ai/.github/pull/599), at
`72c6c76b3c6ba5fa0aeddb0081464c3c6c0b5548`. It retains the
observed inventory credential failure and the remaining native qualification
steps. Before accepting a renamed managed snapshot, the existing copy/rename
route must exclude original bound inputs/state/evidence and initialize the
copy's own portable Docs configuration through native Plan/Apply. The current
portable-source result does not qualify that later managed-source journey.

The template flag is now confirmed enabled. Continue the remaining hosted setup
steps above: identity administration and required-check
enforcement still need their owning setup and provider readback; a complete
Central census and new managed Cohort qualification remain prerequisites for first
admission. No copied receipt, preparation input or green source check substitutes
for those results.

## Managed identity boundary for renamed consumers

The following paragraphs record the intermediate protection delivered by PR #4.
The current managed-copy successor is described in the final section below.

The existing [rename gate](scripts/renamed-consumer.ts) now refuses a source with
`architecture/foundation/docs-consumer-integration.json` before creating or
writing a disposable copy. An occupied path is sufficient, including an invalid
or partial input. This guard does not parse, rename or remove managed authority.
Architecture replacement is limited to the repository-owned package catalog,
scaffolding profile, source dependency policy and dependency declarations; other
architecture files never enter blanket string replacement.

The maintained [regression](tests/qualification/rename-guard.test.ts) runs the
actual script through the existing finite process helper with filesystem writes
disabled. Its opaque input is an intentional rejecting control, not a fabricated
managed profile or receipt. The ownership refusal must occur before any attempted
copy or temporary-directory write; original input/control bytes remain unchanged.
The test failed against the previous script and passed with the guard.

This is an intermediate protection. The managed-onboarding increment must still
produce a real managed source snapshot, exclude its repository-bound inputs and
evidence from the consumer, and initialize the copy's own portable Docs authority
through native preview and digest-bound Apply. Only that actual snapshot and its
rejecting control can qualify replacing the guard. The existing portable rename
result does not establish managed-source copying or central admission.

## Independent caller setup

[PR #3](https://github.com/agent-teams-ai/typescript-foundation-template/pull/3)
installed the exact existing Central engineering and commit-identity callers on
`main` before managed Docs onboarding. Their source owners are unchanged; both
native caller renderers were executed with the reviewed Central tooling. The first local and hosted inert
inspections returned the same three module-source/exclusion issues. That failed
[hosted run](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48906440472)
remains historical.

The six blanket private-evidence directory exclusions were removed and the
quality topology regenerated with the installed FMS projector. The existing
published Foundation reader recognizes only verified canonical hardlink duplicates;
unrecognized source remains covered. Recovery evidence and the production-subtree
guard remain intact.

The actual post-merge source `bc9feab857e1f03baff316695ae4f3010920080e` passed
[complete Node 24/26 CI](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48909190113)
and the unchanged
[hosted engineering inspector](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48909190494).
The inspector returned `configured_not_qualified`, no issues and 28 inspected
paths. The [qualification record](BOOTSTRAP.md#qualification-record) binds the
complete native gate and independent renamed consumers to that exact source;
later source changes require their own checks.

The identity caller retains its qualified implementation pin and passed on
final PR #4 head `738ddb851a7aecc8c6cc2571a41a12402aca8b01` in
[run 48918302543](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48918302543).
The provider startup failures are historical. Its existing owner-admin
dry-run/expected-head Apply, policy configuration readback and remote rule
observation remain pending. Engineering inspection can only report
`configured_not_qualified`; it does not create registration, a managed Cohort,
consumer receipts, a template flag or required-check enforcement.

## Managed-input guard delivery

[PR #4](https://github.com/agent-teams-ai/typescript-foundation-template/pull/4)
merged at `6b38737eff2e399665a5f7b60ac0938f4c2c866a`. Its separate
[post-merge CI](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48918508618)
passed the complete native route on Node 24.22.3 and 26.12.1: 13 runtime tests
with zero failures or skips, all five Foundation capabilities, all three packed
consumers, four rejecting controls and a unique renamed consumer in each lane.
The engineering inspector and CodeQL also passed on that exact main source.
The guard is qualified; the managed-source transition remains a separate
unfinished journey described above. Original receipts and the failed scaffold
fixture keep their original source/artifact bindings.

## Published scaffold correction adoption

Foundation #545 published the corrected pair through the ordinary protected-main
publisher at `c7253c803529f57aef94c259cdbcaefd75fe1b79`. This source selects
Foundation 4.3.3 / FMS 0.4.16 with unchanged Stack 0.6.0. Native lock generation,
strict frozen online/offline installation, physical peer/compiler inspection and
all public archive-member byte comparisons passed. The final minimum-age
exceptions contain only the selected new pair; the previous exact exceptions
were retained solely while pnpm validated and replaced the old native lock.

The [new historical proof](plans/public-foundation-4.3.3/qualification.json) records
three actual public Plan/review/Apply journeys in a disposable consumer with its
own project identity. Every receipt is `applied` / `committed`, binds its reviewed
Plan digest, contains three applied operations and has empty diagnostics. Earlier
terminal evidence remained unchanged across all three invocations. The original
ten native Plan/receipt files and the earlier failed fixture are preserved.

The completed local `pnpm check` passed 13 runtime tests, all five Foundation
capabilities, three independent packed consumers, four rejecting source controls
and a distinct renamed project with its full native source/installed-consumer
route. This establishes the template's published tool graph and declared portable
example on Linux / Node 26.12.1. It does not qualify another repository or product
profile. The [bootstrap record](BOOTSTRAP.md#published-scaffold-correction-and-current-native-baseline)
binds the artifacts, commands, limits and preservation evidence.

Central #600 separately installed the reviewed tuple at protected main
`3be67a0523e4217999a052e8842393785f8e3300`; both post-main native lanes passed.
The existing engineering caller was rendered by its unchanged native owner at
that actual qualified revision. The identity caller remains at its retained
trusted implementation. The final source's hosted Node 24/26 and engineering
checks, first managed cohort/census/admission, managed-copy transition and actual
remote administration/enforcement remain separate completion steps.

## Native authority for portable renamed copies

This section records the portable increment delivered by PR #6 and its original
acceptance criteria. Its completed hosted baseline is recorded in BOOTSTRAP.md.

PR #5 delivered the published correction at
`e1493dd9aa41fd678daf0be7ca15e6a537cc3db5`. Its post-main
[Node 24/26 native CI](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48931331227)
passed all 13 runtime tests, five Foundation capabilities, three packed consumers,
four rejecting controls and a unique renamed consumer in each lane.
[Engineering inspection](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48931331478)
reported `configured_not_qualified` with zero issues. CodeQL also passed.
The provider still reported the default branch as unprotected; source checks do
not establish required-check enforcement.

The next bounded increment uses the public Docs Protocol 0.7.3 SDK in the
existing [rename journey](scripts/renamed-consumer.ts). Before copying, native
info and init preview verify the source authority. The consumer-owned ADR index
is the only permitted difference from the native baseline. An unknown profile
change refuses before any destination mutation, as the maintained read-only
regression proves using a valid custom archive exclusion.
The existing development tools boundary declares the public Docs SDK dependency.

The fresh copy omits only the old authoring profile and ADR index. Native init
reviews all 17 fixed targets, permits exactly those two create-only writes and
applies the exact reviewed digest under the copy's unique project identity.
The actual native Plan and applied receipt are emitted by the qualification.
After Apply, the exact source ADR index bytes restore consumer-owned explicit
reachability; native journals, receipts and state never enter that edit.
The four selected architecture rewrites and native topology owner are unchanged.

Estimated delta: 100–150 implementation lines, 35–60 regression lines and a short
owning-plan update. Complexity: 4/10; expected reliability: 8/10; confidence: 8/10.
These planning judgments cover the portable-source increment only. Its acceptance
requires both read-only refusing controls and the complete native renamed-consumer
journey, followed by final-source hosted qualification.

The existing managed-input guard stays in place. A genuinely qualified cohort,
actual native managed Plan/Apply source snapshot, bounded exclusion of its
repository-bound authority and evidence, and a real positive managed-copy proof
are still required before enabling that separate route. Census, hosted managed
admission and remote enforcement retain their own owners and evidence.

## Managed source and permanent portable copies

Central #602 actually delivered the `docs-2026-12-12-typescript-starter-v3` cohort
qualification at `20ad08e28eefd7f737a5946d943accd8130f5890`. The existing native
registry validator and repository selector confirmed the real Template ID before
schema-4 input preparation. The bounded native Plan performed five managed writes
through its exact reviewed digest; the subsequent check reported all five assets
`exact-current`. Raw [native evidence](plans/managed-docs-2026-12-12/native-apply.json)
records a fresh operation after executor restoration. Earlier outputs remain
separate historical evidence, and historical scaffold outputs are unchanged.

The new [copy source adapter](scripts/managed-copy-source.ts) uses public managed
SDK ownership and canonical exports. It does not validate managed state itself or
invent receipt authority. The existing finite process helper accepts an explicitly
absolute controller executable. Actual Node 26.12.1 performs managed source checks;
actual Node 24.22.3 or 26.12.1 performs the final portable consumer checks. A missing,
wrong or non-observing controller fails closed. CI retains the real controller path
before switching to its consumer matrix lane.

The exact observed managed route and selected source binding leave only the copy.
Native portable init creates three absent files and replaces its AGENTS block; the
other 13 targets must remain current. Ordinary portable copies retain the two-create
path delivered by PR #6. Source input, unselected architecture and historical
records never enter blanket replacement. A genuine managed fixture must pass native
inspection before a single damaged skill triggers its exact native diagnostic.
The opaque read-only refusal still precedes controller selection. The portable
custom-policy control now proves a fresh native 17-current baseline before mutation.

`pnpm template:copy -- DESTINATION PROJECT_ID @scope/` retains a successful
permanent project while `pnpm test:rename` uses the same implementation with a
unique disposable identity. The persistent alias requires all three arguments
before source preflight. Exclusive absent-directory creation, real source/parent
path checks and bounded identity syntax precede copy writes. Both routes require
native lock generation, online/offline frozen installation, native Docs Plan/Apply,
source/runtime/Foundation checks and independent installed packages. Source-bound
Central census and hosted admission remain separate prerequisites for remote PASS.

Estimated custom change: 240–340 lines before implementation, plus native outputs
and current guidance. Complexity: 5/10; expected reliability after qualification:
8/10; initial confidence: 7/10. These are planning judgments, not measured reliability.
The owning [bootstrap guide](BOOTSTRAP.md#starting-another-project) describes the
executable persistent route and the real managed/portable authority boundary.
