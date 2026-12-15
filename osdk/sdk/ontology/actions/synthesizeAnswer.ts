import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace synthesizeAnswer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationCount: {
      displayName: 'CitationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inferenceModel: {
      displayName: 'InferenceModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinal: {
      displayName: 'IsFinal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    synthesizedText: {
      displayName: 'SynthesizedText';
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
   * Generates a synthesized answer artifact from multiple citations and retrieved sources using the Murakumo inference engine.
   */
  export interface Params {
    readonly citationCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inferenceModel: ActionParam.PrimitiveType<'string'>;

    readonly isFinal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly synthesizedText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a synthesized answer artifact from multiple citations and retrieved sources using the Murakumo inference engine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: synthesizeAnswer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<synthesizeAnswer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a synthesized answer artifact from multiple citations and retrieved sources using the Murakumo inference engine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} citationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inferenceModel
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinal]
 * @param {ActionParam.PrimitiveType<"string">} synthesizedText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface synthesizeAnswer extends ActionDefinition<synthesizeAnswer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'synthesizeAnswer';
    description: 'Generates a synthesized answer artifact from multiple citations and retrieved sources using the Murakumo inference engine.';
    displayName: 'Synthesize Answer';
    modifiedEntities: {
      SynthesisArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: synthesizeAnswer.ParamsDefinition;
    rid: 'ri.action.synthesize-answer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'synthesize-answer';

    signatures: synthesizeAnswer.Signatures;
  };
  apiName: 'synthesizeAnswer';
  type: 'action';
  unsanitizedApiName: 'synthesize-answer';
  osdkMetadata: typeof $osdkMetadata;
}

export const synthesizeAnswer: synthesizeAnswer = {
  apiName: 'synthesizeAnswer',
  type: 'action',
  unsanitizedApiName: 'synthesize-answer',
  osdkMetadata: $osdkMetadata,
};
