export const REPO_FULL_NAME = "cloud-itonami/app-itonami-silicon" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-silicon-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.siliconfaborchestration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSilicon" as const;
export const ONTOLOGY_DISPLAY_NAME = "Silicon Fab Orchestration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ternary silicon-fab orchestration ontology covering lithography, wafer processing, chip test, packaging, and append-only lot traceability for the Itonami silicon actor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/silicon-fab-orchestration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FabLot": "lotId",
  "Wafer": "waferId",
  "FabCell": "cellId",
  "FabFlow": "flowId",
  "LotLedgerEntry": "entryId",
  "SocialPost": "postId"
} as const;
export const ACTION_BINDINGS = {
  "open-new-lot": {
    "objectType": "FabLot",
    "primaryKey": "lotId"
  },
  "advance-wafer-stage": {
    "objectType": "Wafer",
    "primaryKey": "waferId"
  },
  "activate-fab-cell": {
    "objectType": "FabCell",
    "primaryKey": "cellId"
  },
  "append-lot-ledger-entry": {
    "objectType": "LotLedgerEntry",
    "primaryKey": "entryId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "postId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
