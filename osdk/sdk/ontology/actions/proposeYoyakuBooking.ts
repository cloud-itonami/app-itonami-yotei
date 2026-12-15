import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeYoyakuBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookerDid: {
      displayName: 'BookerDid';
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
    logSequence: {
      displayName: 'LogSequence';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    slotEnd: {
      displayName: 'SlotEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    slotStart: {
      displayName: 'SlotStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: true;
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
   * Submits a booking proposal for a time slot, entering the booking state machine in the proposed state.
   */
  export interface Params {
    readonly bookerDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logSequence?: ActionParam.PrimitiveType<'integer'> | null;

    readonly slotEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly slotStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly state?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a booking proposal for a time slot, entering the booking state machine in the proposed state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeYoyakuBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeYoyakuBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a booking proposal for a time slot, entering the booking state machine in the proposed state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookerDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [logSequence]
 * @param {ActionParam.PrimitiveType<"timestamp">} slotEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} slotStart
 * @param {ActionParam.PrimitiveType<"string">} [state]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeYoyakuBooking extends ActionDefinition<proposeYoyakuBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeYoyakuBooking';
    description: 'Submits a booking proposal for a time slot, entering the booking state machine in the proposed state.';
    displayName: 'Propose Reservation';
    modifiedEntities: {
      YoyakuBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeYoyakuBooking.ParamsDefinition;
    rid: 'ri.action.propose-yoyaku-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-yoyaku-booking';

    signatures: proposeYoyakuBooking.Signatures;
  };
  apiName: 'proposeYoyakuBooking';
  type: 'action';
  unsanitizedApiName: 'propose-yoyaku-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeYoyakuBooking: proposeYoyakuBooking = {
  apiName: 'proposeYoyakuBooking',
  type: 'action',
  unsanitizedApiName: 'propose-yoyaku-booking',
  osdkMetadata: $osdkMetadata,
};
