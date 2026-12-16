import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFabCell = defineObject({
  apiName: "FabCell",
  displayName: "Fab Cell",
  pluralDisplayName: "Fab Cells",
  description: "A physical or logical fabrication cell (lithography, wafer processing, chip test, packaging) with a state machine governing transitions.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellType: str(),
    currentState: str(),
    isActive: bool(),
    lastTransitionTs: ts(),
    capacityUtilization: dbl(),
    waferId: str(),
    flowId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabFlow = defineObject({
  apiName: "FabFlow",
  displayName: "Fab Flow",
  pluralDisplayName: "Fab Flows",
  description: "A defined process flow routing wafers through ordered fab cells with validation gates.",
  primaryKeyPropertyApiName: "flowId",
  titlePropertyApiName: "flowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flowId: str(),
    flowName: str(),
    stepCount: int(),
    createdAtTs: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFabLot = defineObject({
  apiName: "FabLot",
  displayName: "Fab Lot",
  pluralDisplayName: "Fab Lots",
  description: "A batch of wafers tracked through the fabrication pipeline with append-only ledger traceability.",
  primaryKeyPropertyApiName: "lotId",
  titlePropertyApiName: "lotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lotId: str(),
    lotName: str(),
    waferCount: int(),
    currentStage: str(),
    openedTs: ts(),
    isTraceable: bool(),
    entryId: str(),
    flowId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    currentStage: str(),
    defectDensity: dbl(),
    stageEnteredTs: ts(),
    isProcessed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLotLedgerEntry = defineObject({
  apiName: "LotLedgerEntry",
  displayName: "Lot Ledger Entry",
  pluralDisplayName: "Lot Ledger Entrys",
  description: "An append-only immutable record in the lot traceability ledger.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    lotId: str(),
    eventType: str(),
    eventTs: ts(),
    actorId: str(),
    isImmutable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A governed social media post artifact within the AT Protocol lexicon boundary.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    postText: str(),
    publishedTs: ts(),
    isPublished: bool(),
    engagementScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "lot",
      displayName: "lot",
      pluralDisplayName: "lot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lotId",
});

export const linkWaferProcessedByCell = defineLink({
  apiName: "waferProcessedByCell",
  one: {
    object: objWafer,
    metadata: {
      apiName: "processingCells",
      displayName: "processingCells",
      pluralDisplayName: "processingCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabCell,
    metadata: {
      apiName: "wafer",
      displayName: "wafer",
      pluralDisplayName: "wafer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "waferId",
});

export const linkFabFlowRoutesThroughCell = defineLink({
  apiName: "fabFlowRoutesThroughCell",
  one: {
    object: objFabFlow,
    metadata: {
      apiName: "routedCells",
      displayName: "routedCells",
      pluralDisplayName: "routedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabCell,
    metadata: {
      apiName: "flow",
      displayName: "flow",
      pluralDisplayName: "flow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "flowId",
});

export const linkLotLedgerTracksLot = defineLink({
  apiName: "lotLedgerTracksLot",
  one: {
    object: objLotLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabLot,
    metadata: {
      apiName: "lot",
      displayName: "lot",
      pluralDisplayName: "lot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkFabFlowGovernsLot = defineLink({
  apiName: "fabFlowGovernsLot",
  one: {
    object: objFabFlow,
    metadata: {
      apiName: "governedLots",
      displayName: "governedLots",
      pluralDisplayName: "governedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabLot,
    metadata: {
      apiName: "flow",
      displayName: "flow",
      pluralDisplayName: "flow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "flowId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "siliconFabOrchestrationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "siliconFabOrchestrationGovernedRecords",
      displayName: "siliconFabOrchestrationGovernedRecords",
      pluralDisplayName: "siliconFabOrchestrationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabCell,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "siliconFabOrchestrationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "siliconFabOrchestrationDomainItems",
      displayName: "siliconFabOrchestrationDomainItems",
      pluralDisplayName: "siliconFabOrchestrationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabCell,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenNewLot = defineCreateObjectAction({
  objectType: objFabLot,
  apiName: "open-new-lot",
  displayName: "Open New Lot",
  description: "Opens a new fabrication lot with initial wafer count and assigns a traceable ledger.",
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
  description: "Advances a wafer to the next processing stage, appending a ledger entry.",
  status: "active",
  parameterConfiguration: {
    waferId: reqStr(),
    lotId: reqStr(),
    currentStage: reqStr(),
    defectDensity: reqDbl(),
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
  description: "Activates a fab cell for processing, transitioning its state machine to ACTIVE.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellType: reqStr(),
    currentState: reqStr(),
    isActive: reqBool(),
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
  description: "Appends an immutable traceability entry to the lot ledger.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    lotId: reqStr(),
    eventType: reqStr(),
    eventTs: reqTs(),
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
  description: "Publishes a governed social post artifact through the AT Protocol boundary.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    postText: reqStr(),
    publishedTs: reqTs(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
