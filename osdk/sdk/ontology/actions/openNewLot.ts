import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openNewLot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentStage: {
      displayName: 'CurrentStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flowId: {
      displayName: 'FlowId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isTraceable: {
      displayName: 'IsTraceable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lotName: {
      displayName: 'LotName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    openedTs: {
      displayName: 'OpenedTs';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    waferCount: {
      displayName: 'WaferCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Opens a new fabrication lot with initial wafer count and assigns a traceable ledger.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStage: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTraceable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotId: ActionParam.PrimitiveType<'string'>;

    readonly lotName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly openedTs?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waferCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new fabrication lot with initial wafer count and assigns a traceable ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openNewLot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openNewLot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new fabrication lot with initial wafer count and assigns a traceable ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentStage
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flowId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTraceable]
 * @param {ActionParam.PrimitiveType<"string">} lotId
 * @param {ActionParam.PrimitiveType<"string">} lotName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [openedTs]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} waferCount
 */
export interface openNewLot extends ActionDefinition<openNewLot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openNewLot';
    description: 'Opens a new fabrication lot with initial wafer count and assigns a traceable ledger.';
    displayName: 'Open New Lot';
    modifiedEntities: {
      FabLot: {
        created: true;
        modified: false;
      };
    };
    parameters: openNewLot.ParamsDefinition;
    rid: 'ri.action.open-new-lot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-new-lot';

    signatures: openNewLot.Signatures;
  };
  apiName: 'openNewLot';
  type: 'action';
  unsanitizedApiName: 'open-new-lot';
  osdkMetadata: typeof $osdkMetadata;
}

export const openNewLot: openNewLot = {
  apiName: 'openNewLot',
  type: 'action',
  unsanitizedApiName: 'open-new-lot',
  osdkMetadata: $osdkMetadata,
};
