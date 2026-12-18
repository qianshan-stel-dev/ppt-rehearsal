# PPT Rehearsal

[中文](README.md) · [Skill instructions](SKILL.md)

**Someone missed the last sentence. Can they catch up? You lost your train of thought. Can one glance get you going again?**

PPT Rehearsal asks an AI agent to review a presentation twice, once from the audience and once from the stage. It locates the first moment someone has to guess and suggests a change you can rehearse.

## Try it on the slide you dread presenting

Attach a screenshot of that slide and the slides immediately before and after it. With the skill installed, try this request.

> $ppt-rehearsal Keep the file unchanged. If someone missed my last sentence, what might they misunderstand on the middle slide? Try talking through the transition to the next slide. Identify the hardest moment and give me one line I can say out loud. Reply in English.

For a revision, tell the agent who will be in the room, how much time you have, and what needs to stay. Ask it to check the same transition again after the edit.

## How the review works

1. **Trace the argument.** Each section should support the central claim or use a conclusion reached in the previous section.
2. **Hide the speaker notes.** Start midway through. What can people infer from the information shown together? Preserve any comparison they still need after a slide change. Use pointers only when the target is hard to find.
3. **Rehearse with the current cue.** Talk through the next click. Leave time to read a number before explaining it. Step back and advance again to check that the cue still matches the screen.

The [continuity](references/continuity.md), [attention](references/attention.md), [live rehearsal](references/live.md) and [revision](references/revision.md) guides are written in Chinese. You can ask your agent to review your slides in your preferred language.

## Install in Codex

Download the repository ZIP and extract it. Rename the folder containing `SKILL.md` to `ppt-rehearsal` and place it under `~/.agents/skills/`. Keep `references/` and `assets/` alongside `SKILL.md`. If the skill does not appear, restart Codex. See the [Codex skills guide](https://developers.openai.com/codex/skills).

A [standalone Chinese prompt](prompt.zh-CN.txt) is available for chat tools without skill support.

## What the review can verify

The skill works with text and slide images. Editing PPTX files, operating presenter windows and checking animations require tools in the host environment. A text-only review cannot verify the rendered layout. A simulated rehearsal cannot measure a real audience's comprehension or a speaker's pace.

The [optional pointer](assets/pointer.mjs) uses browser APIs for HTML presentations. Other slide formats need no JavaScript setup.

If you open an issue, describe the point where you got stuck and what was visible on screen. Please remove names, client details and confidential material first.

[MIT License](LICENSE)
