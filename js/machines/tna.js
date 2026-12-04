  /* ─── TOTAL NUCLEAR ANNIHILATION (SPOOKY 2017) ───────────── */
MACHINES['tna'] = {
    name: "Total Nuclear Annihilation",  sub: "2017 · Spooky Pinball · code 1.6",
    tagline: "Destroy nine reactors: complete the keypad, overheat the core, hit the lit Destroy targets · two-ball lock and cascading drop-target jackpots · SAVE lane drain saves · fast and brutal",
    image: "images/total-nuclear-annihilation.webp",
    difficulty: "Hard", diffClass: "diff-hard", era: "Modern",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Destroy reactors, ideally during multiball.</strong> Each reactor: fill the <strong>keypad</strong> (center 3-bank) → <strong>left scoop</strong> starts it → <strong>overheat</strong> it in the upper chamber → hit the flashing <strong>Destroy</strong> targets. Destroying scores the Reactor Value × balls in play.",
      steps: [
        { title: "Start a reactor",
          body: "Hit the <strong>center 3-bank</strong> until the grid is all lit, then shoot the <strong>left scoop</strong>. These targets are dangerous: shoot them with ball save or during multiball." },
        { title: "Overheat and destroy",
          body: "Lit <strong>orbits</strong> and the <strong>left spinner</strong> feed the upper chamber; switches there raise the display to 100%. Then hit the flashing targets: 1 for reactor 1, up to all 7 (<strong>RAD</strong>, both <strong>Destroy</strong> targets, pop bumper ×2). Hit chamber targets <strong>1-2-3</strong> in order first to max the value." },
        { title: "Multiball",
          body: "Hit the drop target in the <strong>lock lane</strong> to lock (twice), then hit the front target to release a 3-ball multiball. Jackpots: front, middle, back drop, then the <strong>scoop behind them</strong> (5×, adds a ball). The rearmost drop rises again every 5 s without a jackpot." },
      ],
      shots: [
        { name: "Lock lane", why: "Locks, jackpots, add-a-ball; backhand it from the right flipper." },
        { name: "Left scoop", why: "Start Reactor, Mystery." },
        { name: "Lit orbit", why: "Into the reactor chamber." },
      ],
      avoid: [
        "The keypad 3-bank without ball save: rebounds go down the middle.",
        "A failed skill-shot plunge: the game auto-plunges at full power.",
      ],
      target: "Milestones (estimates): two reactors = baseline. Four reactors with a multiball destroy = good. Six or more = great.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Spooky Pinball" },
        { label: "Year",         value: "2017 (January)" },
        { label: "Design",       value: "Scott Danesi" },
        { label: "Software",     value: "Scott Danesi" },
        { label: "Platform",     value: "P3-ROC (Multimorphic)" },
        { label: "Code",         value: "1.6 (Dec 2025)" },
      ],
      theme: "An 80s-synthwave nuclear meltdown: overheat and destroy nine reactors.",
      features: [
        { name: "Reactors", desc: "Nine in order; progress carries between balls. Keypad (center 3-bank) → left scoop → overheat (upper chamber, spinner) → hit the lit Destroy targets (1 for reactor 1, up to 7)." },
        { name: "Reactor Value", desc: "Grows with chamber switches and spins; 1-2-3 in order maxes it (3× base). Destroy scores it × balls in play." },
        { name: "Reactor Jackpot", desc: "During a running reactor, refill the keypad grid: half the Reactor Value." },
        { name: "Lock and multiball", desc: "Lock lane drop targets: two locks, then the front target releases 3 balls. Jackpots 1×/2×/3× on the drops, 5× in the scoop behind (adds a ball). Lock stealing works in multiplayer." },
        { name: "Drain Saves (SAVE lanes)", desc: "Light 3 of S-A-V-E; the fourth flashes. A drain down the flashing lane is saved. Up to 6 stack; 10K each at end of ball." },
        { name: "Mystery", desc: "Spell RAD, then the left scoop: ball save, keypad, locks, lane save, Super Spinner, bonus X, tilt warning (points too, except in the 1.6 Tournament Mode, which also fixes the award order)." },
      ],
      scoring: [
        { key: "Destroy reactor",   val: "Reactor Value × balls in play" },
        { key: "Reactor Value",     val: "25K base, +12.5K per reactor; max 3×" },
        { key: "Jackpot",           val: "5K base, scaled by reactor; × balls × 1/2/3/5" },
        { key: "Reactor Jackpot",   val: "½ the Reactor Value (older wiki: 25%)" },
        { key: "Hands-free skill shot", val: "Lights a drain save + Start Reactor" },
      ],
      rules: [
        "Skill shot: one CORE lane is lit; leave the flippers alone after plunging for the Hands-Free version. Secret skill shot: full plunge, then flip straight into the lock lane.",
        "Reactors 1–3 light both orbits; from reactor 4 only one (slings and pop toggle it) and progress decays when idle.",
        "Code 1.6: a second multiball in the same reactor pays 55% jackpots, a third 10%; destroying a reactor restores them.",
        "Destroying all nine ends the game with the Total Nuclear Annihilation bonus (collected again per remaining ball).",
        "Starting reactors 3 and 6 (the Overheat phase) awards an extra ball (disable extra balls for competition).",
      ],
      benchmarks: [
        { score: "Six or more reactors (estimate)",        label: "Great game" },
        { score: "Four reactors, one destroyed in multiball", label: "Good game" },
        { score: "Two reactors",                            label: "Baseline" },
      ],
      resources: [
        { name: "Rules (The Pinball Primer)", url: "https://pinballprimer.github.io/tna_GRD79.html", icon: "📖" },
        { name: "Rulesheet (Tilt Forums wiki)", url: "https://pinballrulesheets.com/spooky/total-nuclear-annihilation-rulesheet.html", icon: "📄" },
        { name: "Pinside Game Page", url: "https://pinside.com/pinball/machine/total-nuclear-annihilation", icon: "🕹️" },
      ],
    },

    strategy: {
      skillShot: "One CORE lane is lit; set it with the flippers before plunging and don't touch them after (Hands-Free: lights a drain save and Start Reactor). A short plunge to the right flipper sets up the lock lane; a failed plunge is auto-plunged hard.",
      multiball: [
        { name: "Multiball", locks: "Lock lane drop targets: two locks.", start: "Hit the front target with two locked.", jackpots: "Front 1×, middle 2×, back 3×, scoop behind 5× (adds a ball). Targets rise every 5 s without a jackpot.", tip: "Shoot the lock lane right away for a quick Super Jackpot and add-a-ball; finish the keypad and destroy a reactor while balls are multiplying." },
      ],
      goal: "<strong>Keypad → scoop → overheat → destroy, saving the destroy for multiball.</strong>",
      phases: [
        { num: "Phase 1", title: "Locks", body: "Lock two balls early. After a multiball, relight by clearing the drops and shooting the scoop behind them." },
        { num: "Phase 2", title: "Reactor", body: "Keypad with ball save, start it, overheat through the orbits." },
        { num: "Phase 3", title: "Destroy in multiball", body: "Max the value with 1-2-3, then destroy with 3 balls in play." },
      ],
      safeShots: [
        { name: "Lock lane backhand", desc: "From the right flipper: safer than from the left." },
        { name: "Lit orbit", desc: "Gates close and the ball drops into the chamber." },
      ],
      avoidShots: [
        { name: "Keypad 3-bank", desc: "Fast rebounds to the center drain or an outlane." },
        { name: "Left scoop", desc: "Kicks out fast toward the flippers." },
      ],
      tips: [
        { head: "Use ball saves", body: "Ball save is given at ball start, at multiball and after each destroy: that is when to hit the keypad and Destroy targets." },
        { head: "Stack drain saves", body: "Lane change to complete SAVE; unused saves carry over between balls by default." },
        { head: "Restore jackpots", body: "On 1.6 code, destroy a reactor between multiballs to bring jackpots back to full value." },
      ],
      mistakes: [
        "Destroying a big reactor in single-ball play: wait for multiball if you can.",
        "Touching the flippers after plunging when you wanted the Hands-Free skill shot.",
      ],
    },

    hotspots: [
      { x: 50,  y: 8,   type: "info",  label: "CO", name: "CORE Rollovers", body: "Skill shot; bonus X." },
      { x: 35,  y: 22,  type: "key",   label: "RC", name: "Reactor Chamber", body: "Overheat the reactor." },
      { x: 67.5, y: 18,  type: "key",   label: "1",  name: "1-2-3 Targets", body: "In order: max Reactor Value." },
      { x: 12,  y: 39,  type: "key",   label: "LO", name: "Left Orbit", body: "Into the chamber when lit." },
      { x: 11,  y: 34.5, type: "info",  label: "SP", name: "Left Spinner", body: "Overheat; Super Spinner." },
      { x: 85,  y: 42,  type: "key",   label: "RO", name: "Right Orbit", body: "Into the chamber when lit." },
      { x: 49,  y: 41,  type: "key",   label: "KP", name: "Keypad 3-Bank", body: "Start Reactor; Reactor Jackpot." },
      { x: 33,  y: 40.5, type: "key",   label: "SC", name: "Left Scoop", body: "Start Reactor; Mystery." },
      { x: 67,  y: 41,  type: "key",   label: "LK", name: "Lock Lane", body: "Locks; jackpots; scoop behind = 5×." },
      { x: 14.5, y: 62,  type: "info",  label: "RD", name: "RAD Targets", body: "Mystery; Destroy targets." },
      { x: 24,  y: 41,  type: "info",  label: "D",  name: "Left Destroy Target", body: "Destroy the reactor." },
      { x: 75.5, y: 43.5, type: "info",  label: "D",  name: "Right Destroy Target", body: "Destroy the reactor." },
      { x: 84,  y: 60,  type: "info",  label: "PB", name: "Pop Bumper", body: "Can count as two Destroy targets." },
      { x: 50,  y: 62,  type: "info",  label: "9",  name: "Reactor Progress (1–9)", body: "Destroy all nine to end the game." },
      { x: 7,   y: 75,  type: "avoid", label: "S",  name: "Left Outlane (S)", body: "Saved when flashing." },
      { x: 84,  y: 76,  type: "avoid", label: "E",  name: "Right Outlane (E)", body: "Saved when flashing." },
    ],
  };
