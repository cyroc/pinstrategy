  /* ─── SONIC THE HEDGEHOG (JJP 2026) ──────────────────────── */
MACHINES['sonic'] = {
    name: "Sonic the Hedgehog",  sub: "2026 · Jersey Jack Pinball · Arcade Edition · code 0.960",
    tagline: "Run seven zones to the Goal Ring, then fight Eggman on the lab upper playfield · Chaos Emerald and Sonic Heroes multiballs · Bash Dash · rings · Casino Night and Boss Rush",
    image: "images/sonic.webp",
    difficulty: "Hard", diffClass: "diff-hard", era: "Modern",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Clear zones and beat Eggman.</strong> Pick a zone with the action button before plunging, make lit shots to reach checkpoints, then the <strong>Goal Ring</strong> (center ramp 2×, lab jump ramp 3×). The <strong>Boss Battle</strong> follows: center or left ramp to the lab, hit <strong>Eggman</strong>.",
      steps: [
        { title: "Zones",
          body: "Each zone shows 1×, 2× and 3× shots; the 3× expert shots are on the lab upper playfield. Faster zones, expert shots, rings and emeralds give a better rank. Boss rewards include Casino Night (boss 2) and Boss Rush (boss 4)." },
        { title: "Multiballs",
          body: "<strong>Chaos Emerald:</strong> shoot the inline drop targets near the right ramp (1 lock first, up to 3). Collect emeralds in multiball; each gives a perk. <strong>Sonic Heroes:</strong> complete a team at the HERO lanes (lane change with the flippers), then the <strong>left standup</strong>." },
        { title: "Bash Dash",
          body: "In any multiball, the <strong>left standup</strong> holds the ball: keep hitting it to raise the jackpot multiplier (from 2×) for 10 seconds. Combine it with Sonic Heroes supers." },
      ],
      shots: [
        { name: "Center ramp", why: "Goal Ring, lab entry, Master Emerald." },
        { name: "Lockup drops", why: "Chaos Emerald MB; Casino Night and Boss Rush." },
        { name: "Left standup", why: "Sonic Heroes; Bash Dash." },
      ],
      avoid: [
        "Letting the 20-second ball 1 skill shot expire: plunge, then center or left ramp to the lab and hit Eggman (5M+ and 2× boss scoring on ball 1).",
        "Tilting: you lose half the ball's rings.",
      ],
      target: "Milestones (estimates): one zone and boss beaten = baseline. Two bosses and both multiballs = good. Casino Night or Boss Rush = great. Code is still early: rules may change.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Jersey Jack Pinball" },
        { label: "Year",         value: "2026 (June)" },
        { label: "Design",       value: "Steve Ritchie" },
        { label: "Software",     value: "Bill Grupp (lead), Taylor Snyder, Duncan Brown" },
        { label: "Art",          value: "Darryl Young" },
        { label: "Sound",        value: "Pierce Colbert; additions by Slash and Jun Senoue" },
        { label: "Editions",     value: "Arcade Edition (shown), Special Edition, Collector's Edition" },
        { label: "Code",         value: "0.960 (October 2026); Master Emerald (0.94), Casino Night (0.95) and Boss Rush (0.96) are in; Super Sonic is not" },
      ],
      theme: "Sonic Generations-style Modern Sonic zones: race to each Goal Ring, collect rings and Chaos Emeralds and stop Dr. Eggman.",
      features: [
        { name: "Zones", desc: "Green Hill, Chemical Plant, Rooftop Run, City Escape, Speed Highway, Sky Sanctuary, Seaside Hill; most have 6 checkpoints." },
        { name: "Boss Battles", desc: "Hit Eggman's mech on the lab upper playfield for a falling hurry-up. Later bosses need lab shots to lower him and add flipper tricks (no-hold, reversed)." },
        { name: "Chaos Emerald Multiball", desc: "Inline 3-bank drop target lockup. Emeralds 1–7 in multiball, each a perk; they also add 15 s each to Chaos Control." },
        { name: "Sonic Heroes Multiball", desc: "Four teams of three heroes from the HERO lanes; start at the left standup. More teams before starting = multiplied supers." },
        { name: "Feature modes", desc: "Master Emerald Mission (upper playfield shots, center ramp), Casino Night (bosses 2, 7, 10), Boss Rush (bosses 4, 9, 12). Super Sonic (all 7 emeralds) was not implemented: it scores 100M." },
        { name: "Rings", desc: "Light at inlanes or orbits, collect with combos; 50 light the kickback, 100 light the extra ball." },
        { name: "Spin Dash", desc: "5 right ramps: hold the ball on the magnet loop and release in the green window." },
      ],
      scoring: [
        { key: "Ball 1 skill shot", val: "Hurry-up from 5M; 2× boss scoring on ball 1" },
        { key: "Boss 6 / 8 / 14",   val: "50M / 75M / 100M" },
        { key: "Casino Night finish", val: "100M final jackpot plus the prize bank" },
        { key: "Extra ball (if disabled)", val: "10M instead" },
      ],
      rules: [
        "Ball 1: plunge, center or left ramp to the lab, hit Eggman within 20 s.",
        "Later balls: lock in an award (Chao, Bonus X, Checkpoint, Award Hero, Rings), then a white shot on the right; the roving pink shot is the super skill shot. Short plunge uses the left side.",
        "Only one multiball at a time; they stack with a zone until the Goal Ring.",
        "Chaos Control: the action button freezes timers for 15 s per emerald.",
        "Tails hurry-up: 50 lab spinner spins light the left inlane.",
        "Code 0.960: Super Sonic not yet implemented; tournament settings (0.94) can change the center drop target and Sonic Heroes qualifying.",
      ],
      benchmarks: [
        { score: "Casino Night or Boss Rush (estimate)", label: "Great game" },
        { score: "Two bosses and both multiballs",       label: "Good game" },
        { score: "One zone and boss beaten",             label: "Baseline" },
      ],
      resources: [
        { name: "Rulesheet (Tilt Forums wiki, code 0.94)", url: "https://pinballrulesheets.com/jersey-jack/sonic-the-hedgehog.html", icon: "📖" },
        { name: "Jersey Jack Game Page", url: "https://jerseyjackpinball.com/pages/sonic-the-hedgehog", icon: "🌐" },
      ],
    },

    strategy: {
      skillShot: "Ball 1: center or left ramp to the lab, then hit Eggman within 20 seconds. Later balls: choose Checkpoint or Award Hero and hit a white shot on the right (pink roving shot = super).",
      multiball: [
        { name: "Chaos Emerald", locks: "Inline drop targets near the right ramp.", start: "1 lock first, then 2, then 3.", jackpots: "Orbits and ramps (lab 2×); emeralds mostly at the lockup (two on the lab ramps).", tip: "Emeralds beat jackpots: they last all game." },
        { name: "Sonic Heroes", locks: "Complete a team at the HERO lanes.", start: "Left standup.", jackpots: "Team shots; supers at the left standup.", tip: "Delay with the action button to add teams, then Bash Dash the supers." },
      ],
      goal: "<strong>Zone → Goal Ring → Eggman; emeralds and heroes on the side.</strong>",
      phases: [
        { num: "Phase 1", title: "First zone", body: "Ball 1 skill shot, then lit 1× and 2× shots." },
        { num: "Phase 2", title: "Multiballs", body: "Chaos Emerald and Sonic Heroes with Bash Dash." },
        { num: "Phase 3", title: "Features", body: "Casino Night, Boss Rush, Master Emerald." },
      ],
      safeShots: [
        { name: "Center ramp", desc: "Goal Ring and lab entry." },
        { name: "Orbits", desc: "Advance Chao and rings." },
      ],
      avoidShots: [
        { name: "Right outlane", desc: "Also costs rings." },
      ],
      tips: [
        { head: "Expert shots", body: "Lab 3× shots raise the zone rank and points; take them when you reach the lab anyway." },
        { head: "Chaos Control", body: "Freeze the zone or boss timer when the run is going well." },
        { head: "Kickback", body: "50 rings light it; it fires toward the battle zone targets." },
        { head: "Competition", body: "Extra balls score 10M when disabled; don't detour for them." },
      ],
      mistakes: [
        "Missing the ball 1 lab skill shot (hit Eggman within 20 s).",
        "Starting Sonic Heroes with one team when a second is close.",
      ],
    },

    hotspots: [
      { x: 56,  y: 15,  type: "key",   label: "EG", name: "Eggman (Lab Upper Playfield)", body: "Boss battles; ball 1 skill shot." },
      { x: 50,  y: 32,  type: "key",   label: "CR", name: "Center Ramp (approx.)", body: "Goal Ring; lab entry; Master Emerald." },
      { x: 28,  y: 34,  type: "info",  label: "LR", name: "Left Ramp (approx.)", body: "Lab entry; Team Dark." },
      { x: 61,  y: 32,  type: "key",   label: "LK", name: "Lockup Drop Targets (approx.)", body: "Chaos Emerald MB; feature modes." },
      { x: 70,  y: 34,  type: "info",  label: "RR", name: "Right Ramp (approx.)", body: "Spin Dash; Team Sonic." },
      { x: 18,  y: 33,  type: "info",  label: "LO", name: "Left Orbit (approx.)", body: "Advance Chao; Team Chaotix." },
      { x: 80,  y: 35,  type: "info",  label: "RO", name: "Right Orbit (approx.)", body: "Advance Chao; Team Rose." },
      { x: 11,  y: 40,  type: "key",   label: "BD", name: "Left Standup (Bash Dash captive ball)", body: "Sonic Heroes; Bash Dash." },
      { x: 37,  y: 31,  type: "info",  label: "UF", name: "Lab Flippers", body: "Upper playfield shots (3×)." },
      { x: 10,  y: 56,  type: "info",  label: "CH", name: "Chao Target (approx.)", body: "Advance Chao at the orbits." },
      { x: 82,  y: 51,  type: "info",  label: "FF", name: "Find Froggy Target (approx.)", body: "Mystery after checkpoints." },
      { x: 45,  y: 24,  type: "info",  label: "BZ", name: "Battle Zone (approx.)", body: "Badnik targets and magnet around the center ramp." },
      { x: 14,  y: 66,  type: "info",  label: "HE", name: "HERO Lanes", body: "H-E left, R-O right; heroes for Sonic Heroes MB." },
      { x: 7,   y: 71,  type: "safe",  label: "KB", name: "Left Outlane Kickback", body: "Lit by rings (50, then +25)." },
      { x: 82,  y: 68,  type: "avoid", label: "RO2", name: "Right Outlane", body: "Drains also cost rings." },
    ],
  };
