// Scene-Locked: The Milo Animation Formula
// Deterministic: stdlib only, no network, no clock, no random.
// Writes the formula to /output/entry.txt (byte-identical every run).
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "FORMULA: Milo the Orange Cat and the Rain Lantern. " +
  "LOCKED TEMPLATE (only ACTION changes): \"Pixar-style 3D, 9:16, 24fps, seed 42. " +
  "Milo: small orange tabby, big green eyes, blue scarf, same character sheet + ref image every shot. " +
  "Warm golden light, slow camera, no 1px detail. ACTION: [X]. " +
  "SOUND: rain bed -18dB + lantern hum 60Hz -24dB.\" " +
  "S1 Rainy street: Milo walks alone, lantern unlit, rain only, slow 4s push-in. " +
  "S2 First glow: lantern lights warm gold, rain turns to sparkle, soft piano 70bpm at -20dB joins the hum. " +
  "S3 Sharing: Milo shares the light with a friend under one umbrella, warm meow, hum swells +3dB. " +
  "S4 Home: lantern glows in the window, rain fades, piano resolves. " +
  "WORKFLOW: 1 script per beat 2 one TTS voice per character (fixed ID, speed 1.0, pitch 0) " +
  "3 approve stills 4 animate locked template 5 assemble 6 QC on moving video. " +
  "TOOLS: image gen seed 42 + video gen 24fps + editor 1080x1920. " +
  "RULE: if Milo, rain or hum drifts, redo that shot, never patch around it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote /output/entry.txt (${FORMULA.length} chars)`);
