# PPT Rehearsal

[中文](README.md) · [Try without installing](#try-it-on-the-slide-you-dread-presenting) · [Install in Codex](#install-in-codex) · [Download ZIP](https://github.com/qianshan-stel-dev/ppt-rehearsal/releases/download/v0.1.0/ppt-rehearsal-v0.1.0.zip) · [MIT](LICENSE)

**Someone in the audience missed your last sentence. You forgot your next one. Can a glance at the slide get you both back on track?**

[PPT Rehearsal](SKILL.md) is a skill for AI agents. Give it one slide and it flags what a listener might misread. Include the slides on either side and it can rehearse the transition, right down to the line you say before you click.

## You have five seconds. How many more chairs do we need?

You're at a volunteer meeting for Saturday's lecture. You tune back in just as slide 2 goes up.

> **Room setup**
>
> 120 people registered. We've set out 75 chairs. How many more do we need?

If you got 45, your math was fine. A detail got left behind on slide 1. **Only confirmed guests can come in, and 80 people confirmed.**

If all 75 chairs are for guests and each guest needs a seat, we're 5 short. In a text rehearsal, the agent suggested the title "We need 5 more chairs." Then we changed the brief.

> "I'd like to give everyone five seconds to work it out before I show the answer. All I have is a clicker."

That new title would give the answer away. On the second pass, the agent suggested splitting slide 2 into two static slides. Keep the numbers in place and reveal the answer with one click.

| Pause for 5 seconds | Click once |
| --- | --- |
| 80 confirmed guests, one seat each | 80 confirmed guests, one seat each |
| 75 chairs already in place | 75 chairs already in place |
| **How many more do we need?** | **80 − 75 = 5 more chairs** |

The speaker gets a cue for the next slide, too.

> "Five more chairs. Now, what time do we need to be there?"
>
> *[Click to show volunteer assignments]* "The lecture starts at two on Saturday. We're due half an hour early, so let's meet at 1:30."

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

**One screenshot is enough.** Send it with this prompt to any AI that can read images. No installation required. If you only have the text, paste it with the slide number.

```text
Leave my file unchanged. You missed the last sentence and just looked up.
What might you misread on this slide? Point to the words or chart detail
that gave you that impression. If you're missing information, say what's missing.
Now try presenting it. Pick the hardest moment and give me a new title
and one line I could say out loud.
```

To rehearse a transition, include the slides on either side and add "Start on the middle slide. Tell me exactly what to say before I click through to the next one."

Screenshots work for feedback. To edit the slides themselves, attach the PPTX and use a tool that can edit PowerPoint files.

## What does a full review cover?

Given the same three slides, the agent spotted the 45-chair mistake with the short prompt too. For a quick second opinion, start there. If you often revise a whole deck, the skill lets you repeat the same checks across slides and speaker notes.

We tried one more change. Two more guests confirmed, bringing the total to 82.

The agent revised the text on the guest list slide and both seating slides. The calculation became **82 − 75 = 7**. The speaker notes changed from "five chairs" to "seven chairs." **The five-second pause stayed.** So did the volunteers' arrival time.

Assume your listeners can focus on one thing at a time. If they tune out for a moment, where can they pick up the thread? The agent starts midway through with the notes hidden. Then it tries presenting with only the current slide and a speaker cue.

| What to review | What to ask |
| --- | --- |
| [Argument](references/continuity.md) | If you lead with a claim, how does each section support it? If you build a case step by step, does each step follow from the last? |
| [Attention](references/attention.md) | What does a side-by-side comparison reveal? Without the arrow, would people still know where to look? |
| [Delivery](references/live.md) | Where can you pause while people read the chart? If you go back a slide and advance again, do the cues still match? |
| [Revisions](references/revision.md) | You changed a number. Do the later conclusions, chart labels and speaker notes still agree? |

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
then rehearse it as the speaker. Find where I'd need to flip back a slide
to explain something. Revise only that part and keep it in my voice.
Start midway through that section. Do I still have to go back? Reply in English.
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
