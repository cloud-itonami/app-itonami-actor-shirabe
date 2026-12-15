import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionPostState {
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastTransitionAt: {
      displayName: 'LastTransitionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    postContent: {
      displayName: 'PostContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stateMachinePhase: {
      displayName: 'StateMachinePhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transitionCount: {
      displayName: 'TransitionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Advances the social post state machine through its lifecycle phases from draft through review to publication or archival.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTransitionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly postContent: ActionParam.PrimitiveType<'string'>;

    readonly stateMachinePhase: ActionParam.PrimitiveType<'string'>;

    readonly transitionCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the social post state machine through its lifecycle phases from draft through review to publication or archival.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionPostState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionPostState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the social post state machine through its lifecycle phases from draft through review to publication or archival.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTransitionAt]
 * @param {ActionParam.PrimitiveType<"string">} postContent
 * @param {ActionParam.PrimitiveType<"string">} stateMachinePhase
 * @param {ActionParam.PrimitiveType<"integer">} transitionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionPostState extends ActionDefinition<transitionPostState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionPostState';
    description: 'Advances the social post state machine through its lifecycle phases from draft through review to publication or archival.';
    displayName: 'Transition Post State';
    modifiedEntities: {
      SocialPostState: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionPostState.ParamsDefinition;
    rid: 'ri.action.transition-post-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-post-state';

    signatures: transitionPostState.Signatures;
  };
  apiName: 'transitionPostState';
  type: 'action';
  unsanitizedApiName: 'transition-post-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionPostState: transitionPostState = {
  apiName: 'transitionPostState',
  type: 'action',
  unsanitizedApiName: 'transition-post-state',
  osdkMetadata: $osdkMetadata,
};
