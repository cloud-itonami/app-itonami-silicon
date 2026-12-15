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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    lastProcessedAt: {
      displayName: 'LastProcessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lotId: {
      displayName: 'LotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    positionIndex: {
      displayName: 'PositionIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    processStage: {
      displayName: 'ProcessStage';
      multiplicity: false;
      nullable: false;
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
    waferId: {
      displayName: 'WaferId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yieldScore: {
      displayName: 'YieldScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Advances a wafer to the next processing stage and records a ledger entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastProcessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lotId: ActionParam.PrimitiveType<'string'>;

    readonly positionIndex: ActionParam.PrimitiveType<'integer'>;

    readonly processStage: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waferId: ActionParam.PrimitiveType<'string'>;

    readonly yieldScore?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances a wafer to the next processing stage and records a ledger entry.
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
 * Advances a wafer to the next processing stage and records a ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastProcessedAt]
 * @param {ActionParam.PrimitiveType<"string">} lotId
 * @param {ActionParam.PrimitiveType<"integer">} positionIndex
 * @param {ActionParam.PrimitiveType<"string">} processStage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} waferId
 * @param {ActionParam.PrimitiveType<"double">} [yieldScore]
 */
export interface advanceWaferStage extends ActionDefinition<advanceWaferStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceWaferStage';
    description: 'Advances a wafer to the next processing stage and records a ledger entry.';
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
