import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace retrievePublicSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentHash: {
      displayName: 'ContentHash';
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
    isAccessible: {
      displayName: 'IsAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    relevanceScore: {
      displayName: 'RelevanceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
  };

  /**
   * Fetches a public-web source document, computes its content hash, and records retrieval metadata including relevance scoring.
   */
  export interface Params {
    readonly contentHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly relevanceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly retrievedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Fetches a public-web source document, computes its content hash, and records retrieval metadata including relevance scoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: retrievePublicSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<retrievePublicSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Fetches a public-web source document, computes its content hash, and records retrieval metadata including relevance scoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAccessible]
 * @param {ActionParam.PrimitiveType<"double">} [relevanceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievedAt
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface retrievePublicSource extends ActionDefinition<retrievePublicSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retrievePublicSource';
    description: 'Fetches a public-web source document, computes its content hash, and records retrieval metadata including relevance scoring.';
    displayName: 'Retrieve Public Source';
    modifiedEntities: {
      RetrievedSource: {
        created: true;
        modified: false;
      };
    };
    parameters: retrievePublicSource.ParamsDefinition;
    rid: 'ri.action.retrieve-public-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'retrieve-public-source';

    signatures: retrievePublicSource.Signatures;
  };
  apiName: 'retrievePublicSource';
  type: 'action';
  unsanitizedApiName: 'retrieve-public-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const retrievePublicSource: retrievePublicSource = {
  apiName: 'retrievePublicSource',
  type: 'action',
  unsanitizedApiName: 'retrieve-public-source',
  osdkMetadata: $osdkMetadata,
};
