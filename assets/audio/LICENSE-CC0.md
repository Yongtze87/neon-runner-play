# Neon Runner — CC0 Audio Pack

Staged for Yong's MiHoYo neon runner game. Every file below is **CC0 1.0
(public domain)** — no attribution required, commercial use OK. Nothing
here needs credit. Do NOT use Aim To Head or Incompetech/Kevin MacLeod
(CC-BY / credit required) — none of those are in this folder.

## SFX — Kenney (CC0)

Source: Kenney audio packs via the open-game-sfx-index mirror
(https://github.com/Mcamento8/open-game-sfx-index — 1,451 Kenney +
OpenGameArt CC0 sounds; README states "100% copyright-safe: all audio
is Creative Commons CC0 1.0"). Kenney's own FAQ confirms all assets on
its asset pages are CC0, attribution not required. Originals are .ogg;
converted here to 16-bit PCM .wav (mono, 44.1 kHz) for the game.

| File | Source (Kenney pack / file) | Duration | Game moment |
|---|---|---|---|
| sfx-jump.wav | Digital Audio / phaseJump1.ogg, peak-normalised to -1 dBFS (fix round 16) | 0.47 s | Jump / leap / launch |
| sfx-slash.wav | RPG Audio / knifeSlice.ogg | 0.60 s | Sword slash (finisher / attack) |
| sfx-target-hit.wav | Impact Sounds / impactMetal_medium_000.ogg | 0.27 s | Hitting a target / BUG wall |
| sfx-perfect.wav | Digital Audio / threeTone1.ogg | 0.85 s | "Perfect" feedback — 3 ascending tones (highest) |
| sfx-great.wav | Digital Audio / twoTone1.ogg | 0.72 s | "Great" feedback — 2 tones (mid) |
| sfx-good.wav | Digital Audio / tone1.ogg | 0.68 s | "Good" feedback — 1 tone (lowest) |
| sfx-nitro.wav | Sci-Fi Sounds / thrusterFire_000.ogg, trimmed 5.0 s → 1.5 s | 1.50 s | Nitro burst (ignition) |
| sfx-speed-pad.wav | Digital Audio / phaserUp7.ogg, peak-normalised to -1 dBFS (fix round 16, Yong's pick; fix round 8 had made it a copy of phaseJump1, the jump sound; fix round 7's thrusterFire_003 + spaceEngineSmall_000 mix is gone) | 0.36 s | Speed pad boost (rising sweep) |
| sfx-warning.wav | **Original, synthesized for this project (fix round 17), dedicated CC0 1.0.** A two-tone hi-lo siren: 1.75 kHz / 2.26 kHz, 0.5 s each, 3 cycles, band-limited pulse with a 108 Hz buzz and 4 dB tanh drive, peak -1 dBFS (logs/fix17/tools/make-siren.py). No samples from any other recording are used: a Mega Man X4/X5 warning recording was only measured for its tone pair and alternation rate. Replaces the fix 7/16 Junkala sfx_alarm_loop6 (CC0) | 3.00 s | Final-chain warning |
| sfx-ui-button.wav | UI Audio / click1.ogg | 0.09 s | UI button click |
| sfx-countdown.wav | Interface Sounds / glass_001.ogg (fix round 16; was bong_001.ogg) | 0.28 s | Countdown tick (played 3× for 3-2-1, at rates 0.90 / 1.00 / 1.12) |
| sfx-go.wav | Digital Audio / powerUp7.ogg, peak-normalised to -1 dBFS (fix round 16; was Interface Sounds / confirmation_001.ogg) | 0.52 s | "GO!" after the countdown |
| sfx-stumble.wav | Digital Audio / lowDown.ogg | 0.78 s | Stumble / tripping on a BUG wall |
| sfx-victory.wav | Music Jingles / jingles_NES00.ogg | 1.76 s | Victory fanfare (chiptune jingle) |
| sfx-tally-tick.wav | Interface Sounds / tick_004.ogg, leading 24 ms of silence trimmed (fix round 10) | 0.034 s | Results tally count-up tick (pitch rises on the TOTAL) |

Perfect / Great / Good are distinct by construction: 3 tones vs 2 tones
vs 1 tone, descending in pitch, so the player can tell them apart by ear.

## BGM — T & T Free Cyberpunk Pack (CC0)

Source: https://opengameart.org/content/t-t-free-cyberpunk-pack
Licence on the page: **CC0** (listed in the "CC0 - Upbeat / Electronic
Music" collection). Converted from .ogg to 192 kbps .mp3. These are full
songs — loop them in the game.

| File | Source track | Duration | Tempo (measured, approx.) | Game moment |
|---|---|---|---|---|
| bgm-race.mp3 | "Wicked beast" | 3:49 (229 s) | ~152 BPM (fastest of the 9-pack) | Race — fast electronic / cyberpunk |
| bgm-calm.mp3 | "Simulation Unknown" | 2:36 (156 s) | ~81 BPM (slowest group) | Start screen + victory screen — calmer, shorter |

Tempo was measured by onset-autocorrelation (rough estimate, may be
off by a factor of 2); the relative ordering is what matters — Wicked
beast is clearly the fastest track in the pack, Simulation Unknown among
the slowest. Neither file was auditioned by ear; swap in another track
from the same pack if the mood doesn't fit (all 9 are CC0).

## Gaps

None for the requested list — every requested sound has a CC0 file
above. Notes:
- The countdown is a single tick; the game plays it 3× for 3-2-1 with a rising pitch, then sfx-go.
- Fix round 16: the swapped files come from the same Kenney packs via the same
  open-game-sfx-index mirror (CC0); the .ogg sources are kept in
  logs/fix16/sfx/dl and the wavs are rebuilt by logs/fix16/tools/make-sfx.py.
- sfx-go is a bonus file (not in the original ask) for the "GO!" beat.
- The victory fanfare is a short chiptune jingle (1.76 s); if you want
  a longer brass-style fanfare, say so — Kenney's Music Jingles are
  short phrases, so a longer one would come from a different CC0 source.
