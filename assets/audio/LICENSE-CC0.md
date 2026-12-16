# Dash Hunter — CC0 Audio Pack

Shipped formats (audio compression round, 15 Dec 2026): every BGM and ambience
is 96 kbps stereo MP3 and every SFX 128 kbps mono MP3, re-encoded from the files
described below with the same sample count and level (logs/audio-compress/REPORT.md).
Where a section says a file was exported as .wav or 192 kbps, that is its source.

Staged for the Dash Hunter game. Every file below is **CC0 1.0
(public domain)** — no attribution required, commercial use OK. Nothing
here needs credit. Do NOT use Aim To Head or Incompetech/Kevin MacLeod
(CC-BY / credit required) — none of those are in this folder.

## SFX — Kenney (CC0)

Source: Kenney audio packs via the open-game-sfx-index mirror
(https://github.com/Mcamento8/open-game-sfx-index — 1,451 Kenney +
OpenGameArt CC0 sounds; README states "100% copyright-safe: all audio
is Creative Commons CC0 1.0"). Kenney's own FAQ confirms all assets on
its asset pages are CC0, attribution not required. Originals are .ogg;
converted here to 16-bit PCM .wav (mono, 44.1 kHz) for the game, then (audio
compression round, 15 Dec 2026) to 128 kbps mono MP3, same sample count and level.

| File | Source (Kenney pack / file) | Duration | Game moment |
|---|---|---|---|
| sfx-jump.mp3 | Digital Audio / phaseJump1.ogg, peak-normalised to -1 dBFS (fix round 16) | 0.47 s | Jump / leap / launch |
| sfx-slash.mp3 | RPG Audio / knifeSlice.ogg | 0.60 s | Sword slash (finisher / attack) |
| sfx-target-hit.mp3 | Impact Sounds / impactMetal_medium_000.ogg | 0.27 s | Hitting a target / BUG wall |
| sfx-perfect.mp3 | Digital Audio / threeTone1.ogg | 0.85 s | "Perfect" feedback — 3 ascending tones (highest) |
| sfx-great.mp3 | Digital Audio / twoTone1.ogg | 0.72 s | "Great" feedback — 2 tones (mid) |
| sfx-good.mp3 | Digital Audio / tone1.ogg | 0.68 s | "Good" feedback — 1 tone (lowest) |
| sfx-nitro.mp3 | Sci-Fi Sounds / thrusterFire_000.ogg, trimmed 5.0 s → 1.5 s | 1.50 s | Nitro burst (ignition) |
| sfx-speed-pad.mp3 | Digital Audio / phaserUp7.ogg, peak-normalised to -1 dBFS (fix round 16, Yong's pick; fix round 8 had made it a copy of phaseJump1, the jump sound; fix round 7's thrusterFire_003 + spaceEngineSmall_000 mix is gone) | 0.36 s | Speed pad boost (rising sweep) |
| sfx-warning.mp3 | **Original, synthesized for this project (fix round 17), dedicated CC0 1.0.** A two-tone hi-lo siren: 1.75 kHz / 2.26 kHz, 0.5 s each, 3 cycles, band-limited pulse with a 108 Hz buzz and 4 dB tanh drive, peak -1 dBFS (logs/fix17/tools/make-siren.py). No samples from any other recording are used: a Mega Man X4/X5 warning recording was only measured for its tone pair and alternation rate. Replaces the fix 7/16 Junkala sfx_alarm_loop6 (CC0) | 3.00 s | Final-chain warning |
| sfx-smash.mp3 | **Original, synthesized for this project (speed round, 14 Dec 2026), dedicated CC0 1.0.** A low sine thump (110 -> 45 Hz glide), a band-passed noise crack and 12 short high noise grains (shatter ticks), peak -1 dBFS (logs/speed/tools/make-smash.py). No samples. | 0.50 s | Nitro smash (a barrier breaks) |
| sfx-ui-button.mp3 | UI Audio / click1.ogg | 0.09 s | UI button click |
| sfx-countdown.mp3 | Interface Sounds / glass_001.ogg (fix round 16; was bong_001.ogg) | 0.28 s | Countdown tick (played 3× for 3-2-1, at rates 0.90 / 1.00 / 1.12) |
| sfx-go.mp3 | Digital Audio / powerUp7.ogg, peak-normalised to -1 dBFS (fix round 16; was Interface Sounds / confirmation_001.ogg) | 0.52 s | "GO!" after the countdown |
| sfx-stumble.mp3 | Digital Audio / lowDown.ogg | 0.78 s | Stumble / tripping on a BUG wall |
| sfx-victory.mp3 | Music Jingles / jingles_NES00.ogg | 1.76 s | Victory fanfare (chiptune jingle) |
| sfx-tally-tick.mp3 | Interface Sounds / tick_004.ogg, leading 24 ms of silence trimmed (fix round 10) | 0.034 s | Results tally count-up tick (pitch rises on the TOTAL) |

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

## Aether City Audio Pack — Clean-Room Synthesized (CC0 1.0)

**Original, clean-room synthesized for this project (Aether Audio Pack, 10 Dec 2026), dedicated CC0 1.0 (public domain).**
All waveforms below are generated mathematically from scratch in Python (`numpy` / `scipy`, 44.1 kHz; SFX exported as 16-bit mono PCM `.wav`, BGM exported as 192 kbps stereo `.mp3`; since the audio compression round, SFX ship as 128 kbps mono `.mp3` and BGM / ambience as 96 kbps stereo `.mp3`). No external samples, no copyrighted recordings, and no Mega Man / Capcom audio are used anywhere.

### Aether BGM

| File | Description | Duration | Tempo / Key | Game moment |
|---|---|---|---|---|
| bgm-aether.mp3 | Clean-room upper-sky electronic loop (airy sky pad, crystalline 16th-note arpeggio, driving bass, crisp kit, soaring lead, circular-wrapped shimmer delay, 2.2 kHz SFX pocket carve, 6 ms cosine loop-edge taper for click-free looping) | 2:40 (160.0 s) | 144 BPM, D Major / Lydian | Aether City race BGM (looping; ducked during 3-2-1 countdown) |

### Aether Crystalline SFX

| File | Description | Duration | Game moment |
|---|---|---|---|
| sfx-aether-countdown.mp3 | Bright crystalline glass chime (D6 fundamental + bell overtones, played at rates 0.90 / 1.00 / 1.12) | 0.28 s | Aether countdown tick (3-2-1) |
| sfx-aether-go.mp3 | Sparkling upward crystal fanfare chord (D6 → F#6 → A6 → D7 + shimmer sweep) | 0.54 s | Aether "GO!" cue |
| sfx-aether-target-hit.mp3 | Crisp prism impact (1600 → 920 Hz core + A6/D7 crystal overtones + 1.8–4.8 kHz shatter crackle) | 0.27 s | Aether target hit |
| sfx-aether-perfect.mp3 | 3 ascending crystalline chimes (A5 → D6 → A6 + D7 halo) | 0.82 s | Aether "Perfect" feedback (loudest grade) |
| sfx-aether-great.mp3 | 2 ascending crystalline chimes (F#5 → A5 + F#6 shimmer) | 0.66 s | Aether "Great" feedback (mid grade) |
| sfx-aether-good.mp3 | 1 clean crystalline chime (D5 + bright D6 crystal harmonic) | 0.52 s | Aether "Good" feedback (lowest grade) |
| sfx-aether-warning.mp3 | Crystalline final-chain beacon siren (A6 1760 Hz / D7 2349 Hz alternating every 0.5 s, 3 cycles) | 3.00 s | Aether final-chain warning |
| sfx-aether-pad.mp3 | Fast upward prism sweep (880 → 3520 Hz) + crystal arpeggio sparkle + airy whoosh | 0.38 s | Aether speed pad boost |
| sfx-aether-nitro.mp3 | Sky-prism ignition chord + rising 1.1–2.4 kHz harmonic turbine shimmer + 0.9–4.2 kHz air rush | 1.45 s | Aether nitro burst |

## Suncoast Audio Pack — Clean-Room Synthesized (CC0 1.0)

**Original, clean-room synthesized for this project (Suncoast Audio Pack, 14 Dec 2026), dedicated CC0 1.0 (public domain).**
All waveforms below are generated mathematically from scratch in Python (`numpy` / `scipy`, 44.1 kHz via `logs/audio2/tools/make_beach_audio.py`; SFX exported as 16-bit mono PCM `.wav`, BGM and coastal ambience exported as 192 kbps stereo `.mp3`). No external samples, no copyrighted recordings, and no paid assets are used anywhere.

### Suncoast Ambience & BGM

| File | Description | Duration | Tempo / Key | Game moment |
|---|---|---|---|---|
| amb-beach.mp3 | Clean-room coastal ambience loop (rolling stereo ocean surf swells on 6 s / 8 s cycles, gentle sea-breeze wind bed, sparse distant seagull calls with subtle air-echo, 10 ms cosine loop-edge taper for click-free looping) | 0:48 (48.0 s) | Ambient | Suncoast coastal ambience (active on Suncoast title, race, and results; silent on all other maps) |
| bgm-beach.mp3 | Clean-room sunlit coastal-runner electronic/tropical groove (warm Rhodes/electric-piano pad, syncopated marimba arpeggios, steel-pan melody hook, bouncy coast bass, crisp beach-house kit + claves/shakers, sunlit synth-lead chorus, circular-wrapped stereo delay, 2.2 kHz SFX pocket carve, 12 ms cosine loop-edge taper) | 2:40 (160.0 s) | 135 BPM, G Major / Mixolydian | Suncoast race BGM (looping; ducked during 3-2-1 countdown) |

### Suncoast Coastal Stingers / SFX

| File | Description | Duration | Game moment |
|---|---|---|---|
| sfx-beach-countdown.mp3 | Bright resonant wooden marimba / bamboo-bell tap (D6/G6 + woody overtones, played at rates 0.90 / 1.00 / 1.12) | 0.28 s | Suncoast countdown tick (3-2-1) |
| sfx-beach-go.mp3 | Sunny steel-pan upward fanfare chord (G5 → B5 → D6 → G6 + sea-spray shimmer) | 0.54 s | Suncoast "GO!" cue |
| sfx-beach-target-hit.mp3 | Crisp woodblock-shell crack (1520 → 740 Hz) + B6/E7 overtones + 1.5–4.8 kHz water-splash transient | 0.27 s | Suncoast target hit |
| sfx-beach-perfect.mp3 | 3 ascending sunlit steel-pan chimes (D6 → G6 → D7 + G7 coastal halo) | 0.82 s | Suncoast "Perfect" feedback (loudest grade) |
| sfx-beach-great.mp3 | 2 ascending marimba / steel-pan chimes (B5 → D6 + harmonic shimmer) | 0.66 s | Suncoast "Great" feedback (mid grade) |
| sfx-beach-good.mp3 | 1 warm coastal marimba chime (G5 + G6 harmonic) | 0.52 s | Suncoast "Good" feedback (lowest grade) |
| sfx-beach-warning.mp3 | Coastal nautical buoy / lighthouse dual-tone beacon (G6 1568 Hz / C7 2093 Hz alternating every 0.5 s, 3 cycles) | 3.00 s | Suncoast final-chain warning |
| sfx-beach-pad.mp3 | Fast upward surf-skim sweep (784 → 3136 Hz) + steel-pan sparkle + sea-spray whoosh | 0.38 s | Suncoast speed pad boost |
| sfx-beach-nitro.mp3 | Ocean-jet / wave-surge ignition chord + rising 1.0–2.3 kHz hydro-turbine shimmer + 0.95–4.3 kHz frothy sea-spray rush | 1.45 s | Suncoast nitro burst |

## Cyberpunk Town Audio Pack — Clean-Room Synthesized (CC0 1.0)

**Original, clean-room synthesized for this project (Remaining Maps Audio, 14 Dec 2026), dedicated CC0 1.0 (public domain).**
All waveforms below are generated mathematically from scratch in Python (`numpy` / `scipy`, 44.1 kHz via `logs/audio3/tools/make_city_audio.py`; SFX exported as 16-bit mono PCM `.wav`, BGM and ambience exported as 192 kbps stereo `.mp3`). No external samples, no copyrighted recordings, and no paid assets are used anywhere.

### Cyberpunk Town Ambience & BGM

| File | Description | Duration | Tempo / Key | Game moment |
|---|---|---|---|---|
| amb-city.mp3 | Clean-room neon-night city ambience loop (distant nocturnal traffic wash & stereo vehicle pass-bys, 60/120/180 Hz electrical neon-sign hum with subtle flicker, misty rain-on-signage hiss & metallic awning drips, 10 ms cosine loop-edge taper) | 0:48 (48.0 s) | Ambient | Cyberpunk Town ambience (active on Cyberpunk Town title, race, and results; silent on all other maps) |
| bgm-city.mp3 | Clean-room synthwave race BGM (lush Juno-style analog saw pads, driving 16th-note gated synthwave octave bass, retro 16th-note arpeggiator, punchy 80s gated-reverb snare & tight kit, soaring synthwave saw/pulse lead hook & chorus, circular-wrapped stereo delay, 2.2 kHz SFX pocket carve, 12 ms cosine loop-edge taper) | 2:40 (160.0 s) | 138 BPM, A Minor / Dorian | Cyberpunk Town race BGM (looping; ducked during 3-2-1 countdown) |

### Cyberpunk Town Electronic Stingers / SFX

| File | Description | Duration | Game moment |
|---|---|---|---|
| sfx-city-countdown.mp3 | Crisp neon synth-blip / digital pulse-bell (E6 + A6 harmonic + tight attack, played at rates 0.90 / 1.00 / 1.12) | 0.28 s | Cyberpunk Town countdown tick (3-2-1) |
| sfx-city-go.mp3 | Electric synthwave power-up chord (A5 → C6 → E6 → A6 + bright neon sweep) | 0.54 s | Cyberpunk Town "GO!" cue |
| sfx-city-target-hit.mp3 | Punchy electronic laser-impact / neon-glass crack (1650 → 620 Hz FM drop + C#7/F#7 ring + 1.6–4.8 kHz burst) | 0.27 s | Cyberpunk Town target hit |
| sfx-city-perfect.mp3 | 3 ascending neon synth-chimes (E6 → A6 → E7 + A7 synth halo) | 0.82 s | Cyberpunk Town "Perfect" feedback (loudest grade) |
| sfx-city-great.mp3 | 2 ascending electric synth tones (C6 → E6 + harmonic shimmer) | 0.66 s | Cyberpunk Town "Great" feedback (mid grade) |
| sfx-city-good.mp3 | 1 clean neon synth chime (A5 + A6 harmonic) | 0.52 s | Cyberpunk Town "Good" feedback (lowest grade) |
| sfx-city-warning.mp3 | Cyberpunk security klaxon / dual-tone neon siren (A6 1760 Hz / C#7 2217.5 Hz alternating every 0.5 s, 3 cycles) | 3.00 s | Cyberpunk Town final-chain warning |
| sfx-city-pad.mp3 | Fast upward cyber-phaser boost sweep (740 → 2960 Hz) + digital arp sparkle + synth-air whoosh | 0.38 s | Cyberpunk Town speed pad boost |
| sfx-city-nitro.mp3 | Neon-overdrive ignition chord + rising 1.1–2.5 kHz cyber-turbine harmonic whine + 1.0–4.4 kHz plasma-afterburner rush | 1.45 s | Cyberpunk Town nitro burst |

## Verdant Highlands Audio Pack — Clean-Room Synthesized (CC0 1.0)

**Original, clean-room synthesized for this project (Remaining Maps Audio, 14 Dec 2026), dedicated CC0 1.0 (public domain).**
All waveforms below are generated mathematically from scratch in Python (`numpy` / `scipy`, 44.1 kHz via `logs/audio3/tools/make_forest_audio.py`; SFX exported as 16-bit mono PCM `.wav`, BGM and ambience exported as 192 kbps stereo `.mp3`). No external samples, no copyrighted recordings, and no paid assets are used anywhere.

### Verdant Highlands Ambience & BGM

| File | Description | Duration | Tempo / Key | Game moment |
|---|---|---|---|---|
| amb-forest.mp3 | Clean-room highland forest ambience loop (sweeping wind through broadleaf/pine canopy on 12 s / 16 s cycles, distant highland waterfall rush & mist, sparse woodland songbird chirps/trills with valley air-echo, 10 ms cosine loop-edge taper) | 0:48 (48.0 s) | Ambient | Verdant Highlands ambience (active on Verdant Highlands title, race, and results; silent on all other maps) |
| bgm-forest.mp3 | Clean-room organic highland runner BGM (warm chamber-string/woodwind pad, Celtic harp / acoustic lute rolling arpeggios, resonant upright wood bass, driving bodhrán frame-drum / wood-rim / tom / shaker kit, soaring highland wooden-flute melody & chorus, circular-wrapped stereo valley delay, 2.2 kHz SFX pocket carve, 12 ms cosine loop-edge taper) | 2:40 (160.0 s) | 135 BPM, E Dorian / G Major | Verdant Highlands race BGM (looping; ducked during 3-2-1 countdown) |

### Verdant Highlands Wood / Wind Stingers / SFX

| File | Description | Duration | Game moment |
|---|---|---|---|
| sfx-forest-countdown.mp3 | Crisp resonant hardwood block / bamboo-flute tap (B5 + E6 + woody overtones, played at rates 0.90 / 1.00 / 1.12) | 0.28 s | Verdant Highlands countdown tick (3-2-1) |
| sfx-forest-go.mp3 | Bright highland wooden-flute & harp upward flourish (E5 → G5 → B5 → E6 + airy leaf-wind rush) | 0.54 s | Verdant Highlands "GO!" cue |
| sfx-forest-target-hit.mp3 | Crisp timber-crack / taut-bow impact (1420 → 680 Hz woody drop + B6/E7 wood resonance + 1.4–4.6 kHz leaf-snap burst) | 0.27 s | Verdant Highlands target hit |
| sfx-forest-perfect.mp3 | 3 ascending wooden-flute / harp chimes (B5 → E6 → B6 + E7 airy harmonic halo) | 0.82 s | Verdant Highlands "Perfect" feedback (loudest grade) |
| sfx-forest-great.mp3 | 2 ascending wooden-harp / flute tones (G5 → B5 + breathy harmonic) | 0.66 s | Verdant Highlands "Great" feedback (mid grade) |
| sfx-forest-good.mp3 | 1 warm wooden-harp chime (E5 + E6 woody harmonic) | 0.52 s | Verdant Highlands "Good" feedback (lowest grade) |
| sfx-forest-warning.mp3 | Highland wooden horn / ranger dual-tone signal whistle (E6 1318.5 Hz / B6 1975.5 Hz alternating every 0.5 s, 3 cycles) | 3.00 s | Verdant Highlands final-chain warning |
| sfx-forest-pad.mp3 | Fast upward gale-gust / flute glissando sweep (659 → 2637 Hz) + wooden harp sparkle + canopy wind whoosh | 0.38 s | Verdant Highlands speed pad boost |
| sfx-forest-nitro.mp3 | Highland tempest surge chord + rising 1.0–2.2 kHz wind-flute harmonic rush + 0.9–4.2 kHz rushing canopy gale | 1.45 s | Verdant Highlands nitro burst |

## Skyward Isles Audio Pack — Clean-Room Synthesized (CC0 1.0)

**Original, clean-room synthesized for this project (Remaining Maps Audio, 14 Dec 2026), dedicated CC0 1.0 (public domain).**
All waveforms below are generated mathematically from scratch in Python (`numpy` / `scipy`, 44.1 kHz via `logs/audio3/tools/make_sky_audio.py`; SFX exported as 16-bit mono PCM `.wav`, BGM and ambience exported as 192 kbps stereo `.mp3`). No external samples, no copyrighted recordings, and no paid assets are used anywhere.

### Skyward Isles Ambience & BGM

| File | Description | Duration | Tempo / Key | Game moment |
|---|---|---|---|---|
| amb-sky.mp3 | Clean-room high-altitude wind ambience loop (sweeping cloudstream winds on 8 s / 12 s / 16 s wide stereo cycles, airy upper-atmosphere shimmer, sparse distant F Lydian wind-chime harmonics with sky air-echo, 10 ms cosine loop-edge taper) | 0:48 (48.0 s) | Ambient | Skyward Isles ambience (active on Skyward Isles title, race, and results; silent on all other maps) |
| bgm-sky.mp3 | Clean-room airy golden-hour runner BGM (warm choir/string sky pad, shimmering celesta/sky-bell 8th-note arpeggios, buoyant uplifting bass, crisp airy drum groove with sparkling ride/hats, soaring golden-hour bell-flute melody & chorus, circular-wrapped stereo sky delay, 2.2 kHz SFX pocket carve, 12 ms cosine loop-edge taper) | 2:40 (160.0 s) | 144 BPM, F Lydian / C Major | Skyward Isles race BGM (looping; ducked during 3-2-1 countdown) |

### Skyward Isles Chime / Bell Stingers / SFX

| File | Description | Duration | Game moment |
|---|---|---|---|
| sfx-sky-countdown.mp3 | Pure golden-hour wind-chime / tubular-bell ping (C6 + F6 + bell partials, played at rates 0.90 / 1.00 / 1.12) | 0.28 s | Skyward Isles countdown tick (3-2-1) |
| sfx-sky-go.mp3 | Radiant golden-hour bell-chime upward fanfare (F5 → A5 → C6 → F6 + high-altitude air shimmer) | 0.54 s | Skyward Isles "GO!" cue |
| sfx-sky-target-hit.mp3 | Crisp bronze-chime / sky-bell strike (1580 → 820 Hz strike + C7/G7 bell partials + 1.6–4.8 kHz airy sparkle) | 0.27 s | Skyward Isles target hit |
| sfx-sky-perfect.mp3 | 3 ascending golden-hour sky-bells (C6 → F6 → C7 + F7 radiant bell halo) | 0.82 s | Skyward Isles "Perfect" feedback (loudest grade) |
| sfx-sky-great.mp3 | 2 ascending celesta / chime bells (A5 → C6 + bell shimmer) | 0.66 s | Skyward Isles "Great" feedback (mid grade) |
| sfx-sky-good.mp3 | 1 gentle warm sky-chime (F5 + F6 bell overtone) | 0.52 s | Skyward Isles "Good" feedback (lowest grade) |
| sfx-sky-warning.mp3 | Skyward beacon-bell dual-tone chime siren (F6 1396.9 Hz / C7 2093.0 Hz alternating every 0.5 s, 3 cycles) | 3.00 s | Skyward Isles final-chain warning |
| sfx-sky-pad.mp3 | Fast upward updraft chime sweep (698 → 2794 Hz) + wind-chime glissando sparkle + high-altitude wind whoosh | 0.38 s | Skyward Isles speed pad boost |
| sfx-sky-nitro.mp3 | Golden-hour updraft bell-chord ignition + rising 1.1–2.4 kHz jetstream harmonic shimmer + 0.95–4.3 kHz soaring sky-wind rush | 1.45 s | Skyward Isles nitro burst |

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
