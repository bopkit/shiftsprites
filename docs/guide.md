# ShiftSprites · Demo and API guide

Welcome to a sunny game studio. Eight fictional robots are making **Rooftop Radish**, a tiny game about a little red radish bouncing across the city. On the left you can follow the code and level layout. Glimmer draws the character in the middle while the sofa crew tests jumps on the big screen.

## Try it

Open [index.html](../index.html) in a current browser. Keep the folder together. The demo runs directly from local files without installing anything or connecting an account.

1. Watch the screens. Look for the same sprout in the gameplay preview, tile editor, sprite sheet and playtest.
2. When Spritz sets off with popcorn, choose **Spritz** and press **Start shift**. The lime light appears immediately and Spritz heads back to work.
3. Press **End shift** to clear the light. Choose **Disconnect** to see unavailable activity. **Reconnect** starts with everyone off shift.

Select a robot in the scene or focus a crew button and press Enter or Space. The roster stays usable when artwork cannot load. **Pause** freezes motion while status can still change. The demo follows the system reduced motion setting.

## Local sample API

Use the browser console on the open demo. This is a synchronous JavaScript interface backed by memory. It makes no network requests and cannot operate another system.

```js
const demo = window.ShiftSpritesDemo
demo.roster.map(person => person.nick)
demo.update({ checkedAt: Date.now(), running: ['Skiff', 'Glimmer'] })
demo.update({ checkedAt: Date.now(), running: [] })
demo.update(null)
```

Each snapshot replaces the entire running set. The returned display state has `available`, a frozen `running` array and, when available, `checkedAt`. The buttons call the same adapter. Reloading resets the example.

| Input | Result |
|---|---|
| `checkedAt` | Positive integer milliseconds since the Unix epoch. Activity expires after 120 seconds, including while paused. |
| `running` | Array of exact, case-sensitive fictional nicknames. Duplicates count once. An empty list means confirmed idle. |
| Older snapshot | Ignored if it predates the latest accepted snapshot. |
| Missing data, unknown names, future times or expired evidence | Activity unavailable. All work lights turn off. |
| Extra fields | Discarded. Only named characters can join the running set. |

Movement, drawings and game screens are illustrations. Only a validated snapshot can light a helmet or change the shift count. The sample does not infer outcomes.

## Adapt a room

- [activity.js](../activity.js) provides `ShiftSprites.createFeed(names, onChange)`. Feed it complete snapshots through `update`, call `refresh` when a view resumes and `destroy` when removing it.
- [demo.js](../demo.js) connects the sample controls, accessibility preferences and page lifecycle to the renderer. [style.css](../style.css) lays out the controls.
- [theme.js](../examples/game-studio/theme.js) defines the cast, desk locations, routes and canvas drawing. [room.webp](../examples/game-studio/room.webp) is the empty background. Serve both files together. Construct the theme with `GameStudio.create({canvas, onSelect, onError})`. Pass validated display state to `update`. The instance also exposes `select`, `resize`, `setOptions({visible, paused, reduced})` and `destroy`.
- The optional [studio-office skill](../skills/studio-office/SKILL.md) includes a [theme brief](../skills/studio-office/references/theme-brief.md), [worked example](../skills/studio-office/references/examples.md) and [acceptance checks](../skills/studio-office/references/acceptance.md). The [art prompt](../examples/game-studio/prompt.md) describes the background illustration.

## Check a change

With Node.js 20 or newer, run `node --test tests/activity.test.cjs` from the repository root. The tests use only Node's standard library. For a browser smoke test, repeat the three steps above at desktop and narrow phone widths. Check that hidden tabs stop animation and reopening the tab does not skip the walk across the studio.

## Artwork and code

See [artwork credit](../ARTWORK.md) and the [MIT License](../LICENSE).
