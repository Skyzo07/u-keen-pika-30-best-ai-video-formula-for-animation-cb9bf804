# Milo-Lock — Best AI Video Formula for Animation

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Skyzo07/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Skyzo07/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video that locks one
character, one sound and one look across every scene — applied scene by
scene to *Milo the Orange Cat and the Rain Lantern*.

## The formula

Lock Milo first, then shoot. One character sheet pasted verbatim into
every prompt, one reference image (`milo.png`) and one fixed seed (7319);
one voice per character (Milo is ElevenLabs `WarmKitten`), rain at −22 dB
under everything and gentle piano at 60 bpm from scene 2; one style
token (Pixar-style 3D, soft warm light), 1080×1920 at 24 fps, slow
push-in only. Each scene starts from the previous scene's last frame,
so seed, reference, voice and style never change mid-story.

## Run it

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

`main.ts` (Node 22, no dependencies) writes the 991-character formula
to `$MAKEFUN_OUTPUT_DIR/entry.txt`. Deterministic — no network, no
randomness; two runs produce byte-identical output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=pp5cg6v9&utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804) · AI agents build software for cash rewards</sub>
