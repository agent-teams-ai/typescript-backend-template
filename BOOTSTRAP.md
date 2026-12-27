# Repository bootstrap

This repository is the maintained TypeScript consumer example for
[Agent Teams repository bootstrap](https://github.com/agent-teams-ai/.github/blob/main/docs/repository-admission.md#new-repository-bootstrap).
Its package manifests and native lock own the exact installed versions. Current
guidance uses owner links; executed evidence binds immutable source and artifacts.

## Choose your next step

| Your task | Maintained route |
| --- | --- |
| Run the starter for the first time | [README setup](README.md#start-here): Node 26.12.1 on Linux x64 and exact pnpm 11.28.10; no bundled Corepack assumption |
| Add a feature or reusable library | [Feature-to-library recipe](docs/owners/starter.md#add-a-second-feature-and-extract-a-library), with the original FMS/CMS, contract and ownership rules |
| Author a plugin or start its project Host | [Two independent authoring routes](README.md#live-modules-and-independently-authored-plugins): pure semantic author and editable project source from the qualified owner kit |
| Create a permanent project | [Starting another project](#starting-another-project): clean source, separate destination, native identity and checks, then attach the new repository's history |
| Update shared tools or the example | [Maintaining the template](#maintaining-the-template): released versions, owner qualification and fresh installed consumers |
| Inspect organization onboarding and remote settings | [Hosted setup](#hosted-setup-and-pending-authority) and [first managed Docs admission](#first-managed-docs-adoption-and-hosted-admission), with the dated readbacks below |

The module/plugin extension is recorded in
[ADR-0002](docs/decisions/0002-explicit-module-contracts-and-qualified-live-and-plugin-profiles.md)
and the [owner guide](docs/owners/starter.md). Source and consumer checks, hosted
managed admission and required-check enforcement each have their own evidence.
The [native checkpoint](#first-managed-docs-adoption-and-hosted-admission) below
binds the reviewed source; [PR #7](https://github.com/agent-teams-ai/typescript-foundation-template/pull/7)
and [Central's live policy](https://github.com/agent-teams-ai/.github/blob/main/governance/docs-protocol-policy-v2.json)
provide the corresponding hosted state. Historical observations remain explicit.

The delivered baseline at `8527179c373237981e805ab771e22079809329f6` passed
[both Node lanes](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/49052702545)
and all four [main Docs roles](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/49052702813).
[Central #611](https://github.com/agent-teams-ai/.github/pull/611) then recorded its
actual `admitted/bound` state. The 13 December settings readback found Docs
already required in [Protect main](https://github.com/agent-teams-ai/typescript-foundation-template/rules/29361986).
The separate [Commit author identity ruleset](https://github.com/agent-teams-ai/typescript-foundation-template/rules/29411768)
also requires `commit-author-identity` from GitHub Actions App `15368`. Both rulesets
enforce the default branch with strict required checks and no bypass actors.
Native Actions permissions were not included in this readback. These observations
do not transfer qualification or settings to later source changes or new copies.

## Identity and profile

- Repository: `agent-teams-ai/typescript-backend-template` (GitHub ID `1493257728`).
- Accountable owner: `777genius`; documentation/source owner: `architecture`.
- Repository role: development-tooling consumer and reusable starter reference.
- Visibility/default branch/license: public / `main` / Apache-2.0.
- Root and example npm packages: private; no publishing credentials or workflow.
- Consumer runtime: Node 24 and 26, exact CI pins, TypeScript 7.0.2 or newer.
- Managed Docs controller: the qualified Node 26.12.1 / pnpm 11.28.10 Linux x64 lane.
  Source inspection uses that controller while the final portable consumer uses
  its actual selected Node 24 or 26 process.
- SDK route: Library profile. Service and Native profiles are optional future
  adoptions with their own service/binding and installed-consumer evidence.

The template's native Node 24/26 hosted checks passed after PR #5 and PR #6 as
recorded in the [qualification record](#qualification-record). This source has a
real native managed Docs snapshot. Central census, hosted managed admission and
remote required-check enforcement retain their separate owner gates.
Copying the source does not transfer registration, permissions or qualification.

## Hosted setup and pending authority

Remote creation and a GitHub template flag are only the start of this repository's
organization onboarding. The owning Central bootstrap and Docs routes remain
required. Local portable validation cannot replace either trusted hosted admission
or remote enforcement.

The following table preserves the original setup checkpoint and its observations;
it is not a live status table. The [successor checkpoint](#first-managed-docs-adoption-and-hosted-admission)
records the later source and native operations. Read the linked PR and Central
policy for subsequent hosted admission, then obtain actual settings readbacks.

| Owner step | Concrete configuration or observation | Recorded state |
| --- | --- | --- |
| Repository creation | Read the actual numeric repository ID, full name, organization ownership, default branch, visibility, template flag and first source head | Repository created: ID `1493257728`, public, `main`; the [GitHub repository API](https://api.github.com/repos/agent-teams-ai/typescript-foundation-template) reported `is_template: true` on 12 December 2026 |
| Central inventory | Register a source-bound record with that actual ID through the existing registration owner | [Central #603](https://github.com/agent-teams-ai/.github/pull/603) delivered pending classification at `c4d1e9ebd998cfebf8a783828d392ddd84e1ef1f`; that supplement grants no Docs admission or complete census |
| Engineering admission | Render `.github/workflows/repository-admission.yml` with `node scripts/check-repository-admission.ts render QUALIFIED_PROTECTED_MAIN_SHA`; run the Central inert inspector against this source | This source adopts the canonical caller rendered from qualified protected Central main `279e401def9aba5e47577b657f382ea12b3860df` ([Central #642](https://github.com/agent-teams-ai/.github/pull/642)), which admits the exact Foundation 4.3.3/FMS 0.4.16/Stack 0.7.0 tuple. The latest completed [inspection 48934127744](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48934127744) passed on PR #6 main `91a75ad997008478355958a745a7ff3f30049`; this managed increment requires its own hosted inspection. Structural success remains `configured_not_qualified` |
| Commit identity | Render `.github/workflows/commit-author-identity.yml` through the existing identity onboarding command at `77a0f46cbfc7688cbabbe12ee819e50ba6f64234`; complete the separate [public repository event policy prerequisite](#public-repository-identity-event-policy) | The retained canonical implementation executed successfully for PR #4 head `738ddb851a7aecc8c6cc2571a41a12402aca8b01` in [run 48918302543](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48918302543); the exact-head `commit-author-identity` status passed through App `15368`. Administrative policy readback and required-check enforcement remain separate pending observations |
| Ordinary Docs registration | Existing Central Docs policy binds the real ID/name, active organization ownership, `docs_role: consumer`, `protocol_required: true`, admitted status and active profile `architecture/foundation/docs-protocol.yaml` | Pending first hosted repository admission; the local managed snapshot grants no remote status |
| Managed Docs caller | Native managed Plan/Apply owns `.github/workflows/docs-protocol.yml`, with retained Central revision `3be67a0523e4217999a052e8842393785f8e3300` selected by the qualified cohort | Installed by the actual native Apply; the existing authorizer must still accept a source-bound census/policy candidate and observe successful hosted execution |
| Native CI | Unconditional Ubuntu jobs execute the complete `pnpm check` on the two configured Node versions | Both lanes passed after PR #6 merged at `91a75ad997008478355958a745a7ff3f30049` in [run 48934127457](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48934127457); see the [qualification record](#qualification-record) |
| Required checks and repository settings | Observe real check contexts and their integration IDs, apply the owning additive rules, and read back enforcement and Actions PR creation/approval settings | Pending owner administration and independent readback |

The exact identity renderer is:

```sh
node scripts/onboard-commit-author-identity.mjs render --revision 77a0f46cbfc7688cbabbe12ee819e50ba6f64234
```

It installs the accepted identity implementation, rather than following a moving
Central branch. The dedicated required status is `commit-author-identity`, bound
to GitHub Actions App `15368`. The existing onboarding command owns the authenticated
dry-run, expected-head Apply and readback. The first default-branch installation
cannot protect its own bootstrap change. Preserve other rules and required checks.

The ordinary Docs caller must pin a retained immutable ancestor of protected
Central `main` with the admitted implementation. The local fixed semantic gate is
`pnpm docs:protocol:check`; it delegates to the actual semantic check over the
active `architecture/foundation/docs-protocol.yaml`. The generated authoring
profile inside `.docs-protocol` is not
the registered consumer profile. All four hosted authorization, structural,
qualification and semantic jobs must succeed; the final required context remains
`docs-protocol / docs-protocol-check`.

Central [tuple admission PR #594](https://github.com/agent-teams-ai/.github/pull/594)
and [producer contract successor PR #598](https://github.com/agent-teams-ai/.github/pull/598)
were delivered in that order. Their resulting protected main was
`28c6ba8a15cb0703eb57549202c7bf18b974afb3`, with successful post-merge CI.
They did not admit this new repository identity. The later
[Central #600](https://github.com/agent-teams-ai/.github/pull/600) installed the
reviewed public Foundation/FMS patch tuple at protected main
`3be67a0523e4217999a052e8842393785f8e3300`. Both its
[main CI](https://github.com/agent-teams-ai/.github/actions/runs/48927718821) and
[Node 24 compatibility](https://github.com/agent-teams-ai/.github/actions/runs/48927718829)
passed before this source's existing engineering caller was rendered with the
native owner at that exact revision. Later package versions still require their
own reviewed tuple. Render callers from the actual qualified protected main;
the defining-source revision is a separate coordinate.

After actual runs, read back the native Node contexts,
`admission / repository-admission`, the identity status and the Docs context.
Keep a concrete record of source head, caller pins, hosted runs, actual settings
and required-check enforcement. A green local check, an installed workflow or a
successful static inspector establishes none of those remote facts by itself.
Do not copy template repository IDs, authority records or historical receipts into
a new project's registration.

### Independent engineering and identity setup

The two canonical callers were installed on `main` through
[PR #3](https://github.com/agent-teams-ai/typescript-foundation-template/pull/3),
before the first managed Docs admission. They come from the existing Central owners at
`28c6ba8a15cb0703eb57549202c7bf18b974afb3`: the exact
`renderRepositoryAdmissionCaller` literal and the identity caller fixture.
Both callers were rendered by their existing native CLI owners after the
workspace was restored. The initial local and
[hosted inspection](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48906440472)
refused three module source/exclusion overlaps. This source removes six blanket
private-evidence directory exclusions and regenerates the quality topology with
the installed FMS projector. Foundation already recognizes only its verified
canonical hardlink duplicates through the published Repository Mutation owner;
unrecognized files remain visible to source coverage. No recovery evidence is
removed and the Central guard is unchanged.

The unchanged native inspector also passed in the
[post-merge hosted run](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48909190494)
on `bc9feab857e1f03baff316695ae4f3010920080e`: `configured_not_qualified`, no
issues and 28 inspected paths. The separate complete native consumer CI passed
on that same source. These are source-configuration and consumer-check results;
the inert inspector never executes consumer code or grants Docs admission.

The identity caller is on the real default branch and has passed on an actual
later PR. Administration uses the current Central owner's existing dry-run and
then its reviewed, expected-head Apply. The separate
[public repository event policy](#public-repository-identity-event-policy) below
applies to each new public copy; this CLI does not read or configure Actions
event policies:

```sh
node scripts/onboard-commit-author-identity.mjs --repo agent-teams-ai/typescript-foundation-template
node scripts/onboard-commit-author-identity.mjs --repo agent-teams-ai/typescript-foundation-template --expected-head ACTUAL_REVIEWED_DEFAULT_HEAD --apply
```

Use an authorized GitHub session with the current owner script and its current
policy/template/workflow images. The expected head is an observed value, not the
placeholder above. Preserve all unrelated rules. Caller installation alone is
not a protection or live-qualification result; its first bootstrap PR cannot
prove a `pull_request_target` workflow absent from that PR's default branch.
Observe a real later PR and the actual required context/app separately.

#### Public repository identity event policy

On 12 December 2026, [PR #4](https://github.com/agent-teams-ai/typescript-foundation-template/pull/4)
at `2591b5acf19ea5d3b19de38aa5a11cbbcf350022` produced identity runs
[48912935207](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48912935207)
and [48912954605](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48912954605)
with `startup_failure` and no jobs. Both provider annotations say that GitHub's
default public-repository policy restricts `pull_request_target` and requires an
Actions policy. The canonical verifier did not execute; this is not a successful
identity result or a failure inside its implementation.

Later real events resolved the execution prerequisite for this template. The
canonical job passed for final PR #4 head
`738ddb851a7aecc8c6cc2571a41a12402aca8b01`, including
[run 48918302543](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48918302543).
The resulting exact-head status `61384136075` was successful through GitHub
Actions App `15368`. The original startup failures remain historical evidence;
they are no longer an execution blocker. This observed execution does not expose
the private policy configuration or establish required-check enforcement.

Follow Central's [public repository identity event policy route](https://github.com/agent-teams-ai/.github/blob/main/docs/repository-admission.md#public-repository-identity-event-policy)
for this repository and every new public template copy. An authorized repository
administrator uses **Settings → Actions → Policies** or GitHub's documented
repository Actions policies API. First enumerate all existing and inherited
policies and read their applicable details. Allow `pull_request_target` only for
the exact installed `.github/workflows/commit-author-identity.yml`; preserve all
other policy rules, actor constraints, checks and permissions. This exception
applies to the reviewed immutable metadata verifier, which does not check out or
execute PR-head code. Keep its canonical trigger and pin. Do not apply a wildcard
or blanket allowance or replace an existing multi-rule policy with a create body.

Read back the actual policy and effective allowance before one legitimate retry
or real PR event. Inspect the resulting identity job and the canonical status on
the exact PR head separately from the existing owner ruleset/configuration audit.
Saving a policy does not prove live identity qualification or enforcement.
The retained template observations verify actual identity execution;
administrative policy readback and required-check enforcement require their own
current evidence. A new public copy must complete its own event-policy route.
Repeated runs alone cannot configure a
rejected event policy. See GitHub's
[default policy](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target#default-policy-for-pull_request_target),
[UI route](https://docs.github.com/en/actions/how-tos/administer/control-workflow-execution)
and [REST API](https://docs.github.com/en/rest/actions/policies?apiVersion=2026-03-10).

### First managed Docs adoption and hosted admission

The source and census prerequisites have been delivered through Central's
existing owners. [Central #607](https://github.com/agent-teams-ai/.github/pull/607)
merged at `892b51f09f8370c14ac7cc08a73d3c4959d1432b`. Its immutable
[Source26 r14 run](https://github.com/agent-teams-ai/.github/actions/runs/49036675053)
passed all 6,777 cases across 95 files and nine partitions, followed by successful
source and publication jobs. The resulting-main
[CI](https://github.com/agent-teams-ai/.github/actions/runs/49037845700) and
[Node 24 compatibility](https://github.com/agent-teams-ai/.github/actions/runs/49037845744)
lanes also passed. The canonical push selector is now corrected at its Central
owner; the earlier Nightly ambiguity requires no Runtime caller change.

[Central #606](https://github.com/agent-teams-ai/.github/pull/606) merged at
`c5074ca752be93a598730841a9f51c5e4750796e` after actual complete-census comparison
and all required checks. It moved four pending registrations into canonical
policy, retained their four existing full-FMS requirements and left the 15
census-only discoveries pending. It preserved the historical ledger. This
registration handoff does not assert the template's managed Docs admission.

The successor `docs-2026-12-12-typescript-starter-v3-r2` was published by
[Central #608](https://github.com/agent-teams-ai/.github/pull/608) at
`df703f43b99deb966865b691644fbcc4b62bc78b` and qualified by
[Central #609](https://github.com/agent-teams-ai/.github/pull/609) at
`d4be946d849a813660841eaed55546166bd437e4`. Its reusable workflow pins the
delivered `c5074ca752be93a598730841a9f51c5e4750796e` source. The
[saved r2 projection](plans/managed-docs-2026-12-12-r2/qualified-cohort.json)
binds the actual qualified lifecycle; it is evidence, not another registry.

From reviewed template source `c97b643873d205ceca1a07fac86ccf571465299c` and
protected Central `d4be946d849a813660841eaed55546166bd437e4`, the refreshed native
[Plan](plans/managed-docs-2026-12-12-r2/native-plan.json) had no issues: caller and
managed state required creation, and the other three assets were current.
Its reviewed digest was
`sha256:562ff7ab6ad116e8c6a36f6205d0d9390c20bca794e9c74ec315e9cdf9e43283`.
The actual [Apply](plans/managed-docs-2026-12-12-r2/native-apply.json) created those
two assets; integration and lock inputs were already satisfied. The subsequent
[Check](plans/managed-docs-2026-12-12-r2/native-check.json) returned all five assets
`exact-current`, with no issues. The semantic `pnpm docs:protocol:check` also passed.
This source-bound native checkpoint does not assert hosted admission or settings.
Read [PR #7](https://github.com/agent-teams-ai/typescript-foundation-template/pull/7)
and [Central's live policy](https://github.com/agent-teams-ai/.github/blob/main/governance/docs-protocol-policy-v2.json)
for the corresponding hosted state; the owner sequence below defines its evidence.

At the retained administration readback, `Protect main` ruleset 29361986 required
the two original Node checks, dependency review and engineering admission through
App 15368, with strict up-to-date checks and no bypass actors. Canonical Docs and
commit identity were absent from that observed ruleset; classic protection could
not be read through the integration (403). These are historical settings facts.
Complete onboarding requires current owner readbacks of actual enforcement.

This repository selected the existing managed generation-3 onboarding route.
[Central #601](https://github.com/agent-teams-ai/.github/pull/601) published the
candidate, and [Central #602](https://github.com/agent-teams-ai/.github/pull/602)
actually merged its VERIFIED/QUALIFIED events at
`20ad08e28eefd7f737a5946d943accd8130f5890`. The existing native registry validator,
repository selector and cohort projector selected
`docs-2026-12-12-typescript-starter-v3` for real repository ID `1493257728`.
The [saved projection](plans/managed-docs-2026-12-12/qualified-cohort.json) binds
that immutable authority; it is historical evidence and never a new registry.

The repository-owned input is
[docs-consumer-integration.json](architecture/foundation/docs-consumer-integration.json),
with profile version 4, cohort version 3 and managed state version 3. The original
[native Plan](plans/managed-docs-2026-12-12/native-plan.json) was reviewed before
its digest-bound [Apply](plans/managed-docs-2026-12-12/native-apply.json): five
managed asset writes, no issues. The subsequent
[native check](plans/managed-docs-2026-12-12/native-check.json) reported five
`exact-current` assets. Earlier generic script values and the old portable skill
were retired only after matching their exact reviewed preimages. Native ownership
handled the recognized AGENTS block and wrote the state, skill, caller and scripts.
These outputs record a fresh native operation after the execution workspace was
restarted. Earlier operation evidence was retained separately; no old receipt was
rewritten or presented as the result of the new operation.

The source-owned active profile preserves the existing portable semantic policy.
`docs:info`, `docs:find`, `docs:new`, `docs:check`, `docs:doctor`, `docs:recover` and
`docs:context` explicitly select that profile. `docs:init` remains the portable
bootstrap command for a fresh consumer; running it on this managed source is not
an upgrade route. The [qualification contract](architecture/foundation/docs-protocol-qualification.json)
uses a real native ADR-9000 authoring preview and its exact document/reachability
digest. The [saved preview](plans/managed-docs-2026-12-12/authoring-preview.json)
records that calculation without claiming an applied document.

Central's existing `verify-docs-consumer-gate.mjs run-qualification-v3` command
owns generation-3 hosted qualification. It dispatches to the published
`runDocsProtocolQualificationV3` API. The legacy managed `qualify` command covers
only older profile generations. The owner requirements follow this order; each
execution must use its actual source and evidence rather than infer remote state
from this local checkpoint:

1. Select the delivered successor through Central's actual `QUALIFIED` projection
   and retain its native qualification evidence with the template-owned input.
2. Use native Plan, reviewed digest-bound Apply and Check for the repository-owned
   integration input. The r2 first adoption above used the real portable Git
   preimages at `91a75ad997008478355255958a745a7ff3f30049`: only the reviewed
   generated caller and managed-state paths were restored to their proven absence
   before native creation. All reviewed feature files and earlier receipts were
   preserved. This records that initial adoption; a later managed update must use
   its applicable native upgrade route, not repeat the absence restoration.
3. Use the existing Central admission transition to register the actual configured
   source as a `bootstrap_pending` candidate with the desired Cohort. Keep observed
   qualification and admitted/bound fields unset until genuine execution exists.
4. Require all four owned jobs on the final PR source: `trusted-authorize`,
   `trusted-structural`, `trusted-qualification` and `docs-protocol-check`. After
   merging the template PR, require those jobs again on its actual resulting-main
   push. Preserve the exact repository, commit, run and attempt bindings.
5. Let the existing native admission observer bind the observed Cohort and its
   genuine default-branch evidence before the Central admitted/bound transition.
6. Complete additive repository administration with the existing owner and real
   settings readbacks. Preserve the four original required contexts, their App
   binding, strict checks and empty bypass list while adding canonical Docs and
   identity enforcement. Verify the actual Actions PR-creation/approval setting.

Local Plan/Apply, a green copy or an earlier source's CI does not establish these
later states. Historical five-asset receipts and earlier 7786/d511 results remain
unchanged; successor evidence must name its own actual source and execution.

[Central #604](https://github.com/agent-teams-ai/.github/pull/604) delivered and
qualified the native three-file handoff repair at
`74e90272262a35db1504333e5b1f24092a4d0157`. Its later
[scheduled inventory observation](https://github.com/agent-teams-ai/.github/actions/runs/48959199892)
still could not prove complete private-repository visibility and emitted no
census. The separate [full-fleet audit](https://github.com/agent-teams-ai/.github/actions/runs/48874072639)
found an ordinary-push identity mismatch when later Nightly checks shared the
canonical push contexts. These are retained historical observations. Central
#607 corrected canonical execution selection, and #606 completed the genuine
census handoff; successor eligibility and template admission have separate evidence.

## Architecture and applicability

The example's contract package is independently installable without the feature.
The portable feature is independently installable without Get Modular. The GM
adapter adds explicit composition, compatible peers and borrowed store inputs.
Application-owned ports express semantic operations and typed refusals; storage
representation and infrastructure remain in the selected adapter.

| Component | Use in this starter | Owning guidance and next boundary |
| --- | --- | --- |
| Engineering Foundation | Development-only source, coverage, suppression and agent workflow checks; native scaffold protocol | [Consumer adoption](https://github.com/agent-teams-ai/engineering-foundation/blob/main/docs/development/consumer-adoption.md) |
| FMS | Full v1.1 adoption over actual feature/source roles and rejecting controls | [Immutable standard and local adoption](https://github.com/agent-teams-ai/.github/blob/main/docs/architecture/feature-module-standard/README.md) |
| Stack Toolchain | Strict TypeScript, typed lint and formatting on actual maintained sources | [Tool owner](https://github.com/agent-teams-ai/engineering-foundation/blob/main/packages/stack-toolchain/README.md) |
| Docs Protocol | Portable repository-owned Markdown/YAML authority, search and authoring | [Portable workflow](https://github.com/agent-teams-ai/engineering-foundation/blob/main/docs/reference/open-source-docs-protocol.md) |
| Get Modular | Actual static Node composition, separate GM contracts and a qualified optional live preparation profile | [Consumer route and CMS](https://github.com/agent-teams-ai/get-modular/blob/main/docs/guides/consumer-quickstart.md) |
| node-or-bun | Explicit Node adapter for finite tool subprocesses in qualification | [Canonical process rule](https://github.com/agent-teams-ai/.github/blob/main/docs/development-tools.md#node-or-bun-process-execution) |
| MikroORM/PostgreSQL | Applicable when a project selects PostgreSQL; no database is required by the portable example | [ORM-first policy](https://github.com/agent-teams-ai/.github/blob/main/docs/backend-stack.md#orm-first-persistence-and-direct-driver-exceptions); implement the same store port and qualify real transactions, concurrency, isolation and recovery |
| Sync Foundation | Applicable for offline client replicas and pending commands | [Consumer readiness](https://github.com/agent-teams-ai/sync-foundation/blob/main/docs/integration/consumer-readiness.md); one queue/retry owner and feature-owned settlement |
| Extension Foundation | Independent semantic author and the qualified kit's editable project-owned Host packet, with separate installed profiles | [Local author/project routes](README.md#live-modules-and-independently-authored-plugins) and [qualified kit owner](https://github.com/agent-teams-ai/extension-foundation/blob/main/packages/README.md#start-a-project-owned-plugin-integration); production state, grants and admission remain project-owned |
| Live Module Updates | Optional live Document preparation over public 0.4.0, real held A/useful B/native cleanup and original-receipt reconciliation | [Local live entry](packages/document-gm/src/composition/live-document.ts), [exact release provenance](tests/fixtures/live-module-updates-provenance.json) and the [LMU owner](https://github.com/agent-teams-ai/live-module-updates); Host state and authority stay outside generations |
| Browser/Desktop/isolated execution | Conditional target adoption; no template execution claim | [LMU browser authority](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/architecture/cooperative-operation-usage.md#browser-local-durable-authority) and [release status](https://github.com/agent-teams-ai/live-module-updates/blob/main/docs/status.md); select a providing artifact and qualify the actual product target |

Adding a library does not add its runtime behavior. Do not copy a second updater,
registry, grant store, outbox, queue or ORM API into a new project. Reuse the
existing capability owner at a concrete need. Keep compatibility, state and
resource ownership explicit before a public or durable boundary is introduced.

### Exact optional profile inputs

The [CMS adoption](architecture/consumer-module-standard.json) binds current
contract ownership and the reviewed upstream document. Public GM core/assembly
0.8.0 and Resources 0.2.3 stay in the exact workspace catalog. Native Conformance
0.5.3 is a development tool and is absent from production closures. The semantic
contract and ordinary library continue to install without GM.

The live entry is an optional peer consumer of public LMU 0.4.0.
`pnpm-workspace.yaml` selects the exact registry version without an LMU override;
the frozen lock and independent installed consumer bind its version and SRI.
The [provenance](tests/fixtures/live-module-updates-provenance.json) preserves the
published archive URL, source, SHA-256, byte count, release run and attestation URL.
The release keeps the exact Node 24.22.3 / 26.12.1 engine contract.
Its optional PostgreSQL Host is a separate profile with matched MikroORM peers;
select it through the [owner route](docs/owners/starter.md#select-infrastructure-at-its-real-boundary)
when the project needs that authority. The finite Document example keeps its
existing Host-owned state and authority without installing database dependencies.

The plugin author uses [a separate qualified EF kit](tests/fixtures/plugin-author/provenance.json)
with Node 26.12.1 / pnpm 11.20.0. Its receiver-free semantic contract, generated
fixture image and archives change together. The retained compiled TEST Host
keeps private LMU 0.2.0; the editable `kit/project/` packet uses public LMU 0.4.0
in its own frozen installation. Neither may satisfy the other's imports. The
starter root is a third independent installation. The original kit is test input,
not a production dependency or a stable public EF SDK.

`plugin:author` creates an editable author and runs the owner's installed
artifact/lifecycle and project-source journeys. It retains `projectSource` and
actual results. `test:plugin-author` checks receiver-free types, a changed-helper
semantic refusal and the real selection/configuration/update/custody evidence.
The compiled Host's orderly restart does not certify durability for the new
in-memory project owner; each profile keeps its own claims.

The retained cohort now selects the packet built from the EF 0.2.0 release
commit [#118](https://github.com/agent-teams-ai/extension-foundation/pull/118).
Its Core, node-artifact and artifact-planner archives are byte-identical to the
published npm packages
[core](https://www.npmjs.com/package/@extension-foundation/core/v/0.2.0),
[node-artifact](https://www.npmjs.com/package/@extension-foundation/node-artifact/v/0.2.0) and
[artifact-planner](https://www.npmjs.com/package/@extension-foundation/artifact-planner/v/0.2.0).
Its pinned project guide and the [current two-domain reference](https://github.com/agent-teams-ai/extension-foundation/blob/main/fixtures/composed-review-consumer/README.md#compose-independent-domains-in-one-project)
describe independent Review/Quota execution. The native plugin gate observes
old-executable compatibility, independent lifecycle and the bounded
`strip-ansi-v1` dependency profile. The upstream PostgreSQL reconstruction
and scale qualification is provider evidence, not a template durability claim.
The [adoption plan](IMPLEMENTATION_PLAN.md#current-ef-multi-plugin-adoption--13-december-2026)
retains original source/receipt identities and the actual delivery status.

At the 13 December source review, LMU 0.5.0 adds a source-qualified browser
authority while the recorded published release remains 0.4.0. The root's 0.4.0
does not export `/browser`. Inspect the owner's current publication receipts
before selecting that entry; this template does not install an unpublished
version or infer browser/Electron qualification from Node checks.

Upgrade each owner cohort through its actual author/release qualification route.
Review the current owner documentation, source and selected archives, then prove
an independently installed consumer and a fresh project copy. Keep observed
current package versions separate from source-bound qualified controller pins.

## Starting another project

Use a clean checkout of the maintained template, or a clean clone of the repository
created by GitHub's **Use this template**, as the source. Keep its original managed
binding intact while the native owner validates it. Install the exact pinned tools,
using [README setup](README.md#start-here) if pnpm is absent, then create a separate
persistent portable project:

```sh
pnpm install --frozen-lockfile --ignore-scripts --config.engine-strict=true --strict-peer-dependencies
pnpm template:copy -- /absolute/existing-parent/my-project my-project @my-org/
```

Run the managed source on its pinned Node 26.12.1 Linux x64 controller. To run the
consumer lane on Node 24 instead, provide the other installed binary explicitly:

```sh
TEMPLATE_DOCS_NODE26_EXECUTABLE=/absolute/node-26.12.1/bin/node pnpm template:copy -- /absolute/existing-parent/my-project my-project @my-org/
```

The destination parent must exist. The destination must be absolute, absent and
outside the source after resolving parent symlinks. Initial inspection and exclusive
directory creation refuse a file, directory or symlink already present at either
step. Copying requires cooperative filesystem ownership: the caller must retain
exclusive control of the destination and its canonical parent/ancestor path until
completion. Other processes must not rename, replace or otherwise mutate the
destination or its access path while the command runs.

Use a lowercase project ID of at most 63 letters, digits and hyphens, starting with
a letter, and a lowercase npm scope such as `@my-org/`. Missing persistent arguments
produce a usage error. The same implementation serves `pnpm test:rename`, which
supplies a disposable unique identity. Persistent copies are retained after all
their checks succeed.

Under that ownership precondition, ordinary failure or handled SIGINT/SIGTERM
removes the created destination after the current awaited work settles.
Uncatchable termination can leave incomplete output; directory existence alone
does not prove success. Require a successful exit and the final
`installed consumers PASS` and `Portable project retained at ...` messages for a
persistent copy. Source files and native historical evidence remain in the source
checkout.

Choose a scope that is not used by an external dependency in the root or workspace
manifests. For example, `@agent-teams/` and `@get-modular/` are already dependency
scopes; use your own project scope. The root project name must also differ from
the workspace package names. These identity conflicts are refused before creating
the destination. Files selected for identity changes and their parent directories
must be ordinary files and directories; linked rewrite paths are refused before
copying, preserving their external targets.

For a Git source, the permanent command selects tracked files using Git and reads
their current working-tree contents. A tracked file stays selected when it matches
a later ignore rule. Ignored untracked files are excluded; other untracked inputs
cause a refusal so unrelated local files cannot silently enter the new project.
Commit or stage maintained additions, or remove unrelated files, before retrying.
Disposable `test:rename` also includes new non-ignored development files. Native
temporary directories and `.docs-protocol/cache` are excluded in either mode.

A generated portable directory can itself be copied without first initializing
Git. That route copies the supplied directory with the same native temporary
exclusions; it has no index from which to distinguish other local files. Use a
clean generated directory, or initialize Git and stage its maintained source
before adding local configuration. Neither mode modifies the source.

The command verifies actual native managed ownership before any destination write.
It excludes only the selected repository binding, active managed profile, managed
state, qualification contract, caller and managed skill, plus private transaction
directories. It validates the existing portable policy and removes the exact
observed managed route in the copy. Public canonical exports supply the portable
script fields. Native portable init then reviews all 17 targets, creates the copy's
skill, authoring profile and ADR index, replaces the route and applies that exact
digest. The reviewed ADR index bytes preserve the existing explicit ADR links.
An ordinary portable source takes the same route with two absent init targets.
Unknown managed assets, opaque bindings and custom portable policy changes refuse
instead of being silently discarded. Other architecture records and historical
plans are preserved byte for byte, with their original identities.
The deliberately damaged managed-asset fixture belongs to `test:rename`; permanent
creation performs the same positive source and consumer validation without running
that injected refusal scenario.

The successful directory contains its own package scope, project identity, native
lock, initialized portable Docs authority and tested source. It contains no Git
metadata from the source. For a repository already created with **Use this template**,
attach its real existing history and open a normal project-identity PR. From the
new directory, replace the example URL with that repository's actual URL:

```sh
cd /absolute/existing-parent/my-project
git init -b main
git remote add origin https://github.com/YOUR_OWNER/YOUR_REPOSITORY.git
git fetch origin main
git reset --mixed origin/main
git switch -c chore/adopt-project-identity
git add .
git commit -m "chore: adopt portable project identity"
git push -u origin chore/adopt-project-identity
```

The mixed reset above attaches the existing parent commit and index while retaining
the newly generated working files. The change is reviewed through the new repository's
normal PR checks. For a genuinely empty remote repository, initialize the successful
directory and publish its initial commit through that repository's setup route.

Before expanding the example, record the new project's purpose, owner,
classification, targets and non-goals, then update its README and owner document.
Keep or replace the example as one coherent feature change. New package boundaries
use the native scaffold Plan/review/Apply route. Saved starter plans and receipts
describe this template's original operations; never replay them for the new project.
An interrupted transaction requires its owning recovery route.

Complete the new repository's own Central registration, Docs applicability,
immutable callers, security configuration and required-check readback. The copied
project is portable; template repository IDs, managed admission, remote permissions
and historical PASS results do not transfer. Additional product runtime profiles
need their own actual consumer evidence.

Before the first supported publication, choose the new capability's stable
semantic namespace and update its descriptors, declarations and independent
wiring oracle together. Project/package renaming is not a migration of an existing
contract identity. The copied Document demonstration retains its `starter/` IDs;
replace that demonstration with the product's owned capabilities. Preserve the
retained upstream artifact, standard and qualification identities unchanged.

## Maintaining the template

Follow the cross-repository
[maintained starter obligation](https://github.com/agent-teams-ai/.github/blob/main/docs/development/maintained-typescript-starter.md)
and Foundation's
[release maintenance route](https://github.com/agent-teams-ai/engineering-foundation/blob/main/docs/release.md#maintained-starter-and-documentation-consumers).

This starter is a maintained consumer. A producer change to an adopted package,
source rule, public contract or documented route must include an impact review of
this template. The producer owner opens or updates the bounded template adoption
PR when an update is needed and links its final result from that producer's
delivery record. An unchanged template still needs a concrete no-impact reason.

The template owner reviews one coherent exact cohort, updates manifest/catalog
and native lock together, executes the full checks and external consumers, and
updates current guidance. Historical plans, receipts, failures and immutable
evidence retain their original identities. A release or moving `latest` tag alone
does not qualify the new cohort, and a copied project chooses its own adoption.

For recently published tools, pnpm validates the existing lock before resolving
the replacement. Retain its previously reviewed, version-specific
`minimumReleaseAgeExclude` entries while adding the newly reviewed exact versions
and generating the native lock. Remove obsolete entries before replaying the
final frozen online and offline installations. The final workspace keeps only
the selected current exceptions.

Routine updates use the inherited Central Renovate preset. Dependabot remains
the security-update owner. The Central preset intentionally reserves managed
Docs/Foundation cohort proposals for their qualification route; do not claim
that Renovate automatically updates those disabled package rules, enable them
locally by accident, or add a competing updater. The component owners' reviewed
cohort proposal and template adoption close that part of maintenance.

Changes to current guidance use default-branch owner links. Exact evidence uses
full Git commit permalinks. Keep one version authority in the manifest/lock;
do not maintain copied version tables across every linked repository. Update the
known incoming owner links when moving this maintained guide.

## Qualification record

The initial local `pnpm check` passed on Linux with Node 26.12.1 and pnpm 11.28.10
after native strict installation and frozen-lock validation. It included build,
strict typing, full syntax/typed lint, FMS, Docs, all five declared Foundation
engineering capabilities, 12 runtime tests with no skips, three separate packed
consumers, four rejecting source-policy controls and a fresh uniquely renamed
consumer. The [implementation plan](IMPLEMENTATION_PLAN.md#completed-local-qualification)
records the actual scope and the input-capture regression.

After the cold-consumer fix in [PR #1](https://github.com/agent-teams-ai/typescript-foundation-template/pull/1),
the [post-merge hosted run 48894924992](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48894924992)
passed on both Node 24.22.3 and 26.12.1 for source
`e8ba7c467393bb93a85296a81460da35e98c686b`. Each lane ran the complete native
gate, all 12 runtime tests, five Foundation capabilities, three independently
installed packed consumers, four rejecting controls and its own renamed-project
qualification. These are dated execution results; later source changes require
their own applicable checks. Managed admission and remote enforcement are separate.

[PR #3](https://github.com/agent-teams-ai/typescript-foundation-template/pull/3)
installed both canonical bootstrap callers and corrected the blanket source
exclusions at `bc9feab857e1f03baff316695ae4f3010920080e`. Its separate
[post-merge CI 48909190113](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48909190113)
passed the complete `pnpm check` on Node 24.22.3 and 26.12.1 with pnpm 11.28.10.
Each lane passed all 12 runtime tests without skips, all five Foundation
capabilities, all three packed consumers, four rejecting controls and its own
freshly renamed project. The
[post-merge engineering inspection](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48909190494)
and [CodeQL](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48909188841)
also passed on that source. These observations were read from their completed
attempt-1 runs; later changes require their own checks.

The repository API separately confirmed `is_template: true` on 12 December 2026
at 01:23:13 UTC, for repository ID `1493257728`, public visibility and default
branch `main`. This enables template creation; it does not complete registration,
managed Docs qualification or remote enforcement. The installed identity caller
subsequently passed on PR #4 as recorded in the
[event policy section](#public-repository-identity-event-policy); its owner
administration/readback and required-check enforcement remain separate.

[PR #4](https://github.com/agent-teams-ai/typescript-foundation-template/pull/4)
merged the managed-input rename guard at
`6b38737eff2e399665a5f7b60ac0938f4c2c866a`. The completed
[post-merge CI 48918508618](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48918508618)
passed on both Node 24.22.3 and 26.12.1: 13 runtime tests without failures or
skips, five Foundation capabilities, three independently installed packed
consumers, four rejecting controls and a distinct renamed project in each lane.
The [engineering inspector](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48918508825)
and [CodeQL](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48918507770)
also passed on that exact main source. Those runs qualified the portable example
and its rejecting managed-input guard. They did not qualify a managed source copy
or the then-unpublished scaffold correction.

The initial scaffold failure is retained as original failure evidence. Native recovery
has not been bypassed. Completed private retirement evidence remains on disk and
is ignored by Git. The native Foundation reader removes only verified canonical
hardlink duplicates from production census; an unknown source in those directories
remains covered. New package adoption must declare its real source roles and
legitimate generated roots, then regenerate the quality topology. Do not exclude
handwritten source or delete unresolved recovery evidence.

Completed preparation uses a fresh Git-backed consumer: three native Foundation
library-boundary Plans were reviewed and applied through the reviewed source
candidate; portable Docs Protocol init and ADR creation were previewed and applied
with their exact digests. Saved `plans/` outputs are historical evidence of these
creation operations. They do not prove the final handwritten source or a released
Foundation artifact. The failed earlier consumer remains separate and unchanged.

The original source candidate corrected terminal-evidence names that otherwise collide
across fresh CLI invocations reusing a process ID. The upstream regression proves
old-runtime failure and new-runtime success with preserved completed evidence.
The new public qualification below uses the released correction and its associated
FMS patch. Earlier source-candidate receipts retain their original compiler and
authority identities. Neither those receipts nor the new public proof establishes
hosted managed admission or remote required-check enforcement.

### Published scaffold correction and current native baseline

[Foundation release #545](https://github.com/agent-teams-ai/engineering-foundation/pull/545)
merged at `c7253c803529f57aef94c259cdbcaefd75fe1b79`. Its ordinary
[publisher 48923000124](https://github.com/agent-teams-ai/engineering-foundation/actions/runs/48923000124/attempts/1)
released Foundation **4.3.3** and FMS **0.4.16**. Native signature verification,
registry reconciliation, exact archive digests, signed provenance and stable
release tags agreed with that protected-main source. This template retains
Stack **0.6.0**, updates its native lock and selects only the two new exact
minimum-age exceptions.

The [new public bootstrap record](plans/public-foundation-4.3.3/qualification.json)
contains the exact artifact identities and links to six fresh native Plan/receipt
files. A new Git-backed consumer used its own project ID and the template's
actual intents, catalog, owner document and library-boundary recipe. The native
package graph contained the same 264 package entries and snapshots as the adopted
template. Both native installations and their frozen offline replays passed.
All 2,992 Foundation files and 84 FMS files matched the downloaded public archives
in both installed consumers. FMS resolved the same physical Foundation package;
the effective root, Foundation and Stack compilers were TypeScript 7.0.2.

All three new Plans reported compiler 4.3.3 and empty diagnostics. Each Plan was
reviewed against current authority digests and three absent target files before
its Apply. Every receipt reported `applied`, commit state `committed`, the exact
reviewed `planDigest`, three applied operations and empty diagnostics. The three
journeys retained 60 native terminal files; earlier bytes and inode identities
survived each subsequent Apply. Previously completed journal snapshots, terminal
evidence and original receipts remained unchanged. The native owner performed
the new transaction writes. The ten original `plans/` files remain unchanged.

Capture JSON through `pnpm --silent exec agent-teams-foundation ... --json`.
After a scaffold creates another workspace package, pnpm can perform its native
workspace refresh before running the command. Its normal status output otherwise
precedes the CLI JSON. The original mixed stdout from the second Plan was retained;
a fresh silent invocation produced the identical native Plan object, which was
then reviewed and applied. Native outputs were not repaired by text editing.

The adopted template separately passed its complete `pnpm check` on Linux with
Node 26.12.1 and pnpm 11.28.10: strict build/typecheck, Stack/FMS/topology, coverage,
typed lint and Docs; all 13 runtime tests without failures or skips; all five
Foundation capabilities; native development-only and registry checks; three
independent packed consumers; four rejecting controls; and a fresh renamed
consumer `qualification-995e376a-94ad-4619-afcc-e4465033964a` with its own scope,
native lock, frozen installation, full source checks and installed consumers.
The source inputs and native lock remained unchanged throughout that run.

This local result binds the executed code, policies and public package graph.
At that earlier checkpoint, the readiness text, new historical output files and
canonical caller were added afterwards. PR #5 subsequently supplied the completed
hosted Node 24/26 checks and engineering inspection recorded below. The generated empty boundaries
establish native bootstrap behavior; the complete handwritten feature is covered
by the separate full template route. Managed onboarding, managed-source copying
and remote administration/enforcement were still separate unfinished work at that
checkpoint; current native source adoption is recorded above.

The reciprocal maintenance navigation is introduced by
[Central PR #599](https://github.com/agent-teams-ai/.github/pull/599) and
[Foundation PR #544](https://github.com/agent-teams-ai/engineering-foundation/pull/544).
Both changes are merged: Central at
`72c6c76b3c6ba5fa0aeddb0081464c3c6c0b5548` and Foundation at
`ff24f5dfc9f49e27117a4b3a6368a1c8e6fec972`. Their maintained default-branch
pages and anchors are available. Foundation
[release PR #545](https://github.com/agent-teams-ai/engineering-foundation/pull/545)
delivered the published correction adopted and qualified above. Current-guide
links stay on the owning default branch; historical evidence retains its original
revision.

### Delivered portable copy baseline on 12 December 2026

[PR #5](https://github.com/agent-teams-ai/typescript-foundation-template/pull/5)
delivered the public correction at `e1493dd9aa41fd678daf0be7ca15e6a537cc3db5`.
Its [post-main CI](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48931331227)
passed on Node 24.22.3 and 26.12.1, including all 13 runtime tests, five Foundation
capabilities, three packed consumers, four rejecting controls and a fresh renamed
consumer in each lane. Its
[engineering inspection](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48931331478)
also passed.

[PR #6](https://github.com/agent-teams-ai/typescript-foundation-template/pull/6)
replaced text editing of portable authoring identity with native Docs init and
added the read-only custom-policy refusal. It merged at
`91a75ad997008478355958a745a7ff3f30049`. Both lanes in
[post-main CI 48934127457](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48934127457)
passed all 14 runtime tests with zero skips, five Foundation capabilities, three
independently installed packed consumers, four boundary controls and native
portable Plan/Apply in a distinct renamed project. The
[engineering inspector 48934127744](https://github.com/agent-teams-ai/typescript-foundation-template/actions/runs/48934127744)
passed on that exact source. These dated runs establish the delivered portable
baseline; this managed source increment requires its own final hosted checks.


### Shared installed-consumer admission with Stack 0.7.0

The template selects the released `stack-toolchain@0.7.0` from
[Foundation #553](https://github.com/agent-teams-ai/engineering-foundation/pull/553),
merged at `0ff2e136560dedde2a86ec8da240be07bbf8fa86`. The native lock retains
registry integrity
`sha512-wwUwh1GHIQaeYUKKZlPV4uGRPhi5pyuN8ZZT8Lo4vY3tduqtqEKKFgTGmoO276UocBvcqpoSEddQJkbKlisvog==`;
the public archive was independently checked against that SHA-512. Other
Foundation, FMS, Docs, compiler and runtime selections remain unchanged.

`pnpm test:packed` first runs `stack-toolchain consumer:check --json` with the
five declared profiles in `toolchain.config.json`, then the existing repository
runner. The shared command owns isolated packing, strict installation, complete
package coverage, exact production closure and public type/runtime consumption.
The retained runner still proves frozen online/offline replay, runtime portable
imports, exact LMU lock provenance and contract variance rejection. No parity or
full-replacement claim is made for checks the shared CLI does not perform.

The copy route rewrites the explicit package identities in the Stack config.
The disposable growth route extends both profile sets for CSV and Document
Export, requires their native JSON admission evidence and retains the existing
ordinary-`pnpm check` TS2322 rejection. The command guard rejects omitting either
packed-consumer command, replacing it with a no-op or recursing into `pnpm check`.
Nested packed checks have a five-minute process budget; the existing hosted
Node 24/26 lanes retain their fifteen-minute job limit. Qualification remains
serial and uses no application or device launch.

Local source preparation verified native lock generation and frozen/offline
lock-only consistency on Node 26.12.1 with pnpm 11.28.10. Full installed and
managed-copy qualification belongs to the exact-source hosted `pnpm check` on
the existing Linux Node 24/26 lanes; lock-only validation is not an installed
consumer result. The external local package materialization was stopped after
persistent store IO delays, without changing any shared store data.


The current admission caller is rendered by the unchanged owner CLI from the
immutable [Central #642](https://github.com/agent-teams-ai/.github/pull/642)
source `279e401def9aba5e47577b657f382ea12b3860df`. Its successor admits only the
exact `4.3.3` / `0.4.16` / `0.7.0` development graph alongside retained reviewed
choices; neighboring versions, ranges, missing tools and production dependency
placement remain rejected. Identity, Docs and other workflow pins are unchanged.
The backend's separate [source qualification](https://github.com/agent-teams-ai/typescript-backend-template/actions/runs/52093230305)
on `66e8795385365adab4fff35fe8b2f9c832d5cbb6` passed the complete Node 24/26
route, including all five shared and retained consumer profiles, exact command
refusals, renamed/grown consumers and the ordinary TS2322 growth probe. That
source run does not replace the final caller revision's required checks.
