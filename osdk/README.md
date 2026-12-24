<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-silicon — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-silicon-v1`
- **Display Name**: Silicon Fab Orchestration Ontology
- **Verification State**: `confirmed` (FabLot only; the other classes stay `hypothesis`)
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `siliconFabOrchestrationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `siliconFabOrchestrationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FabCell` (PK: `cellId`) — A physical or logical fabrication cell (lithography, wafer processing, chip test, packaging) with a state machine governing transitions.
- `FabFlow` (PK: `flowId`) — A defined process flow routing wafers through ordered fab cells with validation gates.
- `FabLot` (PK: `lotId`) — A batch of wafers tracked through the fabrication pipeline with append-only ledger traceability.
- `Wafer` (PK: `waferId`) — An individual silicon wafer within a lot, tracked through processing stages.
- `LotLedgerEntry` (PK: `entryId`) — An append-only immutable record in the lot traceability ledger.
- `SocialPost` (PK: `postId`) — A governed social media post artifact within the AT Protocol lexicon boundary.
