import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objYoyakuCalendar = defineObject({
  apiName: "YoyakuCalendar",
  displayName: "Reservation Calendar",
  pluralDisplayName: "Reservation Calendars",
  description: "A calendar definition stored in KV under the calendar:<did> key, governing which events and bookings may be created for a given DID identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    calendarDid: str(),
    displayName: str(),
    timezone: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYoyakuBooking = defineObject({
  apiName: "YoyakuBooking",
  displayName: "Reservation Booking",
  pluralDisplayName: "Reservation Bookings",
  description: "A confirmed or proposed reservation linking a visitor to a specific time slot on a calendar, tracked through a state machine from propose through confirm to cancel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bookingDid: str(),
    status: str(),
    proposedAt: ts(),
    confirmedAt: ts(),
    cancelledAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAvailabilitySlot = defineObject({
  apiName: "AvailabilitySlot",
  displayName: "Availability Slot",
  pluralDisplayName: "Availability Slots",
  description: "A time window on a calendar that is open for booking, computed from the busy schedule and configurable availability rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slotStart: ts(),
    slotEnd: ts(),
    capacity: int(),
    isBooked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeatAssignment = defineObject({
  apiName: "SeatAssignment",
  displayName: "Seat Assignment",
  pluralDisplayName: "Seat Assignments",
  description: "A physical or logical seat allocation within a confirmed booking, managed by the seat.kotoba module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seatLabel: str(),
    assignedAt: ts(),
    isOccupied: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDelegationGrant = defineObject({
  apiName: "DelegationGrant",
  displayName: "Delegation Grant",
  pluralDisplayName: "Delegation Grants",
  description: "An authorization record granting a delegate the ability to act on behalf of the grantor for booking operations, managed by delegation.kotoba.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantorDid: str(),
    delegateDid: str(),
    grantedAt: ts(),
    expiresAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYoyakuEvent = defineObject({
  apiName: "YoyakuEvent",
  displayName: "Reservation Event",
  pluralDisplayName: "Reservation Events",
  description: "A scheduled event on a calendar that may have associated bookings, modeled after the calendar event/attendee/RSVP structure from the shared calendar library.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTitle: str(),
    eventStart: ts(),
    eventEnd: ts(),
    attendeeCount: int(),
    isRecurring: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCalendarHasSlot = defineLink({
  apiName: "calendarHasSlot",
  one: {
    object: objYoyakuCalendar,
    metadata: {
      apiName: "slots",
      displayName: "slots",
      pluralDisplayName: "slots",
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

export const linkSlotHasBooking = defineLink({
  apiName: "slotHasBooking",
  one: {
    object: objAvailabilitySlot,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYoyakuBooking,
    metadata: {
      apiName: "slot",
      displayName: "slot",
      pluralDisplayName: "slot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingHasSeat = defineLink({
  apiName: "bookingHasSeat",
  one: {
    object: objYoyakuBooking,
    metadata: {
      apiName: "seats",
      displayName: "seats",
      pluralDisplayName: "seats",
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

export const linkGrantorDelegatesTo = defineLink({
  apiName: "grantorDelegatesTo",
  one: {
    object: objYoyakuBooking,
    metadata: {
      apiName: "delegations",
      displayName: "delegations",
      pluralDisplayName: "delegations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDelegationGrant,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yoteiYoyakuBookingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yoteiYoyakuBookingGovernedRecords",
      displayName: "yoteiYoyakuBookingGovernedRecords",
      pluralDisplayName: "yoteiYoyakuBookingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYoyakuCalendar,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yoteiYoyakuBookingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yoteiYoyakuBookingDomainItems",
      displayName: "yoteiYoyakuBookingDomainItems",
      pluralDisplayName: "yoteiYoyakuBookingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYoyakuCalendar,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProposeYoyakuBooking = defineCreateObjectAction({
  objectType: objYoyakuBooking,
  apiName: "propose-yoyaku-booking",
  displayName: "Propose Reservation",
  description: "Creates a new booking in proposed state for a given availability slot, validating capacity and time constraints before admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingDid: reqStr(),
    status: reqStr(),
    proposedAt: reqTs(),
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
  description: "Transitions a proposed booking to confirmed state, assigning a seat and updating the slot's booked count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingDid: reqStr(),
    status: reqStr(),
    proposedAt: reqTs(),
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
  description: "Cancels an active booking, releasing the seat assignment and restoring slot capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingDid: reqStr(),
    status: reqStr(),
    proposedAt: reqTs(),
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
  description: "Creates or updates an availability slot on a calendar, defining the time window and maximum capacity for new bookings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    slotStart: reqTs(),
    slotEnd: reqTs(),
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
  description: "Issues a time-bounded delegation allowing a delegate to manage bookings on behalf of the grantor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantorDid: reqStr(),
    delegateDid: reqStr(),
    grantedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateYoyakuCalendar = defineCreateObjectAction({
  objectType: objYoyakuCalendar,
  apiName: "create-yoyaku-calendar",
  displayName: "Create Reservation Calendar",
  description: "Provisions a new calendar definition in KV under the calendar:<did> key with timezone and activation settings.",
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
