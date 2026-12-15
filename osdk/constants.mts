export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yotei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yotei-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yoteiyoyakuscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYotei" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yotei Reservation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the yotei reservation system covering calendars, events, bookings, availability, and seat management within the itonami fleet platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yotei-yoyaku-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "YoyakuCalendar": "entityId",
  "YoyakuEvent": "entityId",
  "YoyakuBooking": "entityId",
  "AvailabilitySlot": "entityId",
  "SeatAssignment": "entityId",
  "DelegationGrant": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-yoyaku-calendar": {
    "objectType": "YoyakuCalendar",
    "primaryKey": "entityId"
  },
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
