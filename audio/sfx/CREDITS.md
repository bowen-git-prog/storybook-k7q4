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
- Book 15, The Picnic (2026-12-12; `tools/make_picnic_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample
  library is used): `pcTok5`-`pcTok8` (an egg set down in a wicker basket: a hollow shell's soft tok over the wicker's dry rattle, a step higher
  each), `pcRock` (the last egg rocking twice: two little shell ticks), `pcLift` (an egg lifted out of a china bowl: a light china tick), `pcTaps`
  (three soft wicker taps, rising), `pcCrick` (a tiny shell crick: a few sharp clicks), `pcRise` (a two-note rise: soft plucks a fifth apart),
  `pcBloop` (the shark's happy bob: a soft bubbly bloop rising), `pcStep` (a boot print set down on paper: a soft dry pat), `pcScuff` (a print
  turning on paper: a short scuff), `pcPuff` (a fin pressed on a map: a low thump and a breath of air), `pcFlap` (a small flag popping up: two
  soft snaps of cloth), `pcRustle` (leaves swaying: grains of high noise, with a soft note), `pcPat` (a paper pat), `pcRun` (a short rising run
  of plucks), `pcBrush`/`pcBrushH` (a brush lifting off paper; a little higher), `pcNote` (a short bright note), `pcStroke` (a character brushed
  on paper, stroke by stroke: a dry soft scratch), `pcCard` (a tent card tapping down on a blanket). Levels as for book 6.
- Book 16, Me and You (2026-12-12; `tools/make_mirror_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample
  library is used): `mrBoxTap` (a star - a stiff gilded card - dropped onto cardboard: a dull papery tock, a faint shimmer), `mrTink`/`mrTink2` (a star
  landing on the mirror's gilt frame: a bright little tink, two pitches), `mrToss` (stars tossed up out of the box: a short airy rising swish, a sparkle),
  `mrTap1`-`mrTap3` (a star set down on the floor: a soft dull tap, three pitches), `mrNote1`-`mrNote9` (the nine going onto the frame: a soft mallet note
  each, a rising run C D E F G A B C D, the last one fuller), `mrRock` (the mirror rocking a hair on its stand: a small dry knock and creak), `mrWiggle`
  (the shark's happy wiggle: a little bubbly flutter going up), `mrFlick` (the shark's flick: a quick soft swish and a pat), `mrRustle` (the box's stars
  shifting: stiff paper rubbed, two soft taps), `mrCard` (a card tag swinging on its string: a soft flick of stiff paper), `mrTick` (a paper tag ticking
  against the gilt rail), `mrChime` (a light wood chime: two soft wooden bars a fifth apart), `mrBrush`/`mrBrush2` (a brush on paper: a dry scratch that
  starts, runs and lifts off), `mrTap` (ink set down on a tag: a soft papery tap), `mrWhoosh` (the shark darting: a short soft whoosh), `mrBoop` (its snout
  on the tag's corner: a soft papery boop), `mrPop` (both boys' bob: a round rubbery pop), `mrBloop2` (both sharks zipping up: two soft bloops a hair
  apart), `mrChord` (a soft mallet chord, C E G), `mrChirp` (the shark testing the mirror: a rising chirp, a sound and not a word), `mrTinkBoop` (snouts at
  the glass: a bright glass tink over a soft boop), `mrGiggle` (both boys laughing: a quick bouncing run of soft notes, no word). Levels as for book 6.
- Book 17, The Duck Pond (2026-12-13; `tools/make_ducks_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no
  sample library is used): `dkQuack`/`dkQuacks`/`dkQuackS` (a duckling's small quack: a short nasal voiced call through quick-moving formants -
  one, three of them, one far off and soft; a sound and not a word), `dkHop` (an apple hopping off cardboard: a light papery tick), `dkCrunch`
  (a duckling's bite into an apple: a crisp small crack, a few crunching grains), `dkTap1`-`dkTap6` (an apple tapping down on grass: a soft thud
  with a pluck on top, a step higher each), `dkThok` (apples settling in a cardboard box), `dkBoxThump` (a soft paper-box thump),
  `dkRustle` (leaves shivering: grains of high noise), `dkBonk` (an apple bonking on a tin
  colander: a bright tin ring over a dull knock), `dkLoop` (the shark's little loop: a bubbly swirl), `dkProud` (a proud nod: two soft plucks
  rising), `dkStroke` (a character brushed stroke by stroke: a dry soft scratch), `dkSwish` (the brushed character lifting off: an airy swish
  rising), `dkChok`/`dkChok2` (a character carved into a wooden sign: a short dry wood chok, the second higher), `dkKnock` (a sign's post
  knocking in the ground), `dkGlint` (a carved character catching the light: a tiny glassy shimmer), `dkCall` (the boy's call through cupped
  hands: a warm two-note hum, a step down - not a word), `dkPaddle1`-`dkPaddle3` (a duck's paddling stroke: a soft water push and a tiny
  bubble), `dkSigh` (a sleepy falling note), `dkTuck` (a soft ruffle of feathers), `dkTok` (2026-12-13: the tree apple bopping on the shark's
  plastic helmet: a hollow plastic tok). Levels as for book 6.
- Book 18, The Bug Band (2026-12-13; `tools/make_bugs_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample
  library is used): `bgChord` (the nine stars come: a soft chord of glassy mallet notes), `bgPlink1`-`bgPlink3` (each row of stars set down in a glass
  jar: a clear glass plink, a step higher each row), `bgDrums` (three little drums struck together: a stretched skin's sagging pitch, its round
  overtones, the stick's click), `bgTwink1`-`bgTwink4` (a sky star twinkles: a high glass plink; two rising, two resolving), `bgSwoop` (the shark's
  swoop: a short soft whoosh), `bgRise3` (three rising glass plinks), `bgBuzz` (a bee's wings: a soft buzz that swells and fades), `bgTap` (a bee
  landing on its drum: a soft drum tap), `bgClack` (two sticks clicked: a dry wooden clack), `bgPluck` (a grasshopper landing on a leaf: a soft
  pluck), `bgLow`/`bgMid`/`bgHigh` (the bugs' call: a low, a middle and a crisp drum hit), `bgAcorn`/`bgAcornA` (a stick on a hollow acorn cup: a
  woody knock; the accent fuller), `bgAll` (all of them together), `bgDrumL`/`bgDrumM`/`bgDrumH` (the ladybug's, the bee's and the snail's drums),
  `bgBoomL`/`bgBoomH` (a character landing in a wooden sign: the board's low knock over a drum's boom, low and higher), `bgPress` (all three
  strike and both signs answer). Levels as for book 6.
- Book 19, The Cake Shop (2026-12-13; `tools/make_cakes_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no
  sample library is used): `ckClack`/`ckClack2`/`ckClack3` (a brass till's key going down: its click, a short brass ring, the key's stop; three
  keys, the second lower), `ckDing` (the till's small bell), `ckCoins` (coins tipped into a hand: a soft pat, a few small coins chinking),
  `ckCrinkle` (a paper bag hugged: a dry crinkle), `ckSniffs` (a little shark's two quick sniffs), `ckChuckle` (a child's short warm chuckle:
  three breathy voiced pulses - a sound, not a word), `ckTap1`-`ckTap10` (an egg set down in a wicker basket: a light shell tok, the wicker's
  rustle, a soft mallet note a step higher each - counting), `ckCrack` (an egg cracked on a bowl's rim: the shell's splintering crack over a
  ceramic tink), `ckPlop` (a yolk on flour: a soft wet plop), `ckWicker` (two soft taps on the wicker), `ckShellTaps` (two dry shell taps on
  the bowl's rim), `ckPlonk` (a warm low mallet plonk), `ckScritch`/`ckScritch2` (a pen's nib on a card: a dry scritch; two, the second with
  a turn), `ckTink` (a soft brass tink), `ckStroke` (a brush stroke on plaster), `ckSwish` (a brushed character lifting off the wall),
  `ckCard`/`ckCard2` (a price card landing in its brass stand: a card's tap and the stand's tink, the second higher), `ckBell` (the shop
  bell: two small bells struck together). Levels as for book 6.
- Book 20, Ten Steps (2026-12-13; `tools/make_steps_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample
  library is used): `stNote1`-`stNote10` (a star rising into the sky: a glass note, a step up the scale for each), `stResolve` (the ten made: a
  bright glassy chord), `stFall` (the stars come down: a soft falling whoosh), `stStep1`-`stStep5` (a pair set down on its step: a soft tap on
  stone and a glass note, a step higher each pair), `stLanterns` (six lanterns light: the flames catching, a warm low chord), `stTing`/`stTing2`/
  `stDing` (a little brass bell: a light ting, ting-ting, a clear ding - its strike tone and inharmonic partials), `stCord` (a bell cord creaking
  taut: a rope's fibres grabbing), `stRing`/`stRing2` (the bell rings out; softer as it swings back), `stSteps` (a few small muffled steps behind
  a door), `stCreak`/`stCreakL` (a sign swinging on its iron hooks: the hook's squeak and the board, upper and lower), `stKnock` (a sign lifted
  and dropped: a wooden knock), `stBrush` (a brush stroke on a wall), `stSwish` (a character carried off the wall: a soft whoosh), `stCarveU`/
  `stCarveL` (a character carved into a wooden sign: a sharp chip and a solid knock, upper and lower), `stRings` (the hooks rattling in their
  eyes), `stKnockIn` (a knock heard through a door: dull, the highs gone). Levels as for book 6.
- Book 4, The Egg Nest (2026-12-14; `tools/make_nest_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample
  library is used): `nsClack1`/`nsClack2` (a stick landing on a wooden sign and rattling flat: the long one, the short one higher), `nsTock1`/
  `nsTock2` (a sign knocked on its post: tock, and lower), `nsFlutter` (leaves shaken loose), `nsSwim` (a shark sailing across: a soft long whoosh),
  `nsSun` (sunlight reaching down: a breath and two soft notes), `nsLog1`/`nsLog2` (a hollow log landed on, the second lower and fuller), `nsRedLeaf`
  (dry leaves drifting down), `nsYip` (a little fox's two happy chirps: a sound, not a word), `nsGrowl` (an empty tummy: a low bubbling gurgle that
  slides), `nsHup` (a small startled chirp), `nsLeaf1`-`nsLeaf3` (an apple rocking on its stem: leaves and the stem's creak, lower each time), `nsTip`
  (a wicker basket tipping: its creak), `nsApple1`-`nsApple9` (an apple landing in grass: a soft round knock, a mallet note a step higher each -
  counting), `nsHop` (an apple springing up), `nsCrunch`/`nsCrunch2` (teeth through an apple: the skin, the flesh tearing; the second smaller),
  `nsMunch` (two chews), `nsCore` (a core dropping in the grass), `nsGulp` (a swallow), `nsHic` (one small hiccup). Levels as for book 6.
- Book 5, The Old Ship (2026-12-14; `tools/make_ship_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample
  library is used): `spScrape` (a plank dragged up on one end), `spClunkS`/`spClunk` (a plank dropping back on another; both clapping like a lid),
  `spHamTap` (a hammer's light tap on a plank), `spThudS`/`spThud` (a hammer dropped on sand, small and heavy), `spWhoosh` (a plank turning in the
  air), `spKnock1`/`spKnock2` (a plank pressed onto a ship's hollow side, the second lower), `spTap1`-`spTap3` (a hammer driving a nail: tap, tap, TAP),
  `spScritch` (a crab's feet scuttling on sand), `spClick`/`spClick2` (a claw shut), `spSurf` (a lip of foam running up the sand and back),
  `spShell1`-`spShell9` (a shell set down on sand: a dry tick and a soft mallet note, three runs of three going up), `spNip` (a claw shut on a shell),
  `spClack1`-`spClack3` (click-clack and down on its feet, a small glad note, higher each time), `spFlap1`-`spFlap3` (a small flag snapping in the
  wind), `spRope` (a rope's fibres creaking), `spClink` (a line's ring catching on a rope), `spHaul` (a line hauled through its ring, hand over hand),
  `spSail1`/`spSail2` (a big cloth brought up short: a whump and a snap), `spSew1`-`spSew5` (a strip of cloth pulled tight: a small snap and a thread's
  plucked note), `spGust` (a gust going by), `spBillow1`/`spBillow2` (a flag filling and pulling its line). Levels as for book 6.
- Book 2, The Dark Cave (2026-12-14; `tools/make_cave_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no
  sample library is used): `cvTick`/`cvTap` (a chest's lid lifting against its latch and dropping shut: a wood tick, a dull tap), `cvCreakS`/
  `cvCreak` (a dry hinge: stick-slip grabs, small and long), `cvClack`/`cvClack2` (an iron latch knocked up and falling back: wood and iron,
  the second higher), `cvFuff` (a wick catching: a soft puff and the flame's breath), `cvStop` (the lid against its stop), `cvCrackle` (a small
  flame flickering), `cvGlad` (a little shark's glad hop: a round bubbly slide up - a sound, not a word), `cvSqueak1`-`cvSqueak3` (three little
  bats, each higher), `cvStar1`-`cvStar8` (a star set on the rock: a soft stone tap and a glass note; two runs of four), `cvWings` (three pairs
  of leathery wings), `cvNote1`-`cvNote4` (a pair of stars into its place: a glass note, rising), `cvChirp` (one small bat answers), `cvSpark`
  (a short fire crackle), `cvGlint1`-`cvGlint3` (a star glints: a small glass bell), `cvTongue` (a tongue of light running up the rock),
  `cvBurn` (a character burning in: dry crackle), `cvTone` (a rubbed glass: a tone that swells and rises), `cvMoon` (the moon clears the hills:
  the tone comes home, a glassy chord), `cvEmber` (the fire settles). Levels as for book 6.
- Book 3, The Lost Hat (2026-12-14; `tools/make_hat_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample
  library is used): `htBuzz1`/`htBuzz2`/`htBuzz3` (a beetle flying by: its wing beat, each a little higher and quicker), `htFlutter` (three beetles
  coming down onto the water: light wings slowing, three tiny taps), `htThwip` (a frog's tongue shot out: a quick wet rip of air and a sticky slap),
  `htGulp` (a swallow: a round low bloop that falls and rises), `htCroak` (a big fed frog's one deep croak: a throat's slow pulses), `htCreak`/
  `htCreak2` (a rope net creaking as it swings: the fibres letting go one after another; the second lower and longer), `htPop` (a knot giving: the
  cord's snap, the hemp's thud), `htWhoosh` (the helmet flung out), `htPlip` (its strap touching the water: one small plip), `htSplash` (the helmet into the pond: a slap, the hollow closing, drops falling
  back), `htBloop` (it comes up), `htSail` (a little wake: water parting, drops, going away), `htKnock` (its shell against the bank: hollow and
  soft), `htHop` (the little shark's glad hop: a breath of air and a small round note), `htPlonk` (a big ring on the water: a low stone plonk),
  `htTip`/`htTip2`/`htTip3` (something small landing on a stone in the water: a light high tip, each a step up), `htBigHop` (one huge hop: air),
  `htWhump` (it comes down hard on a stone: a deep thump, water thrown), `htSlosh` (the wave rocking the next stones). Levels as for book 6.
- Book 21, The Big Rock (2026-12-14; `tools/make_bigrock_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no
  sample library is used): `brSnore1`/`brSnore2`/`brSnore3` (a sleeper's snore, a slack throat fluttering on the breath, and the breath let out
  again; shorter each time, the third one catches twice), `brSnoreBig` (the last, huge one, that catches in the middle), `brRope` (a rope drawn
  taut: its fibres grabbing), `brThump1`/`brThump2` (two dull bumps from inside a rock), `brDown` (the rock comes down on the mud), `brWhoof` (a
  warm puff of breath), `brPlop1`-`brPlop3` (clods of mud into mud), `brLeaves` (three dry leaves coming down), `brFlurry` (a flurry of them),
  `brWhistle` (a wind getting up: a rising whistle), `brGust` (a gust of wind), `brPeel1`/`brPeel2` (a dry leaf peeling off or touching down),
  `brPat1`/`brPat2` (leaves pressed flat: two soft pats), `brSigh` (an old turtle's long warm sigh: a hum, not a word), `brPip`/`brPipS` (a toy
  car's horn; twice, far up the road), `brPuff` (a puff out of its tail pipe), `brCough` (its little engine coughs), `brRev` (it revs up),
  `brDrive` (it putters off, farther and farther), `brSqueak` (its springs), `brTick1`-`brTick3` (a stone chip jumping off a rock), `brKnock1`-
  `brKnock3` (a chisel on rock), `brRoll` (a stroke of road paint rolled on). Levels as for book 6.
- Book 22, The Castle Gate (2026-12-14; `tools/make_castle_sfx.py`, self-made from numbers by small physical models, CC0; no recording and no sample
  library is used): `ctBawk`/`ctBok2` (a hen's call: a buzzy voice through two quick-moving formants - a surprised "ba-wk", two quick boks; sounds and not words), `ctSeed1`-`ctSeed7` (a striped seed ticking down on paving: a small hollow woody tick, a hair higher each - counting),
  `ctSeedL` (the same on the hen's stone ledge), `ctToss` (a handful of seeds out of a cloth bag), `ctPeck` (a beak on stone and the husk cracking),
  `ctGulp` (a small swallow), `ctFlap` (an eager hop: wing beats and a bok), `ctFeet` (her feet back on the ledge), `ctTick`/`ctTack`/`ctTock` (clicks
  inside a brass padlock, each a step lower and deeper), `ctKnock1`-`ctKnock3` (three knocks inside it, each bigger), `ctKaChak` (the bolt lets go and the
  shackle springs: two brass clacks and a spring's shiver), `ctScrape` (the hook over a wooden beam), `ctFall` (a heavy thing falling: a low rush of
  air), `ctClang`/`ctClang2`/`ctRock` (the lock on the paving: a solid brass clang over a stone thud; its bounce; it rocks, a last ring), `ctSquawk`
  (the hen jumps: one squawk, no louder than a duck's quack, and wing beats), `ctClickUp`/`ctClickDown` (two stone clicks going up, two going down), `ctLatch`/`ctGateDrop` (a latch
  lets go and the gate jerks; it drops back), `ctStone1`-`ctStone3` (a stone set into its groove), `ctSetKai`/`ctSetGuan` (the last stone of each
  character, the second lower), `ctFin` (the shark draws back through the air), `ctThunk` (a stone button going in: ka-thunk), `ctChain1`-`ctChain3` (a
  chain runs and the gate is caught by its ratchet, higher each time), `ctHop` (the little dragon hops: a soft rising chirp, no word). Levels as for book 6.
