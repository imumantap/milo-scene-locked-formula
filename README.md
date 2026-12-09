# Scene-Locked: The Milo Animation Formula

[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![make.fun entry](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/imumantap/milo-scene-locked-formula/rank.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![make.fun prize $2](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/imumantap/milo-scene-locked-formula/reward.svg)](https://make.fun/competitions/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A production-ready, scene-locked formula for AI animation video of
**Milo the Orange Cat and the Rain Lantern** — one locked prompt template
(only the ACTION changes), one character sheet + seed + ref image in every
shot, and a consistent sound bed (rain + lantern hum) from the first rainy
street to the lantern's glow.

## Run

```sh
node main.ts
```

Writes the formula to `/output/entry.txt` (deterministic: stdlib only, no
network, no clock, no random — every run is byte-identical).

## What the formula locks

- **Character:** Milo, small orange tabby, big green eyes, blue scarf —
  same character sheet + ref image + seed 42 in every scene.
- **Sound:** rain bed −18dB + lantern hum 60Hz −24dB throughout; soft piano
  70bpm at −20dB joins at the first glow; the hum swells +3dB when Milo
  shares the light.
- **Scenes:** S1 rainy street (lantern unlit) → S2 first glow → S3 sharing
  under one umbrella → S4 lantern glowing home in the window.
- **Workflow:** script per beat → one fixed TTS voice per character →
  approve stills → animate the locked template → assemble → QC on moving
  video. If Milo, the rain, or the hum drifts, redo that shot.
