// Best AI Video Formula for Animation — Milo-Lock formula.
// Writes the final formula text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no randomness, no time dependence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `LOCK MILO FIRST.
SHEET (paste verbatim): "Milo, small orange tabby, big green eyes, blue knitted scarf." milo.png + seed 7319 every scene; check eyes/scarf/fur; drift = redo from milo.png.
TEMPLATE: "[SHEET] [ACTION] [SETTING], Pixar-style 3D, 9:16, 24fps, seed 7319, ref milo.png, [CAMERA]."
WORKFLOW: sheet → milo.png → stills → clips → voice → mix → verify locks.
TOOLS: Midjourney v7 (--ar 9:16 --seed 7319); Kling 2.1 (5s, creativity 0.3, camera fixed); ElevenLabs WarmKitten (0.6); CapCut (-14 LUFS).
SOUND: one voice per character — Milo = WarmKitten only, same voice ID; rain -22dB always; piano 60bpm C-major from S2, piano only; friends chirp.
QUALITY: 1080x1920, 24fps, one style token, slow push-in, soft warm light.
SCENES: S1 Milo walks alone in rain, lantern unlit, rain only. S2 lantern lights gold, rain turns to sparkles, piano enters. S3 Milo shares light with friends under one umbrella, piano + rain.
CARRY-OVER: last frame → next first frame; same seed/ref/voice/style.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
