import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FabLot } from './FabLot.js';
import type { FabCell } from './FabCell.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace Wafer {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'currentStage'
    | 'defectDensity'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isProcessed'
    | 'lotId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'stageEnteredTs'
    | 'updatedAt'
    | 'validationDigest'
    | 'waferId';

  export interface Links {
    readonly lot: $SingleLinkAccessor<FabLot>;
    readonly processingCells: FabCell.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentStage'
     */
    readonly currentStage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefectDensity'
     */
    readonly defectDensity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsProcessed'
     */
    readonly isProcessed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StageEnteredTs'
     */
    readonly stageEnteredTs: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WaferId'
     */
    readonly waferId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Wafer, Wafer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Wafer.Props = keyof Wafer.Props,
  > = $Osdk.Instance<Wafer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Wafer.Props = keyof Wafer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Wafer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Wafer';
  primaryKeyApiName: 'waferId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Wafer.ObjectSet;
    props: Wafer.Props;
    linksType: Wafer.Links;
    strictProps: Wafer.StrictProps;
    requiredProps: 'waferId';
    apiName: 'Wafer';
    description: 'An individual silicon wafer within a lot, tracked through processing stages.';
    displayName: 'Wafer';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      lot: $ObjectMetadata.Link<FabLot, false>;
      processingCells: $ObjectMetadata.Link<FabCell, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'waferId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentStage'
       */
      currentStage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefectDensity'
       */
      defectDensity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsProcessed'
       */
      isProcessed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StageEnteredTs'
       */
      stageEnteredTs: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WaferId'
       */
      waferId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.Wafer';
    status: 'ACTIVE';
    titleProperty: 'waferId';
    type: 'object';
    visibility: undefined;
  };
}

export const Wafer = {
  type: 'object',
  apiName: 'Wafer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'waferId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Wafer',
  },
} satisfies Wafer & { internalDoNotUseMetadata: { rid: string } } as Wafer;
