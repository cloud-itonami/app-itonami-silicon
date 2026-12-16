import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceWaferStage {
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
    defectDensity: {
      displayName: 'DefectDensity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProcessed: {
      displayName: 'IsProcessed';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stageEnteredTs: {
      displayName: 'StageEnteredTs';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    waferId: {
      displayName: 'WaferId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Advances a wafer to the next processing stage, appending a ledger entry.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStage: ActionParam.PrimitiveType<'string'>;

    readonly defectDensity: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProcessed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lotId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stageEnteredTs?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waferId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances a wafer to the next processing stage, appending a ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceWaferStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceWaferStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances a wafer to the next processing stage, appending a ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentStage
 * @param {ActionParam.PrimitiveType<"double">} defectDensity
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProcessed]
 * @param {ActionParam.PrimitiveType<"string">} lotId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [stageEnteredTs]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} waferId
 */
export interface advanceWaferStage extends ActionDefinition<advanceWaferStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceWaferStage';
    description: 'Advances a wafer to the next processing stage, appending a ledger entry.';
    displayName: 'Advance Wafer Stage';
    modifiedEntities: {
      Wafer: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceWaferStage.ParamsDefinition;
    rid: 'ri.action.advance-wafer-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-wafer-stage';

    signatures: advanceWaferStage.Signatures;
  };
  apiName: 'advanceWaferStage';
  type: 'action';
  unsanitizedApiName: 'advance-wafer-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceWaferStage: advanceWaferStage = {
  apiName: 'advanceWaferStage',
  type: 'action',
  unsanitizedApiName: 'advance-wafer-stage',
  osdkMetadata: $osdkMetadata,
};
