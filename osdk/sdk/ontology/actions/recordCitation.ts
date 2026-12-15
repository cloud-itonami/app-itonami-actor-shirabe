import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCitation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationAnchor: {
      displayName: 'CitationAnchor';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    citedPassage: {
      displayName: 'CitedPassage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Links a specific passage from a retrieved source to a citation record with positional anchor and confidence scoring.
   */
  export interface Params {
    readonly citationAnchor: ActionParam.PrimitiveType<'string'>;

    readonly citedPassage: ActionParam.PrimitiveType<'string'>;

    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a specific passage from a retrieved source to a citation record with positional anchor and confidence scoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCitation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCitation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a specific passage from a retrieved source to a citation record with positional anchor and confidence scoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} citationAnchor
 * @param {ActionParam.PrimitiveType<"string">} citedPassage
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface recordCitation extends ActionDefinition<recordCitation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCitation';
    description: 'Links a specific passage from a retrieved source to a citation record with positional anchor and confidence scoring.';
    displayName: 'Record Citation';
    modifiedEntities: {
      CitationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCitation.ParamsDefinition;
    rid: 'ri.action.record-citation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-citation';

    signatures: recordCitation.Signatures;
  };
  apiName: 'recordCitation';
  type: 'action';
  unsanitizedApiName: 'record-citation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCitation: recordCitation = {
  apiName: 'recordCitation',
  type: 'action',
  unsanitizedApiName: 'record-citation',
  osdkMetadata: $osdkMetadata,
};
