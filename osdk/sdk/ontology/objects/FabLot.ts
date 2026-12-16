import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Wafer } from './Wafer.js';
import type { LotLedgerEntry } from './LotLedgerEntry.js';
import type { FabFlow } from './FabFlow.js';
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

export namespace FabLot {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'currentStage'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'flowId'
    | 'governanceStatus'
    | 'isTraceable'
    | 'lotId'
    | 'lotName'
    | 'ontologyVerificationState'
    | 'openedTs'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'waferCount';

  export interface Links {
    readonly flow: $SingleLinkAccessor<FabFlow>;
    readonly lot: $SingleLinkAccessor<LotLedgerEntry>;
    readonly wafers: Wafer.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlowId'
     */
    readonly flowId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsTraceable'
     */
    readonly isTraceable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LotName'
     */
    readonly lotName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpenedTs'
     */
    readonly openedTs: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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
     *   display name: 'WaferCount'
     */
    readonly waferCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FabLot, FabLot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabLot.Props = keyof FabLot.Props,
  > = $Osdk.Instance<FabLot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabLot.Props = keyof FabLot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FabLot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FabLot';
  primaryKeyApiName: 'lotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FabLot.ObjectSet;
    props: FabLot.Props;
    linksType: FabLot.Links;
    strictProps: FabLot.StrictProps;
    requiredProps: 'lotId';
    apiName: 'FabLot';
    description: 'A batch of wafers tracked through the fabrication pipeline with append-only ledger traceability.';
    displayName: 'Fab Lot';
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
      flow: $ObjectMetadata.Link<FabFlow, false>;
      lot: $ObjectMetadata.Link<LotLedgerEntry, false>;
      wafers: $ObjectMetadata.Link<Wafer, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lotId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlowId'
       */
      flowId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsTraceable'
       */
      isTraceable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotName'
       */
      lotName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpenedTs'
       */
      openedTs: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WaferCount'
       */
      waferCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.FabLot';
    status: 'ACTIVE';
    titleProperty: 'lotId';
    type: 'object';
    visibility: undefined;
  };
}

export const FabLot = {
  type: 'object',
  apiName: 'FabLot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FabLot',
  },
} satisfies FabLot & { internalDoNotUseMetadata: { rid: string } } as FabLot;
