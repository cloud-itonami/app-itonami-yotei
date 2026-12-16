export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yotei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yotei-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yoteiyoyakubooking" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYotei" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yotei Reservation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the itonami yotei reservation system, modeling calendars, bookings, availability slots, seat assignments, and delegation grants across a fleet-dispatched Cloudflare Worker applicat" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "yoteiYoyakuBookingToRepositoryAnchor",
    "fromObject": "YoyakuCalendar",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "yoteiYoyakuBookingToCanonicalParent",
    "fromObject": "YoyakuCalendar",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/yotei-yoyaku-booking-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "YoyakuCalendar": "entityId",
  "YoyakuBooking": "entityId",
  "AvailabilitySlot": "entityId",
  "SeatAssignment": "entityId",
  "DelegationGrant": "entityId",
  "YoyakuEvent": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-yoyaku-booking": {
    "objectType": "YoyakuBooking",
    "primaryKey": "entityId"
  },
  "confirm-yoyaku-booking": {
    "objectType": "YoyakuBooking",
    "primaryKey": "entityId"
  },
  "cancel-yoyaku-booking": {
    "objectType": "YoyakuBooking",
    "primaryKey": "entityId"
  },
  "set-availability-slot": {
    "objectType": "AvailabilitySlot",
    "primaryKey": "entityId"
  },
  "grant-delegation": {
    "objectType": "DelegationGrant",
    "primaryKey": "entityId"
  },
  "create-yoyaku-calendar": {
    "objectType": "YoyakuCalendar",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
