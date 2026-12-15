import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createYoyakuCalendar {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calendarDid: {
      displayName: 'CalendarDid';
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
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    timezone: {
      displayName: 'Timezone';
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
   * Creates a new reservation calendar with a DID-derived KV key and initial timezone configuration.
   */
  export interface Params {
    readonly calendarDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly timezone: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new reservation calendar with a DID-derived KV key and initial timezone configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createYoyakuCalendar.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createYoyakuCalendar.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new reservation calendar with a DID-derived KV key and initial timezone configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} calendarDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} timezone
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createYoyakuCalendar extends ActionDefinition<createYoyakuCalendar.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createYoyakuCalendar';
    description: 'Creates a new reservation calendar with a DID-derived KV key and initial timezone configuration.';
    displayName: 'Create Reservation Calendar';
    modifiedEntities: {
      YoyakuCalendar: {
        created: true;
        modified: false;
      };
    };
    parameters: createYoyakuCalendar.ParamsDefinition;
    rid: 'ri.action.create-yoyaku-calendar';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-yoyaku-calendar';

    signatures: createYoyakuCalendar.Signatures;
  };
  apiName: 'createYoyakuCalendar';
  type: 'action';
  unsanitizedApiName: 'create-yoyaku-calendar';
  osdkMetadata: typeof $osdkMetadata;
}

export const createYoyakuCalendar: createYoyakuCalendar = {
  apiName: 'createYoyakuCalendar',
  type: 'action',
  unsanitizedApiName: 'create-yoyaku-calendar',
  osdkMetadata: $osdkMetadata,
};
