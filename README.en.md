# PPT Rehearsal

[中文](README.md) · [Try it without installing](#try-it-on-the-slide-you-dread-presenting) · [Download the Codex skill](https://github.com/qianshan-stel-dev/ppt-rehearsal/releases/download/v0.1.0/ppt-rehearsal-v0.1.0.zip) · [MIT](LICENSE)

**Someone in the audience missed your last sentence. You just forgot your next one. Can a glance at the slide get you both back on track?**

[PPT Rehearsal](SKILL.md) gives your AI agent two roles. As a listener, it flags details someone might misread. As the speaker, it tries out a line that leads into your next slide.

## You have five seconds. How many more chairs do we need?

You're volunteering at a lecture on Saturday. At the planning meeting, someone asks if there are enough seats. You look up and see this slide.

> **Saturday lecture logistics**
>
> We received 120 registrations and set out 75 chairs. The lecture starts at 2 p.m. Volunteers should arrive 30 minutes early. As of Friday, 80 people have confirmed. Only confirmed guests will be admitted.

If you got 45, your math was fine. The first sentence practically invites you to subtract 75 from 120. Now the speaker has to jump in. "Look at the last line first. We're only seating the 80 people who confirmed."

Pair the two numbers that matter and put the answer in the title.

> ### We need 5 more chairs
>
> **80 people confirmed.** We have **75 seats**.

A glance at the title gives the speaker a cue to ask for help.

> "We're five chairs short. Who can bring them in before we open the doors?"

You raise your hand. "What time should I get there?"

The next slide, with the volunteer assignments, is the right place to answer that. The lecture starts at 2 p.m., so you're due at 1:30.

## Try it on the slide you dread presenting

Take screenshots of three consecutive slides, with the tricky one in the middle. Send them in order to an AI that can read images. If you only have the text, paste it with slide numbers.

**No installation needed.** Send this prompt with your slides.

```text
Leave my file unchanged. Imagine you missed a sentence and just looked up.
What might you misread on the middle slide? Show me the wording or chart detail
that gave you that impression.
Now try presenting that slide and moving on to the next one.
Pick the trickiest spot. Give me a new title and a line to introduce the next slide.
```

**Already installed the skill?** Try this in Codex. With screenshots, you'll get suggested wording. To edit the slides themselves, attach the PPTX and use an agent that can edit PowerPoint files.

```text
$ppt-rehearsal I'm presenting these three slides tomorrow.
Read them as an audience member, then rehearse the talk as if you were giving it.
Revise only the slide that's hardest to present. Keep it in my voice.
Try that part of the talk again to see if the transition works.
Reply in English.
```

## What does a full review cover?

While you were subtracting 75 from 120, you might have missed what time to show up. We plan for listeners who can give their full attention to one thing at a time. If they miss a sentence, where can you help them catch up?

| What to review | What to ask |
| --- | --- |
| [Argument](references/continuity.md) | If you lead with a claim, how does each section support it? If you build a case step by step, does each step follow from the last? |
| [Attention](references/attention.md) | What can people see by comparing these items side by side? If you took the arrow away, would they still know where to look? |
| [Delivery](references/live.md) | Where can you pause while people read the chart? If you go back a slide and then advance again, do your cues still match the screen? |
| [Revision](references/revision.md) | When you say "I'd never put it that way," which lines need another pass? Which ones already sound like you? |

## Install in Codex

1. [Download v0.1.0](https://github.com/qianshan-stel-dev/ppt-rehearsal/releases/download/v0.1.0/ppt-rehearsal-v0.1.0.zip) and unzip it.
2. Place the entire `ppt-rehearsal` folder under `~/.agents/skills/`. Check that `~/.agents/skills/ppt-rehearsal/SKILL.md` exists.
3. Type `$ppt-rehearsal` in Codex. If the skill doesn't appear, restart Codex. See the [Codex skills guide](https://developers.openai.com/codex/skills).

The reference guides and the [full standalone prompt](prompt.zh-CN.txt) are in Chinese. Ask your agent to review your slides in your preferred language.

If you already use AI to make slides, you can add this to your usual instructions.

> When you draft a deck or make major changes, use $ppt-rehearsal to plan the argument. Once the slides are ready, read them as an audience member and rehearse the talk as the speaker.

<details>
<summary>Can it edit a PPTX, check animations or time my talk?</summary>

With text alone, the agent can review your argument and transitions. Screenshots let it check the layout too. Editing PPTX files, controlling presenter windows, checking animations and timing a rehearsal depend on which tools the agent has. A simulation can't tell you how fast you actually speak or how much a live audience understands.

The [optional pointer](assets/pointer.mjs) uses browser APIs for HTML presentations. Other slide formats need no JavaScript setup.

</details>

---

If this saves you from saying "Look at the last line first," **star the repo** so you can find it before your next talk.

Still stuck? [Open an issue](https://github.com/qianshan-stel-dev/ppt-rehearsal/issues) with a description of the slide and the line that tripped you up. Please remove names, client details and confidential material first.
