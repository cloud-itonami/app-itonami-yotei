<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yotei — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yotei-v1`
- **Display Name**: Yotei Reservation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yoteiYoyakuBookingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yoteiYoyakuBookingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `YoyakuCalendar` (PK: `entityId`) — A calendar definition stored in KV under the calendar:<did> key, governing which events and bookings may be created for a given DID identity.
- `YoyakuBooking` (PK: `entityId`) — A confirmed or proposed reservation linking a visitor to a specific time slot on a calendar, tracked through a state machine from propose through confirm to cancel.
- `AvailabilitySlot` (PK: `entityId`) — A time window on a calendar that is open for booking, computed from the busy schedule and configurable availability rules.
- `SeatAssignment` (PK: `entityId`) — A physical or logical seat allocation within a confirmed booking, managed by the seat.kotoba module.
- `DelegationGrant` (PK: `entityId`) — An authorization record granting a delegate the ability to act on behalf of the grantor for booking operations, managed by delegation.kotoba.
- `YoyakuEvent` (PK: `entityId`) — A scheduled event on a calendar that may have associated bookings, modeled after the calendar event/attendee/RSVP structure from the shared calendar library.
