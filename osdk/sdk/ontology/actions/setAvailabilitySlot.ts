import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace setAvailabilitySlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacity: {
      displayName: 'Capacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    closesAt: {
      displayName: 'ClosesAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isBookable: {
      displayName: 'IsBookable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    opensAt: {
      displayName: 'OpensAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates or updates an availability slot on a calendar with specified capacity and time window.
   */
  export interface Params {
    readonly capacity: ActionParam.PrimitiveType<'integer'>;

    readonly closesAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBookable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly opensAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates an availability slot on a calendar with specified capacity and time window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: setAvailabilitySlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<setAvailabilitySlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates an availability slot on a calendar with specified capacity and time window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacity
 * @param {ActionParam.PrimitiveType<"timestamp">} closesAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBookable]
 * @param {ActionParam.PrimitiveType<"timestamp">} opensAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface setAvailabilitySlot extends ActionDefinition<setAvailabilitySlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'setAvailabilitySlot';
    description: 'Creates or updates an availability slot on a calendar with specified capacity and time window.';
    displayName: 'Set Availability Slot';
    modifiedEntities: {
      AvailabilitySlot: {
        created: true;
        modified: false;
      };
    };
    parameters: setAvailabilitySlot.ParamsDefinition;
    rid: 'ri.action.set-availability-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'set-availability-slot';

    signatures: setAvailabilitySlot.Signatures;
  };
  apiName: 'setAvailabilitySlot';
  type: 'action';
  unsanitizedApiName: 'set-availability-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const setAvailabilitySlot: setAvailabilitySlot = {
  apiName: 'setAvailabilitySlot',
  type: 'action',
  unsanitizedApiName: 'set-availability-slot',
  osdkMetadata: $osdkMetadata,
};
