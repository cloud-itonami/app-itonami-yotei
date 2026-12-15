import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { YoyakuEvent } from './YoyakuEvent.js';
import type { SeatAssignment } from './SeatAssignment.js';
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

export namespace YoyakuBooking {
  export type PropertyKeys =
    | 'bookerDid'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'logSequence'
    | 'slotEnd'
    | 'slotStart'
    | 'state'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly bookings: YoyakuEvent.ObjectSet;
    readonly seatAssignments: SeatAssignment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BookerDid'
     */
    readonly bookerDid: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'LogSequence'
     */
    readonly logSequence: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlotEnd'
     */
    readonly slotEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlotStart'
     */
    readonly slotStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'State'
     */
    readonly state: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<YoyakuBooking, YoyakuBooking.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YoyakuBooking.Props = keyof YoyakuBooking.Props,
  > = $Osdk.Instance<YoyakuBooking, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YoyakuBooking.Props = keyof YoyakuBooking.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface YoyakuBooking extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'YoyakuBooking';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: YoyakuBooking.ObjectSet;
    props: YoyakuBooking.Props;
    linksType: YoyakuBooking.Links;
    strictProps: YoyakuBooking.StrictProps;
    requiredProps: 'entityId';
    apiName: 'YoyakuBooking';
    description: 'A booking record linking a person to a time slot on a calendar, managed via the Durable Object log.';
    displayName: 'Reservation Record';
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
      bookings: $ObjectMetadata.Link<YoyakuEvent, true>;
      seatAssignments: $ObjectMetadata.Link<SeatAssignment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BookerDid'
       */
      bookerDid: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'LogSequence'
       */
      logSequence: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlotEnd'
       */
      slotEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlotStart'
       */
      slotStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'State'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.YoyakuBooking';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const YoyakuBooking = {
  type: 'object',
  apiName: 'YoyakuBooking',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.YoyakuBooking',
  },
} satisfies YoyakuBooking & { internalDoNotUseMetadata: { rid: string } } as YoyakuBooking;
