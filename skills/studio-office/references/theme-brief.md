# Theme brief template

Copy these fields into the proposal. Mark unknown facts as unverified and explain which decision depends on them.

| Field | Fill in |
|---|---|
| Purpose | Who looks at the scene, what should they learn at a glance, and which host controls must remain available? |
| Setting | Complete “This team works in a ___ because ___.” Name one real task that determines the layout. |
| Silhouette | Sketch roofline, voids, floor heights, focal landmark and the smallest recognizable crop. |
| Architecture | Draw entrances, work bays, shared areas, crossings, sightlines and blocked regions. |
| Signature behavior | Describe a cycle in verbs. Specify the trigger, moving parts, duration, interruption and rest pose. |
| View modes | Give the wide and narrow framing, keyboard order, text alternative, reduced motion and fallback view. |
| Data boundary | Identify the approved read-only source, field allowlist, freshness rule, safe labels and states with no available evidence. |
| Review | Record revision, visual approval, implementation scope, open questions and fallback scene. |

## Roster and routes

Record the room name, explicit members, any permitted coordinator and whether visits are enabled. If enabled, specify visitor eligibility and the departure condition. Use fictional identities for the entire example crew.

Use one row per distinct role or actor type. Give repeated occupants independent scene-local keys. Keep a stable seat when the roster reorders. Define overflow before adding extra characters.

| Public role | Human or decorative | Home | Work anchor | Visible action | Accessible label |
|---|---|---|---|---|---|
| Reviewer | Human | Bench | Inspection desk | Compares two sheets | Reviewer at work |

Draw numbered nodes and directed edges on the mockup. Include the return trip. Note which layer hides each crossing and where a waiting actor stands.

| From and to | Trigger | Path and travel mode | Capacity and queue | Interrupted or blocked |
|---|---|---|---|---|
| Bench to desk | Confirmed work | Walk via gate | One at gate, wait on floor marks | Release gate after crossing, return via aisle |

## Signal contract

For each cue record the authoritative source field, accepted values, validation evidence, display text, entry and exit behavior, and fallback. Agree on a freshness rule with the host. An old start time alone cannot prove that long work has ended.

| Validated input | Visible state | Exit or fallback |
|---|---|---|
| Current roster match and confirmed ongoing work | Active with approved label or “Task not specified” | Clear on end, cancellation or loss of reliable evidence |
| Explicit finish | Recent completion only if the host supports it | Expire on the host's schedule |
| Explicit cancellation | Stop work effects and clear task text | Return safely without a success cue |
| Current explicit idle | Resting at a home anchor | Reassign on confirmed activity |
| Missing, stale, malformed or ambiguous evidence | Status unavailable | Resume only after a valid current update |

Test mappings against known fixtures and compare them with the host's own status view. Reject obsolete events and duplicate transitions. Use a fresh snapshot to reconcile after disconnects. Treat decorative cycles as simulation. An animation cannot establish that a task started or a build succeeded.

Keep raw records, personal names, conversations, internal identifiers, host details and credentials out of mockups, browser payloads, labels, analytics and logs. Pass the renderer only approved role aliases, scene-local keys, display states and reviewed text. Apply the same filtering to tooltips and accessibility output.
