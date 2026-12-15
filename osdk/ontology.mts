import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-yotei under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objYoyakuCalendar = defineObject({
  apiName: "YoyakuCalendar",
  displayName: "Reservation Calendar",
  pluralDisplayName: "Reservation Calendars",
  description: "A calendar owned by a DID that holds events and bookings for a specific venue or service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    calendarDid: str(),
    displayName: str(),
    timezone: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYoyakuEvent = defineObject({
  apiName: "YoyakuEvent",
  displayName: "Scheduled Event",
  pluralDisplayName: "Scheduled Events",
  description: "An event on a calendar that may have attendees and RSVP status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    description: str(),
    startAt: ts(),
    endAt: ts(),
    status: str(),
    icalUid: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYoyakuBooking = defineObject({
  apiName: "YoyakuBooking",
  displayName: "Reservation Record",
  pluralDisplayName: "Reservation Records",
  description: "A booking record linking a person to a time slot on a calendar, managed via the Durable Object log.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bookerDid: str(),
    slotStart: ts(),
    slotEnd: ts(),
    state: str(),
    logSequence: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAvailabilitySlot = defineObject({
  apiName: "AvailabilitySlot",
  displayName: "Availability Slot",
  pluralDisplayName: "Availability Slots",
  description: "A time window during which a calendar accepts new reservations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    opensAt: ts(),
    closesAt: ts(),
    capacity: int(),
    isBookable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeatAssignment = defineObject({
  apiName: "SeatAssignment",
  displayName: "Seat Assignment",
  pluralDisplayName: "Seat Assignments",
  description: "A physical or virtual seat assigned to a booking within a calendar's capacity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seatLabel: str(),
    rowNumber: int(),
    columnNumber: int(),
    isOccupied: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDelegationGrant = defineObject({
  apiName: "DelegationGrant",
  displayName: "Delegation Grant",
  pluralDisplayName: "Delegation Grants",
  description: "A permission grant allowing one DID to act on behalf of another for calendar operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantorDid: str(),
    granteeDid: str(),
    scope: str(),
    expiresAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCalendarHasEvent = defineLink({
  apiName: "calendarHasEvent",
  one: {
    object: objYoyakuCalendar,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYoyakuEvent,
    metadata: {
      apiName: "calendar",
      displayName: "calendar",
      pluralDisplayName: "calendar",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCalendarHasAvailability = defineLink({
  apiName: "calendarHasAvailability",
  one: {
    object: objYoyakuCalendar,
    metadata: {
      apiName: "availabilitySlots",
      displayName: "availabilitySlots",
      pluralDisplayName: "availabilitySlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvailabilitySlot,
    metadata: {
      apiName: "calendar",
      displayName: "calendar",
      pluralDisplayName: "calendar",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingForEvent = defineLink({
  apiName: "bookingForEvent",
  one: {
    object: objYoyakuBooking,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYoyakuEvent,
    metadata: {
      apiName: "event",
      displayName: "event",
      pluralDisplayName: "event",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingOccupiesSeat = defineLink({
  apiName: "bookingOccupiesSeat",
  one: {
    object: objYoyakuBooking,
    metadata: {
      apiName: "seatAssignments",
      displayName: "seatAssignments",
      pluralDisplayName: "seatAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeatAssignment,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCalendarDelegatesTo = defineLink({
  apiName: "calendarDelegatesTo",
  one: {
    object: objYoyakuCalendar,
    metadata: {
      apiName: "delegationGrants",
      displayName: "delegationGrants",
      pluralDisplayName: "delegationGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDelegationGrant,
    metadata: {
      apiName: "calendar",
      displayName: "calendar",
      pluralDisplayName: "calendar",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateYoyakuCalendar = defineCreateObjectAction({
  objectType: objYoyakuCalendar,
  apiName: "create-yoyaku-calendar",
  displayName: "Create Reservation Calendar",
  description: "Creates a new reservation calendar with a DID-derived KV key and initial timezone configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    calendarDid: reqStr(),
    displayName: reqStr(),
    timezone: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeYoyakuBooking = defineCreateObjectAction({
  objectType: objYoyakuBooking,
  apiName: "propose-yoyaku-booking",
  displayName: "Propose Reservation",
  description: "Submits a booking proposal for a time slot, entering the booking state machine in the proposed state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookerDid: reqStr(),
    slotStart: reqTs(),
    slotEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmYoyakuBooking = defineCreateObjectAction({
  objectType: objYoyakuBooking,
  apiName: "confirm-yoyaku-booking",
  displayName: "Confirm Reservation",
  description: "Transitions a proposed booking to confirmed state and writes to the yoyaku-log Durable Object.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookerDid: reqStr(),
    slotStart: reqTs(),
    slotEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCancelYoyakuBooking = defineCreateObjectAction({
  objectType: objYoyakuBooking,
  apiName: "cancel-yoyaku-booking",
  displayName: "Cancel Reservation",
  description: "Cancels an existing booking and releases the associated seat assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookerDid: reqStr(),
    slotStart: reqTs(),
    slotEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSetAvailabilitySlot = defineCreateObjectAction({
  objectType: objAvailabilitySlot,
  apiName: "set-availability-slot",
  displayName: "Set Availability Slot",
  description: "Creates or updates an availability slot on a calendar with specified capacity and time window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    opensAt: reqTs(),
    closesAt: reqTs(),
    capacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantDelegation = defineCreateObjectAction({
  objectType: objDelegationGrant,
  apiName: "grant-delegation",
  displayName: "Grant Delegation",
  description: "Issues a delegation grant allowing another DID to perform operations on a calendar.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantorDid: reqStr(),
    granteeDid: reqStr(),
    scope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
