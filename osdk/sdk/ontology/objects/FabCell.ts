import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Wafer } from './Wafer.js';
import type { FabFlow } from './FabFlow.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace FabCell {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'capacityUtilization'
    | 'cellId'
    | 'cellType'
    | 'createdAt'
    | 'currentState'
    | 'egressPermitted'
    | 'executionMode'
    | 'flowId'
    | 'governanceStatus'
    | 'isActive'
    | 'lastTransitionTs'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'waferId';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly flow: $SingleLinkAccessor<FabFlow>;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly wafer: $SingleLinkAccessor<Wafer>;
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
     *   display name: 'CapacityUtilization'
     */
    readonly capacityUtilization: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CellType'
     */
    readonly cellType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentState'
     */
    readonly currentState: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastTransitionTs'
     */
    readonly lastTransitionTs: $PropType['timestamp'] | undefined;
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
    readonly waferId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FabCell, FabCell.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabCell.Props = keyof FabCell.Props,
  > = $Osdk.Instance<FabCell, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabCell.Props = keyof FabCell.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FabCell extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FabCell';
  primaryKeyApiName: 'cellId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FabCell.ObjectSet;
    props: FabCell.Props;
    linksType: FabCell.Links;
    strictProps: FabCell.StrictProps;
    requiredProps: 'cellId';
    apiName: 'FabCell';
    description: 'A physical or logical fabrication cell (lithography, wafer processing, chip test, packaging) with a state machine governing transitions.';
    displayName: 'Fab Cell';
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
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      flow: $ObjectMetadata.Link<FabFlow, false>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      wafer: $ObjectMetadata.Link<Wafer, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cellId';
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
       *   display name: 'CapacityUtilization'
       */
      capacityUtilization: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellType'
       */
      cellType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentState'
       */
      currentState: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastTransitionTs'
       */
      lastTransitionTs: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      waferId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FabCell';
    status: 'ACTIVE';
    titleProperty: 'cellId';
    type: 'object';
    visibility: undefined;
  };
}

export const FabCell = {
  type: 'object',
  apiName: 'FabCell',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cellId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FabCell',
  },
} satisfies FabCell & { internalDoNotUseMetadata: { rid: string } } as FabCell;
