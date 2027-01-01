<h1 align="center">
  <img src="docs/wordmark.svg" width="430" alt="ShiftSprites by BopKit">
</h1>

<p align="center"><strong>Turn a team roster into a tiny animated workplace.</strong><br>
Design the room, give each character a job and let the crew bring it to life.</p>

![Eight robots coding, sketching and playtesting Rooftop Radish as a teammate carries popcorn through the studio](docs/studio.gif)

<p align="center">
  <strong><a href="https://github.com/bopkit/shiftsprites/archive/refs/heads/main.zip">Download the demo</a></strong>
  &nbsp; · &nbsp; <a href="skills/studio-office/SKILL.md">Get the creator skill</a>
  &nbsp; · &nbsp; <a href="docs/guide.md">Explore the API</a>
</p>

## Meet the crew

Follow one little radish from the code editor to the big screen. Glimmer sketches its leaves. Mizzle tunes the jump. Across the room, Taffy celebrates a good landing.

**Try it in a browser.** Unzip the download and open `index.html`. Everything runs locally with eight fictional characters. No build, account or server required.

**Call someone back.** Wait for Spritz to leave with popcorn, select **Spritz** and press **Start shift**. The helmet lights up immediately. Watch Spritz turn around and head back to work.

## Make it yours

| Start with | What you can change |
| --- | --- |
| [The cast](examples/game-studio/theme.js) | Give each robot a specialty, outfit, workstation and route. |
| [The illustration brief](examples/game-studio/prompt.md) | Draw a new backdrop. Leave room for moving hands, props and screens. |
| [The activity adapter](docs/guide.md#local-sample-api) | Supply a complete shift roster. Try a disconnect and see how the scene handles uncertainty. |

### Sketch a room with the creator skill

Install the entire [studio-office folder](skills/studio-office) in your assistant’s skills directory, including `references/`. Or open the [theme brief](skills/studio-office/references/theme-brief.md) and fill it in by hand.

Try this prompt with the skill enabled.

> $studio-office Design a stop-motion workshop for four fictional animators. Give one a tiny prop cart and show how it gets past a busy camera. Sketch the room at desktop and phone sizes. Explain how the crew responds when a shift starts mid-trip.

The [worked example](skills/studio-office/references/examples.md) shows how to turn a drawing into stations and routes. The [review checklist](skills/studio-office/references/acceptance.md) covers motion, keyboard access, reduced motion and privacy.

---

**ShiftSprites by BopKit** · [MIT for code, docs and skill](LICENSE) · [CC BY 4.0 for artwork and animation](ARTWORK.md)
