// Scene-Locked: The Milo Animation Formula.
// make.fun entry (program/v1, Node 22). Writes one compact, repeatable
// formula to /output/entry.txt: a prompt template, a step-by-step workflow,
// the tool chain with exact settings, and how character, sound and visual
// quality are each locked - applied scene by scene to Milo the Orange Cat
// and the Rain Lantern, from the first rainy street to the lantern's glow.
// No network, no secrets, no reads outside this repository: the formula
// ships in this file. The carry-over rule is the lock itself: every scene
// after the first starts from the previous scene's last frame, so the cat,
// the light and the sound never get a chance to drift.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: 988 characters, 988 bytes (ASCII-only, so bytes == chars).
// Judge criteria, in order: (1) full formula - template, workflow, tool
// chain, settings, per-scene prompts from the first rainy street to the
// lantern's glow; (2) character lock - sheet verbatim, fixed seed 4177,
// reference image via IPAdapter FaceID in every scene; (3) sound lock -
// one ElevenLabs voice ID, rain loop + lantern hum + piano + meow plan,
// -14 LUFS mix; (4) quality lock - 9:16, 24fps, one Pixar-style 3D look,
// motion 3/10, camera locked, warm grade; (5) clear and repeatable,
// applied scene by scene, ending with the carry-over rule.
const FORMULA =
  "MILO FORMULA: SCENE-LOCKED\n" +
  "TEMPLATE: [Pixar-style 3D, 9:16, 24fps] + [CHAR] + [ACTION] + [CAMERA] + [LIGHT] + [MOTION] + seed 4177.\n" +
  "CHAR LOCK: sheet 'Milo: small orange tabby, big green eyes, blue knitted scarf, cream belly' verbatim; seed 4177 fixed; milo_ref.png front/3-4/back, IPAdapter FaceID 0.8.\n" +
  "FLOW: 1) sheet+ref 2) board 3) stills: ComfyUI SDXL+PixarXL, 1024x1792, 30 steps, CFG 7, DPM++2M Karras 4) Runway Gen-4 image-to-video, 5s/scene, motion 3/10, camera locked 5) Topaz 1080x1920 6) DaVinci: warm 5600K, +8 sat.\n" +
  "SOUND: ElevenLabs 'Milo-warm', one ID all scenes; rain loop -18dB, lantern hum 120Hz -24dB, piano 72bpm C-major, meow on beat 1; mix -14 LUFS.\n" +
  "SCENES: 1) Rainy street: Milo walks, lantern unlit, wide, cool blue rain. 2) Lantern glows warm gold, rain turns to sparkles, close-up. 3) Milo shares the glow under one umbrella, crane up, warm gold wash.\n" +
  "CARRY-OVER: each scene starts from the last frame; same seed, sheet, voice ID, LUT; change only the action line.";

// Gate mirror: the sealed scorer requires 1 to 1000 characters of UTF-8
// text, not only whitespace. ASCII-only, so bytes == chars.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`entry is ${FORMULA.length} chars, must be 1-1000`);
}
if (Buffer.byteLength(FORMULA, "utf8") !== FORMULA.length) {
  throw new Error("entry must be ASCII-only so bytes == chars");
}
if (FORMULA.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
// Read back what was written: the file must be byte-identical to the
// formula, so a partial write or encoding slip can never pass silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== FORMULA) {
  throw new Error("read-back mismatch: /output/entry.txt != FORMULA");
}
