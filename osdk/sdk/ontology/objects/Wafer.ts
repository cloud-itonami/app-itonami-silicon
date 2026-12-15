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
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastProcessedAt'
    | 'lotId'
    | 'positionIndex'
    | 'processStage'
    | 'updatedAt'
    | 'validationDigest'
    | 'waferId'
    | 'yieldScore';

  export interface Links {
    readonly assignedCells: FabCell.ObjectSet;
    readonly parentLot: $SingleLinkAccessor<FabLot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'LastProcessedAt'
     */
    readonly lastProcessedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LotId'
     */
    readonly lotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PositionIndex'
     */
    readonly positionIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessStage'
     */
    readonly processStage: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YieldScore'
     */
    readonly yieldScore: $PropType['double'] | undefined;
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
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedCells: $ObjectMetadata.Link<FabCell, true>;
      parentLot: $ObjectMetadata.Link<FabLot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'waferId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'LastProcessedAt'
       */
      lastProcessedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LotId'
       */
      lotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PositionIndex'
       */
      positionIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessStage'
       */
      processStage: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YieldScore'
       */
      yieldScore: $PropertyDef<'double', 'nullable', 'single'>;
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
