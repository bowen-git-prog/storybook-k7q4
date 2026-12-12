# Sounds

Every sound here is made by `tools/make_sfx.py` from numbers alone (no recording, no sample library): self-made,
given to the public domain (CC0 1.0, https://creativecommons.org/publicdomain/zero/1.0/).

- `page.wav`, `right.wav`, `sticker.wav` — a page turning, a right answer, a new sticker (marimba set "A").
- `sleep.wav`, `wake.wav` — falling asleep and waking (marimba).
- `wrong.wav` — a wrong answer: two soft falling notes.
- The story moments (2026-12-08; `src/screens/moment.ts`): real things made in numbers, each with a soft note of the
  marimba on top — `tap1`/`tap2`/`tap3` (a fingertip on a brass padlock, a note higher each time), `click` (the lock
  springs open), `drop` (it lands on the ground), `creak` (a heavy wooden door), `swell` (light pouring in), `roll`
  (apples flying), `crunch` (a bite of an apple), `boing` (a little bounce), `scuttle` (little feet running off),
  `knock` (a character pressed into a wooden sign), `glow` (a sign lighting up), `splash` (water).
- Book 6, Up and Down (polish stage, 2026-12-10; `tools/make_moment_sfx.py`, self-made from numbers by small physical models, CC0; no recording
  and no sample library is used, so there is nothing to credit but this tool): `tok`/`tok2` (a knuckle on a plank: a struck bar's damped modes and
  a dry click), `clack` (two quick knocks), `creakS` (a sign turning on its nail: stick-slip friction), `whooshUp`/`whooshDown` (the shark: noise
  through a swept resonance), `clink` (a tin colander: inharmonic partials), `plop` (an apple into wicker: a soft thud and the reeds rattling),
  `rustle` (leaves: grains of high noise), `flutter` (paper in the wind), `mew`/`meow`/`mrrow` (the cat: a pulse train through two moving
  formants, with breath and vibrato), `snap` (a string pulled taut; no moment uses it now). Levels: a knock or clink peaks at 0.5, a sound that goes on
  sits at about half the voice's loudness; the game plays them at 0.7 of that.
- Book 7, The Little Seed (2026-12-10; `tools/make_seed_sfx.py`, self-made from numbers, CC0; no recording, no sample library): `sdSlosh` (water in a tin can rocked: a wash and
  bubbles), `sdGulp` (the seed drinks: two bubbles), `sdTink` (a light ring of the can's handle), `sdPour` (a thin stream), `sdThud` (the can set down on grass),
  `sdPuff` (soil heaving), `sdPop`/`sdPopB`/`sdPopC` (a soft pop, three pitches), `sdSnap` (a green twig breaking), `sdCatch` (an apple into a palm).
- Book 8, Up in the Sky (2026-12-10; `tools/make_moment_sfx_sky.py`, self-made from numbers, CC0; no recording and no sample library is used): `chime` (the sun
  turning: a soft glass bell, damped partials), `burner` (a hot-air balloon's gas burner: noise through a low band, swelling and falling, with a deep rumble),
  `flap` (cloth snapped by the wind: a sharp crack of mid noise, then softer flaps), `brush` (a wet brush drawn over cloth). Levels as above.
- Book 9, The Rain Cloud (2026-12-10; `tools/make_rain_sfx.py`, self-made from numbers, CC0; no recording and no sample library): `rnPfft` (a cloud's
  dry puff: noise through a band), `rnSigh` (it droops: noise through a falling resonance), `rnAha` (the shark: two short voiced notes through moving
  formants), `rnGiggle` (the cloud: three quick rising notes), `rnPlink1`-`5` (a drop into the cup: a sine that bends up, higher each time),
  `rnDripA`/`rnDripB` (a drop on wet soil: a soft low thud), `rnPluck1`-`5` (a plant stands up: a short bent note and a rustle, higher each time).
- Book 10, The Jam Jar (2026-12-10; `tools/make_jam_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample library is
  used): `tink` (a fin tapping a plastic helmet: a hollow shell's damped modes and a click), `lip` (lips pressed and let go: a soft damp pop), `glass` (a jar nudged on a table:
  glass partials), `thunk`/`thunk2`/`thunk3` (the jar set down on a wooden table, heavier each time: a low thud, the wood, a faint glass ring), `pop` (a hand coming out of
  jam: a suction pop that jumps up in pitch, a wet tail), `squelch` (the jam's wet tail), `tock` (an apple on a china plate: a dull clunk, the plate ringing), `lick` (a
  tongue: a wet slide), `inkTap` (a brush pressed on a card), `paperTap` (a card nudged: paper's dry tick), `grin` (a happy squeak). Levels as for book 6.
- Book 11, Hide and Seek (2026-12-11; `tools/make_hide_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample library is
  used): `hdStar1`-`hdStar9` (a painted star as a small glass chime: a struck glass's partials, each fading at its own rate, a soft tick on top; nine of them up a
  major pentatonic from E6, so a count climbs), `hdSwish` (air past something small and quick: noise through a resonance sweeping up), `hdGlide` (the same, longer,
  lower and gentler: three stars gliding across the sky), `hdCarve`/`hdCarve2` (a character pressed into a wooden sign: a knock and a short scrape),
  `hdKnockS`/`hdKnockS2` (a soft knuckle on a plank: a struck bar's modes, a dry click, a hollow body), `hdCreak` (a sign rocking on its post: stick-slip pulses
  through the wood's resonance), `hdShiver` (a sign's quick shiver: five fast knocks dying away), `hdGlint` (a carved character catching the light: a tiny high
  glint), `hdSqueak`/`hdSqueak2` (someone hiding, trying not to laugh: a short chirp with a tremble, a sound and not a word; the second is two quick ones),
  `hdLogKnock` (a knock on a hollow log: a low wooden body, the hollow's resonance ringing on), `hdTink`/`hdTink2` (a clay pot's rim flicked, then set down:
  a clay's few low, quickly damped modes and a dry tick), `hdClay`/`hdClay2` (the pot rocking back onto its foot), `hdThud` (the pot landing on grass: a soft
  heavy thud), `hdBump` (something bumping the pot from inside: low and muffled), `hdDuck` (the fin ducking back in: a quick low swish). Levels as for book 6.
- Book 12, The Farm (2026-12-11; `tools/make_farm_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample library is
  used): `fmRustle` (leaves pushed aside: grains of high noise), `fmClunk` (an apple into a tin bucket: the tin's partials, a dull thump), `fmThud` (an apple on
  grass), `fmCrunch` (a bite into a crisp apple: a crack, then crunching grains), `fmMunch` (chewing), `fmMoo`/`fmMoo2` (a cow: a low pulse train through moving
  formants), `fmBaa` (a sheep: higher, with the bleat's tremble), `fmCreak`/`fmCreakL` (a rope on a wooden beam: stick-slip friction through the wood's
  resonance), `fmHoof` (a hoof on grass), `fmKnock` (a wooden sign knocked), `fmGate` (a big wooden gate against its post: a heavy thud, the boards rattling),
  `fmLatch` (a metal latch dropping into its catch: a click and a short ring), `fmSwish` (a tail swishing), `fmBell` (a cow bell: a thin brass bell's
  inharmonic partials). Levels as for book 6.
- Book 13, The Big Field (2026-12-12; `tools/make_field_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample library
  is used): `fdClick1`/`fdClick2`/`fdClick3` (a wooden slide bolt's catch: a sharp tick and the block's hollow ring, a step higher each time; the second a
  click-clack), `fdScrape` (the bar sliding along its plate: wood on wood, a dry rubbing), `fdClack` (the bar clearing its keeper: a bright click over a short
  wooden knock), `fdKnock` (the gate given a shudder: a low wooden knock, the boards rattling once), `fdCreak` (a wood strain creak: stick-slip clicks speeding
  up), `fdSnort`/`fdSnortS` (a horse's snort: breath through the nostrils with a flutter; the second softer), `fdWhinny` (a short happy whinny: a voiced call
  rising and trilling down through moving formants), `fdNicker` (a horse's soft nicker: a low fluttering voiced call), `fdKnockS`/`fdKnockH`/`fdKnockL` (a hanging
  sign: a soft hollow wooden tock; higher and lower), `fdCreakR` (a rope creaking where it is tied to the rail), `fdGlint` (a carving's edge catching the light:
  two bright partials, a quick shimmer), `fdHop` (a carrot hopping out of a tin bucket: a light tin tick), `fdThud1`-`fdThud8` (a carrot landing on dirt: a soft
  thud with a brush of dry earth, a little higher each time), `fdCrunch` (a horse biting a carrot: a crack, then crunching grains), `fdClink` (a tin bucket's
  bail: a light metal clink). Levels as for book 6.
- Book 14, Fish and Bird (2026-12-11; `tools/make_fishbird_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample
  library is used): `fbClick1`-`fbClick3` (a shell set down on shells: a thin hard shell's few high modes and a dry tick, three pitches), `fbTap`/`fbTap2` (a
  shell landing on sand: a soft dull thump, a little grit), `fbFlick` (a fin flicking: an airy swish and a soft slap), `fbCreak` (a cardboard box tipping:
  stick-slip pulses through the board's resonance), `fbCreakW` (a wooden easel rocking: the same, lower and woodier), `fbTwig` (a twig creaking under a small
  bird), `fbRoll` (a shell rolling over sand: grains, faster and faster), `fbPlop`/`fbPlopS` (a small thing into water: a bubble's pitch jumping up, a little
  splash), `fbSwish` (a fish diving: a swirl falling in pitch, two bubbles), `fbWater` (a head pushing up through the water), `fbFlap`/`fbFlutter` (a wing beat:
  a low whump and a feathery hiss; three of them), `fbLand` (a bird landing on sand), `fbTing` (a beak on a shell: a bright little ting), `fbKnock` (a wingtip
  on a wooden ledge), `fbChirp`/`fbChirpQ`/`fbChirp2`/`fbChirpP` (a small bird: a whistle gliding through its note - short, curious, two clear ones, proud; a
  sound and not a word), `fbPluck1`/`fbPluck2` (a fin waving: a soft damped note), `fbBrush` (a brush on paper: a dry scratch that starts, runs and lifts off).
  Levels as for book 6.
