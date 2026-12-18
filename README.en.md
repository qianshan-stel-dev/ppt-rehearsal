# PPT Rehearsal

[中文](README.md) · [Try without installing](#try-it-on-the-slide-you-dread-presenting) · [Install in Codex](#install-in-codex) · [Download ZIP](https://github.com/qianshan-stel-dev/ppt-rehearsal/releases/download/v0.1.0/ppt-rehearsal-v0.1.0.zip) · [MIT](LICENSE)

**Each slide makes sense on its own. Why is it so hard to get from one to the next?**

[PPT Rehearsal](SKILL.md) is a skill for AI agents that helps you spot gaps in your argument. The agent starts in the middle of your deck with the speaker notes hidden. What would a listener have to guess? Then it rehearses the transition and suggests what to say before and after you click.

## You have five seconds. How many more chairs do we need?

You're at a volunteer meeting for Saturday's lecture. You tune back in just as slide 2 goes up.

> **Room setup**
>
> 120 people registered. We've set out 75 chairs. How many more do we need?

If you got 45, your math was fine. Slide 1 said that only confirmed guests could come in. Just 80 people confirmed.

**Both numbers on slide 2 are correct. The number you needed, 80, disappeared when the speaker clicked.**

With 75 chairs for 80 guests, we're 5 short. On the first pass, the agent suggested the title "We need 5 more chairs." That works if you're assigning jobs. But we wanted to give the volunteers five seconds to work it out. The title gave away the answer.

On the second pass, the agent suggested splitting slide 2 into two static slides. Both show 80 confirmed guests and 75 chairs in the same positions. The first asks the question. One click brings up the answer. That gives us four slides in all.

| What the audience sees | What the speaker says |
| --- | --- |
| Guest list with 80 confirmed names | "Let's make sure everyone on this list has a seat." |
| **80 confirmed guests**, **75 chairs** | "One seat per person. How many more chairs do we need?" *[Wait five seconds, then click.]* |
| **80 − 75 = 5** appears below the two counts | "We need those five chairs in place before the doors open. What time should we get here?" |
| Volunteer assignments and arrival time | "The lecture starts at two on Saturday. Let's get here half an hour early, at 1:30." |

The headcount carries over from the guest list to the seating slide. The question about timing gives people a reason to look at the volunteer schedule.

<details>
<summary>Copy the three slides and try both rounds yourself</summary>

This example is adapted from an AI rehearsal using three slides of text in Chinese. The speaker asked for a five-second pause.

```text
$ppt-rehearsal I'm briefing volunteers for Saturday's lecture.
Read these slides as a listener, then try giving the talk.
Find the moment most likely to cause confusion. Suggest replacement wording
and a spoken transition. Try again starting at slide 2. Reply in English.

Slide 1 | Guest list
80 people confirmed. Only confirmed guests can come in.
Slide 2 | Room setup
120 people registered. We've set out 75 chairs. How many more do we need?
Slide 3 | Volunteer assignments
The lecture starts at 2 p.m. Volunteers should arrive 30 minutes early.
```

After the agent replies, send this follow-up.

```text
Give the volunteers five seconds to work it out before showing the answer.
I only have a clicker and don't want to go back to slide 1.
Rehearse this part again and check the transitions on both sides.
```

If you haven't installed the skill, replace `$ppt-rehearsal` with the [standalone prompt](prompt.zh-CN.txt). The prompt and reference guides are in Chinese. You can ask the agent to reply in your preferred language.

</details>

## Try it on the slide you dread presenting

Take two screenshots, one of the slide you struggle with and one of the slide just before it. Send them in presentation order to an AI that can read images, along with this prompt. **No installation needed.** If you only have the text, paste it with slide numbers.

```text
Leave my file unchanged. Imagine you missed a sentence and looked up at the second slide.
What might you misunderstand? What should carry over from the first slide?
If the order is wrong or a claim lacks evidence, flag that first.
Now try the transition in my voice. Write the last line I'd say before the click
and the first line I'd say after it. Mark exactly where I should click.
```

Only have one screenshot? Ask "What might you misread on this slide? Which words or numbers gave you that impression?"

To edit the slides themselves, attach the PPTX and use a tool that can edit PowerPoint files.

## What does a full review cover?

While you're still counting chairs, the speaker might have moved on to arrival times. We assume listeners can focus on one thing at a time. If they miss a sentence, where can they pick up the thread?

The agent starts with the question your talk sets out to answer. If you lead with a conclusion, it checks how each section supports it. If you build a case step by step, it checks whether each new point follows from the last.

| What to review | What to ask |
| --- | --- |
| [Argument](references/continuity.md) | If you cut this section, would the conclusion still hold? Does the ending answer the opening question? |
| [Attention](references/attention.md) | What does a side-by-side comparison reveal? Without the arrow, would people still know where to look? |
| [Delivery](references/live.md) | Where can you pause while people read the chart? After you click, can they still see the comparison you just mentioned? |
| [Revisions](references/revision.md) | You changed a number. Which later claims, chart labels and speaker notes need to change too? |

A short prompt also caught the 45-chair mistake in our three-slide test. If you often revise a whole deck, the skill helps you trace each change through the rest of the talk.

We tried changing the number of confirmed guests from 80 to 82. The agent updated the guest list slide and both seating slides. The calculation became **82 − 75 = 7**. The speaker notes changed from "five chairs" to "seven chairs." The five-second pause and the volunteers' arrival time stayed the same.

## Install in Codex

If you have Git, run this once in PowerShell or your terminal.

```sh
git clone https://github.com/qianshan-stel-dev/ppt-rehearsal.git "$HOME/.agents/skills/ppt-rehearsal"
```

Or [download v0.1.0](https://github.com/qianshan-stel-dev/ppt-rehearsal/releases/download/v0.1.0/ppt-rehearsal-v0.1.0.zip), unzip it and move the entire `ppt-rehearsal` folder into the directory for your system. Create the directory if needed.

- On Windows, enter `%USERPROFILE%` in File Explorer's address bar and open `.agents\skills`.
- On macOS and Linux, use `~/.agents/skills/`.

Check that `~/.agents/skills/ppt-rehearsal/SKILL.md` exists. Type `$ppt-rehearsal` in Codex. If the skill doesn't appear, restart Codex. See the [Codex skills guide](https://developers.openai.com/codex/skills).

```text
$ppt-rehearsal I'm giving this talk tomorrow. Read it as a listener,
then rehearse it as the speaker. Find the two slides where I'm most likely
to lose people. Is a detail missing, or would a different order work better?
Revise only that passage in my voice. Start midway through it and try again.
Reply in English.
```

<details>
<summary>Can I use this with my slide generator, check animations or time my talk?</summary>

You can add this to your usual slide generation instructions.

> When you draft a deck or make major changes, use $ppt-rehearsal to plan the argument. Once the slides are ready, read them as an audience member and rehearse the talk as the speaker.

With text alone, the agent can review your argument and transitions. Screenshots let it check the layout too. Editing PPTX files, controlling presenter windows, checking animations and timing a rehearsal depend on which tools the agent has. A simulation can't tell you how fast you actually speak or how much a live audience understands.

The [optional pointer](assets/pointer.mjs) uses browser APIs for HTML presentations. Other slide formats need no JavaScript setup.

</details>

Still stuck? [Open an issue](https://github.com/qianshan-stel-dev/ppt-rehearsal/issues) with a description of the slide and the line that tripped you up. Please remove names, client details and confidential material first.

**Star the repo** if you'd like to find it again before your next talk.
