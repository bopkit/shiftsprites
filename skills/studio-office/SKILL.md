---
name: studio-office
description: Design, review or integrate a themed animated ShiftSprites office that represents a team and its work inside an existing dashboard. Use for theme briefs, mockups, character routes, activity mapping and office scene QA.
---

# ShiftSprites by BopKit · Studio Office

Use `$studio-office` to design a room, review motion or integrate a ShiftSprites theme. The optional standalone game studio example has an invented cast. This guide also works independently of the example. Keep each assignment within the host’s approved scope.

## Room membership

Separate the characters shown in a room from the team maintaining the animation. For instance, a fictional game studio might have a sprite artist and a level designer. Neither an illustrator nor an administrator should appear simply because they maintain the room.

Build each named room from its explicit membership list. Resolve membership before applying activity. A matching role, project name or active task cannot admit someone. The only standing exception is a coordinator explicitly designated for that room. Show that coordinator once even if already listed.

Keep automatic visits off unless the room explicitly enables them. When enabled, show only eligible visitors, distinguish them from members and remove them on departure or when visits are disabled. Exclude visitors and scenery from staff totals. With no membership evidence, show an empty roster unless the explicit coordinator exception applies.

Use an entirely invented crew and generated activity for examples, screenshots and public fixtures. Never adapt a private roster by renaming its members.

## Scope

Match the requested deliverable. For a concept, deliver the brief. For a visual review, return the mockup and decisions. Start implementation only when the visual direction is approved and implementation is authorized. Preserve existing permissions, navigation and accessibility.

## Establish the concept

Inspect the host view, current roster, available status contract and viewport constraints. Fill the [theme brief](references/theme-brief.md) using public role labels and synthetic examples. Record unknowns explicitly. Use the [worked examples](references/examples.md) when the theme needs a stronger identity.

Draw the building as a black shape. Give it a recognizable outline, a signature mechanism and a route shaped by the team's work. Describe what an occupant does between arrival and departure. If another theme could reuse the drawing and movement unchanged after a recolor, revise the structure and choreography.

## Review before integration

Produce a wide key frame, a compact view and an annotated route overlay. Show idle, active and unavailable states using the same framing. Identify moving parts, occlusion boundaries, accessible controls and purely decorative effects. Mark sample activity as simulated.

Present the views and explain the tradeoffs. Record the approved revision, scope and unresolved decisions. If approval is pending, stop at the proposal. Reconfirm material changes to the approved composition or meaning of a signal.

## Integrate in layers

1. Save the existing scene selection and a reversible baseline. Fit a static blockout to the host. Share one coordinate transform across rendering, routes, hit areas and overlays.
2. Separate distant scenery, building interiors, walkable surfaces, moving machinery, characters, foreground masks and readable UI. Anchor moving parts at physical pivots. Draw occupants behind rails and in front of the floor. Keep names and status accessible outside the artwork.
3. Prove one complete trip using fixtures. Reserve constrained spaces, move occupants with platforms and release reservations on arrival, cancellation or reset. Then populate the approved roster. Keep decorative actors separate from workers.
4. Connect the host's read-only, validated display state through a small adapter. Keep authoritative status independent from travel time. A character can finish a safe dismount after its task ends. Clear the active label immediately.
5. Pause hidden scenes, honor reduced motion and clean up observers, animation loops and listeners on exit. Fall back to a readable roster if assets or signals fail.

## Verify and hand off

Run the [acceptance tests](references/acceptance.md) applicable to the requested scope. Return the revision, evidence, remaining risks and rollback method. Distinguish design review, simulated checks and observed integration results. A visual approval does not grant release permission.
