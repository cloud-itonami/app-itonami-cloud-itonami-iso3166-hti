import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HaitiMarketEntryActor } from './HaitiMarketEntryActor.js';
import type { StatuteProvision } from './StatuteProvision.js';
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

export namespace ProcurementThresholdRegime {
  export type PropertyKeys =
    | 'articleReference'
    | 'categoryCode'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'regimeId'
    | 'thresholdAmount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceProvisions: StatuteProvision.ObjectSet;
    readonly subjectActors: $SingleLinkAccessor<HaitiMarketEntryActor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArticleReference'
     */
    readonly articleReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CategoryCode'
     */
    readonly categoryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'RegimeId'
     */
    readonly regimeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ThresholdAmount'
     */
    readonly thresholdAmount: $PropType['double'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcurementThresholdRegime, ProcurementThresholdRegime.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementThresholdRegime.Props = keyof ProcurementThresholdRegime.Props,
  > = $Osdk.Instance<ProcurementThresholdRegime, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementThresholdRegime.Props = keyof ProcurementThresholdRegime.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementThresholdRegime extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementThresholdRegime';
  primaryKeyApiName: 'regimeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementThresholdRegime.ObjectSet;
    props: ProcurementThresholdRegime.Props;
    linksType: ProcurementThresholdRegime.Links;
    strictProps: ProcurementThresholdRegime.StrictProps;
    requiredProps: 'regimeId';
    apiName: 'ProcurementThresholdRegime';
    description: 'A category-gated seuil-de-passation threshold defined under Art. 3/4/5/6 of Loi CL 06 2009-009 and the governing Arrêté.';
    displayName: 'Procurement Threshold Regime';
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
      sourceProvisions: $ObjectMetadata.Link<StatuteProvision, true>;
      subjectActors: $ObjectMetadata.Link<HaitiMarketEntryActor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'regimeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArticleReference'
       */
      articleReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CategoryCode'
       */
      categoryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RegimeId'
       */
      regimeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThresholdAmount'
       */
      thresholdAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
    };
    rid: 'ri.ProcurementThresholdRegime';
    status: 'ACTIVE';
    titleProperty: 'regimeId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementThresholdRegime = {
  type: 'object',
  apiName: 'ProcurementThresholdRegime',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'regimeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementThresholdRegime',
  },
} satisfies ProcurementThresholdRegime & { internalDoNotUseMetadata: { rid: string } } as ProcurementThresholdRegime;
