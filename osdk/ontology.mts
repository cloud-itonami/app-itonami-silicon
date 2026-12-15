import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-silicon under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFabLot = defineObject({
  apiName: "FabLot",
  displayName: "Fab Lot",
  pluralDisplayName: "Fab Lots",
  description: "An append-only lot record tracking a batch of wafers through the fabrication pipeline.",
  primaryKeyPropertyApiName: "lotId",
  titlePropertyApiName: "lotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lotId: str(),
    lotName: str(),
    waferCount: int(),
    currentStage: str(),
    openedAt: ts(),
    isLocked: bool(),
    postId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWafer = defineObject({
  apiName: "Wafer",
  displayName: "Wafer",
  pluralDisplayName: "Wafers",
  description: "An individual silicon wafer within a lot, tracked through processing stages.",
  primaryKeyPropertyApiName: "waferId",
  titlePropertyApiName: "waferId",
  implementsInterfaces: interfaceMapping,
  properties: {
    waferId: str(),
    lotId: str(),
    positionIndex: int(),
    processStage: str(),
    yieldScore: dbl(),
    lastProcessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabCell = defineObject({
  apiName: "FabCell",
  displayName: "Fab Cell",
  pluralDisplayName: "Fab Cells",
  description: "A fabrication cell (lithography, wafer processing, chip test, or packaging) with its state machine.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellType: str(),
    stateMachineState: str(),
    capacity: int(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    waferId: str(),
    flowId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabFlow = defineObject({
  apiName: "FabFlow",
  displayName: "Fab Flow",
  pluralDisplayName: "Fab Flows",
  description: "A defined fabrication flow routing wafers through ordered cell stages.",
  primaryKeyPropertyApiName: "flowId",
  titlePropertyApiName: "flowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flowId: str(),
    flowName: str(),
    stageCount: int(),
    isActive: bool(),
    createdBy: str(),
    activatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLotLedgerEntry = defineObject({
  apiName: "LotLedgerEntry",
  displayName: "Lot Ledger Entry",
  pluralDisplayName: "Lot Ledger Entrys",
  description: "An append-only ledger entry recording a traceable event in a lot's history.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    lotId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social media post generated by the silicon actor for external communication.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    postContent: str(),
    publishedAt: ts(),
    isPublished: bool(),
    relatedLotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLotContainsWafer = defineLink({
  apiName: "lotContainsWafer",
  one: {
    object: objFabLot,
    metadata: {
      apiName: "wafers",
      displayName: "wafers",
      pluralDisplayName: "wafers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWafer,
    metadata: {
      apiName: "parentLot",
      displayName: "parentLot",
      pluralDisplayName: "parentLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lotId",
});

export const linkWaferRoutedThroughCell = defineLink({
  apiName: "waferRoutedThroughCell",
  one: {
    object: objWafer,
    metadata: {
      apiName: "assignedCells",
      displayName: "assignedCells",
      pluralDisplayName: "assignedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabCell,
    metadata: {
      apiName: "routedWafers",
      displayName: "routedWafers",
      pluralDisplayName: "routedWafers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "waferId",
});

export const linkFlowDefinesCellSequence = defineLink({
  apiName: "flowDefinesCellSequence",
  one: {
    object: objFabFlow,
    metadata: {
      apiName: "orderedCells",
      displayName: "orderedCells",
      pluralDisplayName: "orderedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabCell,
    metadata: {
      apiName: "definingFlow",
      displayName: "definingFlow",
      pluralDisplayName: "definingFlow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "flowId",
});

export const linkLotLedgerTracksLot = defineLink({
  apiName: "lotLedgerTracksLot",
  one: {
    object: objFabLot,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLotLedgerEntry,
    metadata: {
      apiName: "trackedLot",
      displayName: "trackedLot",
      pluralDisplayName: "trackedLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lotId",
});

export const linkSocialPostReferencesLot = defineLink({
  apiName: "socialPostReferencesLot",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "referencedLots",
      displayName: "referencedLots",
      pluralDisplayName: "referencedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabLot,
    metadata: {
      apiName: "referencingPost",
      displayName: "referencingPost",
      pluralDisplayName: "referencingPost",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postId",
});

export const actionOpenNewLot = defineCreateObjectAction({
  objectType: objFabLot,
  apiName: "open-new-lot",
  displayName: "Open New Lot",
  description: "Opens a new fabrication lot with initial wafer count and assigns it to a fab flow.",
  status: "active",
  parameterConfiguration: {
    lotId: reqStr(),
    lotName: reqStr(),
    waferCount: reqInt(),
    currentStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceWaferStage = defineCreateObjectAction({
  objectType: objWafer,
  apiName: "advance-wafer-stage",
  displayName: "Advance Wafer Stage",
  description: "Advances a wafer to the next processing stage and records a ledger entry.",
  status: "active",
  parameterConfiguration: {
    waferId: reqStr(),
    lotId: reqStr(),
    positionIndex: reqInt(),
    processStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateFabCell = defineCreateObjectAction({
  objectType: objFabCell,
  apiName: "activate-fab-cell",
  displayName: "Activate Fab Cell",
  description: "Transitions a fab cell's state machine to operational and begins accepting wafers.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellType: reqStr(),
    stateMachineState: reqStr(),
    capacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLotLedgerEntry = defineCreateObjectAction({
  objectType: objLotLedgerEntry,
  apiName: "append-lot-ledger-entry",
  displayName: "Append Lot Ledger Entry",
  description: "Appends a new immutable entry to the lot's traceability ledger.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    lotId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Marks a social post as published and records the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    postContent: reqStr(),
    publishedAt: reqTs(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
