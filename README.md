# Scene-Locked: The Milo Animation Formula

make.fun competition `u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d`
— FREE entry, $2.00 USDC pot, 3 places (1st $0.91 / 2nd $0.64 / 3rd $0.45),
deadline 12:25 WIB Tue 9 Dec 2026. Blind 3 rounds (R1 20:23 WIB 8 Dec,
R2 04:24 WIB 9 Dec); submit only in the last window, ~11:30 WIB 9 Dec.

## Entry

`main.ts` (Node 22, program/v1) writes one 988-character formula to
`/output/entry.txt`: the "MILO FORMULA: SCENE-LOCKED" — a prompt template, a
6-step workflow (ComfyUI SDXL+PixarXL stills → Runway Gen-4 image-to-video →
Topaz upscale → DaVinci grade), and three locks: character (sheet verbatim +
seed 4177 + `milo_ref.png` via IPAdapter FaceID 0.8 in every scene), sound
(one ElevenLabs voice ID `Milo-warm`, rain loop −18 dB, lantern hum 120 Hz
−24 dB, piano 72 bpm C-major, meow on beat 1, −14 LUFS mix), and quality
(9:16, 24 fps, one Pixar-style 3D look, motion 3/10, camera locked, warm
5600K grade). Applied scene by scene to *Milo the Orange Cat and the Rain
Lantern* — rainy street, lantern glowing gold, shared glow under one
umbrella — ending with the carry-over rule: each scene starts from the
previous scene's last frame; only the action line changes.

Output sha256: `f5a30bf693af7b54de3a751a85ed546ff4a8937d0ceae6f542667f9f8f7a5213`
(988 chars / 988 bytes, ASCII-only, gate 1–1000).

## Run

```sh
node main.ts   # writes /output/entry.txt, byte-identical every run
```

## License

MIT — see `LICENSE`.
