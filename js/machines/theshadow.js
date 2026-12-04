  /* ─── THE SHADOW (BALLY 1994) ────────────────────────────── */
MACHINES['theshadow'] = {
    name: "The Shadow",  sub: "1994 · Bally · WPC-S (DCS)",
    tagline: "Left orbit → upper loop combo with no ceiling · Phurba diverter buttons · six Scenes · Shadow and Khan multiballs · Battlefield mini-playfield · Final Battle for a billion",
    image: "images/the-shadow.webp",
    difficulty: "Medium-Hard", diffClass: "diff-medium-hard", era: "DMD",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Points:</strong> the <strong>left orbit → upper loop</strong> Two-way combo (10M, +3M every time, no limit). <strong>Progress:</strong> play all six Scenes, Shadow and Khan multiballs and beat Khan on the Battlefield to light <strong>Final Battle</strong>.",
      steps: [
        { title: "The combo",
          body: "Shoot the <strong>left orbit</strong>; it feeds the <strong>upper right flipper</strong>. Shoot the <strong>upper loop</strong> straight away (an early flip). Every success adds 3M to the next one; consecutive upper loops also score." },
        { title: "Scenes and multiballs",
          body: "The <strong>right saucer</strong> starts Scenes. Scene points go into your bonus, so don't tilt. Lock 3 balls at the <strong>Sanctum Wall</strong> for Shadow Multiball (upper loop jackpots, 5 → Super at the Khan saucer). Spell KHAN in the lanes for Khan Multiball at the <strong>left saucer</strong>." },
        { title: "Blue buttons",
          body: "The blue <strong>Phurba</strong> buttons flip each ramp's diverter. Use them for Vengeance (make both sides of both ramps) and to send ramps to the flipper you want." },
      ],
      shots: [
        { name: "Left orbit → upper loop", why: "The big combo; Super Loops." },
        { name: "Sanctum Wall", why: "Locks for Shadow Multiball." },
        { name: "Right saucer", why: "Scenes, Who Knows, Final Battle." },
      ],
      avoid: [
        "Missed left-ramp shots (very close to the flippers) rebound into a fast center drain.",
        "Tilting after Scenes: their points are paid in bonus.",
      ],
      target: "Milestones (estimates): a multiball and a few Scenes = baseline. Both multiballs and a 30M+ combo = good. Final Battle = great.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Bally (Midway)" },
        { label: "Year",         value: "1994 (November)" },
        { label: "Design",       value: "Brian Eddy" },
        { label: "Software",     value: "Brian Eddy, Mike Boon" },
        { label: "Art",          value: "Doug Watson" },
        { label: "Sound",        value: "Dan Forden" },
        { label: "Platform",     value: "WPC-S (DCS sound)" },
        { label: "Production",   value: "4,247" },
      ],
      theme: "The 1994 film: Lamont Cranston as the Shadow against Shiwan Khan, with a Battlefield mini-playfield and Phurba dagger diverters.",
      features: [
        { name: "Two-way combo", desc: "Left orbit → upper loop: 10M, +3M each time, no limit. Shadow Loops (consecutive upper loops) build too; 5 in a row = 40M." },
        { name: "Scenes", desc: "Six modes from the right saucer (or the Khan saucer when Khan isn't lit): Punish the Guilty, Farley Claymore, Duel of Wills (video), Beryllium Sphere, Escape Underwater Doom, Discover Hotel Monolith (2-ball). Paid in bonus." },
        { name: "Shadow Multiball", desc: "Lock 3 at the Sanctum Wall. Upper loop = 20M jackpot; relocked balls make it double or triple. 5 jackpots light a 100M Super at the Khan saucer." },
        { name: "Khan Multiball", desc: "Spell KHAN in the lanes, shoot the Khan saucer. Five sunflower shots = jackpots; Super on a Battlefield target." },
        { name: "The Battlefield", desc: "Drop the Battle target, shoot the popper, and use the paddle to make the shown number of hits, then shoot through the back to beat Khan." },
        { name: "Vengeance", desc: "Make both sides of both ramps (diverters) to start; relight all four in 20 s for 50M. Done as a four-way combo: Super Vengeance." },
        { name: "Mongol", desc: "Six targets start a Mongol hurry-up on the orbits and light Who Knows." },
      ],
      scoring: [
        { key: "Two-way combo",   val: "10M, +3M each" },
        { key: "Final Battle",    val: "1 billion for all 27 targets" },
        { key: "Shadow Super Jackpot", val: "100M (double with a relock)" },
        { key: "Skill shot",      val: "10M (+5M, max 40M) or an award" },
        { key: "Super Loops",     val: "20M per orbit for the rest of the ball after 20 loops" },
      ],
      rules: [
        "Skill shot: the plunge feeds the right flipper; make the left ramp in about 5 s. Left diverter picks points or an award (Mongol, Vengeance, lock, Khan, bonus X).",
        "Final Battle: all six Scenes, both multiballs and Khan beaten. 5 balls, 30 s ball save; hit all 27 targets for a billion.",
        "Orbit count: every fourth loop is a destination award; after 20, Super Loops for the rest of the ball.",
        "Extra balls (Battlefield, Shadow Loops) can't be set to points.",
      ],
      benchmarks: [
        { score: "Final Battle (estimate)",          label: "Great game" },
        { score: "Both multiballs, a 30M+ combo",    label: "Good game" },
        { score: "A multiball and a few Scenes",     label: "Baseline" },
      ],
      resources: [
        { name: "Rules (The Pinball Primer)", url: "https://pinballprimer.github.io/shadow_G4jPX.html", icon: "📖" },
        { name: "Rulesheet (pinball.org archive)", url: "https://web.archive.org/web/2020/http://www.pinball.org/rules/shadow.html", icon: "📄" },
        { name: "Pinside Game Page", url: "https://pinside.com/pinball/machine/shadow", icon: "🕹️" },
      ],
    },

    strategy: {
      skillShot: "The plunger feeds the right flipper: shoot the left ramp within about 5 seconds. Set the left diverter (blue button) first: one side gives points (10M, +5M up to 40M), the other an award such as Light Lock or Light Khan.",
      multiball: [
        { name: "Shadow Multiball", locks: "Sanctum Wall; later locks need Wall hits first.", start: "Third lock.", jackpots: "Upper loop 20M; relock at a saucer for 40M/60M. Five jackpots → 100M Super at the Khan saucer.", tip: "Balls feed the upper flipper: loop it." },
        { name: "Khan Multiball", locks: "Spell KHAN in the lanes (lane change).", start: "Khan saucer under the left ramp.", jackpots: "Five sunflower shots (20M+); Super on a Battlefield target.", tip: "Relock balls, then go to the Battlefield with one." },
        { name: "Final Battle", locks: "All Scenes, both multiballs, Khan beaten.", start: "Right saucer.", jackpots: "27 targets × 10M; all of them = 1 billion.", tip: "Go to the Battlefield first while ball save runs." },
      ],
      goal: "<strong>Loop the left orbit → upper loop combo; collect Scenes and multiballs on the way to Final Battle.</strong>",
      phases: [
        { num: "Phase 1", title: "Combo", body: "Left orbit, then an early upper loop; repeat." },
        { num: "Phase 2", title: "Scenes and locks", body: "Right saucer for Scenes; Sanctum Wall locks." },
        { num: "Phase 3", title: "Final Battle", body: "Khan Multiball, the Battlefield, then the right saucer." },
      ],
      safeShots: [
        { name: "Left orbit", desc: "Feeds the upper flipper: the combo setup." },
        { name: "Right saucer", desc: "Holds the ball and starts Scenes." },
      ],
      avoidShots: [
        { name: "Sanctum Wall and Battle target", desc: "Rebounds can go straight down the middle." },
      ],
      tips: [
        { head: "Early upper flip", body: "The upper loop is an early shot on the upper flipper: practise the timing, it is the game's best scoring." },
        { head: "Mongol hurry-up", body: "Pull the gun trigger to cash 3M only if you're about to drain or the hurry-up is timing out." },
        { head: "Super Vengeance", body: "Make the four ramp sides as a four-way combo for 10M ramps and a 100M finish." },
      ],
      mistakes: [
        "Tilting on a ball where you played Scenes: you lose their points.",
        "Forgetting the blue diverter buttons during Vengeance.",
      ],
    },

    hotspots: [
      { x: 15,  y: 48,  type: "key",   label: "LO", name: "Left Orbit", body: "Feeds the upper flipper: combo." },
      { x: 86,  y: 55,  type: "info",  label: "UF", name: "Upper Right Flipper", body: "Upper loop shot." },
      { x: 46,  y: 44,  type: "key",   label: "UL", name: "Upper Loop", body: "Combo; Shadow jackpots; Shadow Loops." },
      { x: 35,  y: 57,  type: "key",   label: "LR", name: "Left Ramp", body: "Skill shot; Vengeance; diverter." },
      { x: 55,  y: 30,  type: "key",   label: "SW", name: "Sanctum Wall", body: "Locks for Shadow Multiball." },
      { x: 67,  y: 40,  type: "key",   label: "RR", name: "Right Ramp", body: "Vengeance; diverter." },
      { x: 78,  y: 38,  type: "key",   label: "SS", name: "Right Saucer (Start Scene)", body: "Scenes; Who Knows; Final Battle." },
      { x: 89,  y: 44,  type: "info",  label: "RO", name: "Right Orbit (approx.)", body: "Loops; Mongol hurry-up." },
      { x: 41,  y: 47,  type: "info",  label: "KS", name: "Khan Saucer", body: "Khan Multiball; Scenes." },
      { x: 17,  y: 18,  type: "info",  label: "BF", name: "The Battlefield", body: "Beat Khan with the paddle." },
      { x: 43,  y: 30,  type: "info",  label: "BT", name: "Battle Drop Target", body: "Opens the popper to the Battlefield." },
      { x: 18,  y: 63,  type: "info",  label: "MG", name: "Mongol Targets", body: "Mongol hurry-up; Who Knows." },
      { x: 50,  y: 70,  type: "info",  label: "SC", name: "Scene Inserts", body: "Six Scenes toward Final Battle." },
      { x: 8,   y: 75,  type: "avoid", label: "!",  name: "Left Outlane", body: "KHAN lanes." },
      { x: 83,  y: 75,  type: "avoid", label: "!",  name: "Right Outlane", body: "KHAN lanes." },
    ],
  };
