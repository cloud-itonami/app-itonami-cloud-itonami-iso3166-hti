import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateProcurementThreshold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    articleReference: {
      displayName: 'ArticleReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    categoryCode: {
      displayName: 'CategoryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regimeId: {
      displayName: 'RegimeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdAmount: {
      displayName: 'ThresholdAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
  };

  /**
   * Check whether a proposed procurement falls above or below the category-gated seuil-de-passation threshold.
   */
  export interface Params {
    readonly articleReference: ActionParam.PrimitiveType<'string'>;

    readonly categoryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly regimeId: ActionParam.PrimitiveType<'string'>;

    readonly thresholdAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Check whether a proposed procurement falls above or below the category-gated seuil-de-passation threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateProcurementThreshold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateProcurementThreshold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Check whether a proposed procurement falls above or below the category-gated seuil-de-passation threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} articleReference
 * @param {ActionParam.PrimitiveType<"string">} categoryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} regimeId
 * @param {ActionParam.PrimitiveType<"double">} thresholdAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateProcurementThreshold extends ActionDefinition<evaluateProcurementThreshold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateProcurementThreshold';
    description: 'Check whether a proposed procurement falls above or below the category-gated seuil-de-passation threshold.';
    displayName: 'Evaluate Procurement Threshold';
    modifiedEntities: {
      ProcurementThresholdRegime: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateProcurementThreshold.ParamsDefinition;
    rid: 'ri.action.evaluate-procurement-threshold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-procurement-threshold';

    signatures: evaluateProcurementThreshold.Signatures;
  };
  apiName: 'evaluateProcurementThreshold';
  type: 'action';
  unsanitizedApiName: 'evaluate-procurement-threshold';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateProcurementThreshold: evaluateProcurementThreshold = {
  apiName: 'evaluateProcurementThreshold',
  type: 'action',
  unsanitizedApiName: 'evaluate-procurement-threshold',
  osdkMetadata: $osdkMetadata,
};
