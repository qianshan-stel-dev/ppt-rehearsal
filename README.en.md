# PPT Rehearsal

[中文](README.md) · [Try it without installing](#try-it-on-the-slide-you-dread-presenting) · [Download the Codex skill](https://github.com/qianshan-stel-dev/ppt-rehearsal/releases/download/v0.1.0/ppt-rehearsal-v0.1.0.zip) · [MIT](LICENSE)

**Someone missed your last sentence. You forgot your next one. Can the slide help you both?**

Give an AI agent the slide you dread presenting. [PPT Rehearsal](SKILL.md) asks it to sit in the audience first and flag a likely misunderstanding. Then it steps onstage and tries to talk its way to the next slide.

## You have five seconds. How many more chairs do we need?

You look up halfway through a talk and see this slide.

> **Saturday lecture logistics**
>
> We received 120 registrations and set out 75 chairs. The lecture starts at 2 p.m. Volunteers should arrive 30 minutes early. As of Friday, 80 people have confirmed. Only confirmed guests will be admitted.

If you started with 120 minus 75, you know why the speaker keeps saying, “Look at the last line first.”

**Put the decision on the slide.**

> ### We need 5 more chairs
>
> **80 confirmed guests** and **75 seats**.

**Give the speaker a way into the next slide.**

> “That leaves us five chairs short. Who can bring them in before we open the doors?”

The audience now knows which headcount matters. The speaker can move straight to volunteer assignments, where the start time and arrival instructions belong.

## Try it on the slide you dread presenting

Share three screenshots with an AI that can read images. Put the tricky slide in the middle. If you only have the text, paste it with slide numbers.

**No installation required.** Copy this prompt into your chat.

```text
Leave the file unchanged. Imagine you just looked up after missing a sentence.
Looking only at the middle slide, what might you misunderstand?
Point to the wording or chart that led you there.
Now take the stage and talk through the transition to the next slide.
Pick the hardest moment. Give me a replacement title and one line I can say out loud.
```

**Already using the skill?** Try this in Codex.

```text
$ppt-rehearsal I'm presenting these three slides tomorrow.
Review them as an audience member, then rehearse them as the speaker.
Revise only the hardest slide to present. Keep my voice and test the transition again.
Reply in English.
```

## What does a full review cover?

Assume your audience can focus on one thing at a time and may have missed the previous sentence. Work through the talk with that constraint.

| Check | Question to answer |
| --- | --- |
| [Argument](references/continuity.md) | Does each section support the central claim or build on the previous conclusion? |
| [Attention](references/attention.md) | What does placing these items side by side reveal? Can someone find the target without an arrow? |
| [Delivery](references/live.md) | Where can the speaker pause while people read the chart? Do the cues still match after stepping back and advancing again? |
| [Revision](references/revision.md) | When you say “I’d never say it like that,” what needs to change, and what should stay? |

## Install in Codex

1. [Download v0.1.0](https://github.com/qianshan-stel-dev/ppt-rehearsal/releases/download/v0.1.0/ppt-rehearsal-v0.1.0.zip) and unzip it.
2. Place the entire `ppt-rehearsal` folder under `~/.agents/skills/`. Check that `~/.agents/skills/ppt-rehearsal/SKILL.md` exists.
3. Type `$ppt-rehearsal` in Codex. If the skill doesn't appear, restart Codex. See the [Codex skills guide](https://developers.openai.com/codex/skills).

The reference guides and the [full standalone prompt](prompt.zh-CN.txt) are in Chinese. Ask your agent to review your slides in your preferred language.

To use the skill alongside a slide generator, add this instruction to your presentation preferences.

> When drafting or substantially revising slides, use $ppt-rehearsal to plan the argument. Review the finished deck from the audience and speaker perspectives.

<details>
<summary>Can it edit a PPTX, check animations or time my talk?</summary>

Text supports a review of the argument and spoken transitions. Screenshots let the agent inspect the layout. Editing PPTX files, controlling presenter windows, checking animation and measuring elapsed time require tools in the host environment. An AI simulation cannot measure a live audience's comprehension or your actual speaking pace.

The [optional pointer](assets/pointer.mjs) uses browser APIs for HTML presentations. Other slide formats need no JavaScript setup.

</details>

---

If it saved you one “Let me explain this slide,” **⭐ star the repo** so you can find it before your next talk.

Still stuck? [Open an issue](https://github.com/qianshan-stel-dev/ppt-rehearsal/issues) with a description of the slide and the line that tripped you up. Please remove names, client details and confidential material first.
