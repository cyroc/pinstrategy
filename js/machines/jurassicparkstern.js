  /* ─── JURASSIC PARK PRO (STERN 2019) ─────────────────────── */
MACHINES['jurassicparkstern'] = {
    name: "Jurassic Park (Stern)",  sub: "2019 · Stern · Pro · code 1.16",
    tagline: "Spell MAP and travel the Paddocks: rescue staff, set the trap, capture the dinosaur · spinning truck · T-Rex Events · Chaos and Raptor multiballs · Smart Missile · Fossils · Escape Nublar",
    image: "images/jurassic-park-stern.webp",
    difficulty: "Medium", diffClass: "diff-medium", era: "Modern",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Paddocks drive the game:</strong> spell <strong>MAP</strong> (white arrows), enter a Paddock at the <strong>left ramp</strong>, make the red <strong>Rescue</strong> shots, hit a <strong>Set Trap</strong> target, then the flashing shot to <strong>capture</strong> the dinosaur. Each capture gives points and a perk for the rest of the game.",
      steps: [
        { title: "Paddocks",
          body: "Rescues before the dinosaur (green arrow) reaches them. Turn the <strong>truck</strong> to choose the left or right path; the middle path holds Super Predators (bonus X; T-Rex adds an extra ball, void in competition)." },
        { title: "Multiballs",
          body: "<strong>T-Rex:</strong> spell T-REX at the truck, then the left ramp; only Feed T-Rex becomes a 2-ball multiball (in competition it may not come first). <strong>Chaos:</strong> spell CHAOS in order (twice after the first), then the <strong>pops target</strong>. <strong>Raptor Tri-Ball:</strong> raptor pen targets, capture, then break the fence with the <strong>dead-end lane</strong>." },
        { title: "Extras",
          body: "Rescues light an inlane: <strong>Smart Missile</strong> (left; choose an award, shoot the pops target) or Super Spinner (right); the truck swaps them. Purple targets → <strong>Supply Drop</strong>, which lights the 2× target (45 s). Four <strong>right ramps</strong> start Pteranodon Attack." },
      ],
      shots: [
        { name: "Left ramp", why: "Paddocks, T-Rex Events, wizard modes." },
        { name: "Truck", why: "T-REX letters; picks your path." },
        { name: "Pops target", why: "Chaos Multiball, Smart Missile, Amber." },
      ],
      avoid: [
        "Letting all staff get injured: the dinosaur escapes and you lose the capture.",
        "Wasting Smart Missile: pick the award before the 3-second timer ends.",
      ],
      target: "Milestones (estimates): two captures and a multiball = baseline. Four captures and a Control Room mode = good. A mini-wizard mode = great.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Stern Pinball" },
        { label: "Year",         value: "2019 (July)" },
        { label: "Design",       value: "Keith Elwin" },
        { label: "Software",     value: "Rick Naegele, Keith Elwin" },
        { label: "Mechanics",    value: "Harrison Drake" },
        { label: "Art",          value: "Jonathan Bergeron" },
        { label: "Platform",     value: "Spike 2" },
        { label: "Code",         value: "1.16" },
      ],
      theme: "After the film: Nedry's virus has the park in chaos. Rescue the staff, recapture the dinosaurs and escape Isla Nublar.",
      features: [
        { name: "Paddocks", desc: "MAP lights the left ramp. Each Paddock: Rescues, Set Trap (later also the Helipad), capture. Perks last all game (e.g. 2× bounties, longer timers, easier loop awards). Spinosaurus lights King of the Island Multiball." },
        { name: "T-Rex Events", desc: "Spell T-REX at the truck, then the left ramp: Feed T-Rex (hurry-up into 2-ball), Chase, Encounter, Rampage. All four → Museum Mayhem. On the Pro the left inlane post holds the ball instead of the T-Rex eating it." },
        { name: "Control Room", desc: "Lit by the first capture, CHAOS twice, a Raptor jackpot or 15 tower shots. Choose Virus Attack, Restore Power or System Boot; all three → Secure Control Room." },
        { name: "Chaos Multiball", desc: "3 balls. Jackpots on the truck's side; hit the truck to switch; super jackpot at the pops (amber) target." },
        { name: "Raptor Tri-Ball", desc: "Four phases: ramp jackpots, CHAOS jackpots, Super CHAOS (up to 6 balls), Raptor Rampage. On the Pro the raptor pen can't hold a ball." },
        { name: "Smart Missile", desc: "Left inlane, then the pops target: pick Light Outlanes, Clear Paddock, Raptor Multiball, Fossil and more." },
        { name: "Fossils", desc: "Eleven in four sets from mode wins and wizard modes; set awards include 35M, 100M and 250M." },
      ],
      scoring: [
        { key: "6-way combo",      val: "10M (up to 32M with DNA combos)" },
        { key: "Fossil set 3",     val: "100M + 10× Amber" },
        { key: "All 11 Fossils",   val: "500M" },
        { key: "Skill shot",       val: "2M base, up to 6× (8× with an upper loop before the side ramp)" },
        { key: "Bonus",            val: "Amber base + Rescues, captures, Fossils, DNA combos × bonus X (held all game)" },
      ],
      rules: [
        "Skill shot: full plunge, then left ramp → right ramp → side (tower) ramp → right orbit; each step pays more and adds ball save.",
        "Secret skill shots: soft plunge to a flipper, then the C lane, O lane or pops target.",
        "Escape (left outlane) is lit from the pops rollover and the Light Escape target; Nedry (right outlane) from the 2× target. Competition: Escape isn't lit at game start.",
        "Visitor's Center, Museum Mayhem and Secure Control Room (one try each) → Escape Nublar, which ends the game.",
        "Competition mode removes randomness: Feed T-Rex isn't forced first and Amber awards are fixed.",
      ],
      benchmarks: [
        { score: "A mini-wizard mode (estimate)",       label: "Great game" },
        { score: "Four captures and a Control Room mode", label: "Good game" },
        { score: "Two captures and a multiball",        label: "Baseline" },
      ],
      resources: [
        { name: "Rulesheet (Tilt Forums wiki, code 1.16)", url: "https://pinballrulesheets.com/stern/stern-jurassic-park-rulesheet.html", icon: "📖" },
        { name: "Stern Game Page (Pro)", url: "https://sternpinball.com/game/jurassic-park/pro/", icon: "🌐" },
        { name: "Pinside Game Page", url: "https://pinside.com/pinball/machine/jurassic-park-pro", icon: "🕹️" },
      ],
    },

    strategy: {
      skillShot: "Full plunge, then left ramp → right ramp → tower ramp → right orbit (2M base: 2×, 4×, 6×, plus ball save). A soft plunge to the right flipper and a shot to the pops target is the best secret skill shot: 20M and 12 s ball save.",
      multiball: [
        { name: "Feed T-Rex", locks: "Spell T-REX at the truck.", start: "Collect the left ramp hurry-up.", jackpots: "CHAOS shots; left to right adds multipliers; Super = sum at the left ramp.", tip: "Orange shots raise the hurry-up first." },
        { name: "Chaos Multiball", locks: "CHAOS letters in order.", start: "Pops target.", jackpots: "Shots on the truck's side; super at the pops (amber) target.", tip: "Collect several on one side before turning the truck." },
        { name: "Raptor Tri-Ball", locks: "Raptor pen targets, capture, break the fence.", start: "Dead-end lane.", jackpots: "Four phases; Super CHAOS adds 3 balls.", tip: "Pen targets + dead-end lane: 2× jackpots for 15 s." },
      ],
      goal: "<strong>MAP → Paddock → rescue, trap, capture; multiballs from the truck, CHAOS and the raptor pen.</strong>",
      phases: [
        { num: "Phase 1", title: "First Paddock", body: "One white arrow lights it; easy capture lights Control Room." },
        { num: "Phase 2", title: "Multiballs", body: "T-Rex, Chaos and Raptor Tri-Ball; Smart Missile when lit." },
        { num: "Phase 3", title: "Wizard modes", body: "Visitor's Center, Museum Mayhem, Secure Control Room." },
      ],
      safeShots: [
        { name: "Left ramp", desc: "Returns to the left inlane." },
        { name: "Right ramp", desc: "Pteranodon Attack; extra ball when lit." },
      ],
      avoidShots: [
        { name: "Raptor pen", desc: "Rebounds come back hard toward the flippers." },
      ],
      tips: [
        { head: "Perfect Paddocks", body: "Don't lose any Rescues: a Perfect Paddock doubles the bounty and adds Amber X." },
        { head: "Pick perks", body: "Turn the truck to choose Paddocks whose perks suit you (longer timers, easier loops)." },
        { head: "Amber multipliers", body: "Captures add +4× to +7× to the next Amber collect (+1× for a Perfect Paddock): stack several, then collect Amber at the pops target. Build the Pteranodon multiplier (12 switches per +1×) before cashing at the right ramp." },
        { head: "Combos", body: "DNA combos raise every combo; 6-way combos (spinner, upper loop, tower, Helipad, both ramps) pay up to 40×." },
      ],
      mistakes: [
        "Chasing the dinosaur instead of the Rescues it's heading for.",
        "Letting Light Escape time out.",
      ],
    },

    hotspots: [
      { x: 32,  y: 27,  type: "key",   label: "LR", name: "Left Ramp", body: "Paddocks; T-Rex Events." },
      { x: 52,  y: 29,  type: "key",   label: "TK", name: "Truck", body: "T-REX letters; path choice; Chaos side." },
      { x: 61,  y: 15,  type: "info",  label: "PB", name: "Pop Bumpers", body: "Amber Bonus." },
      { x: 67,  y: 21,  type: "key",   label: "PT", name: "Pops (Amber) Target", body: "Chaos Multiball; Smart Missile; Amber." },
      { x: 21,  y: 45,  type: "key",   label: "RP", name: "Raptor Pen", body: "Raptor Tri-Ball." },
      { x: 22,  y: 50,  type: "info",  label: "DE", name: "Dead-End Lane (approx.)", body: "Breaks the fence; starts Raptor Tri-Ball." },
      { x: 26,  y: 30,  type: "info",  label: "HP", name: "Helipad Ramp", body: "Capture in harder Paddocks." },
      { x: 79,  y: 31,  type: "key",   label: "TW", name: "Tower (Side) Ramp (approx.)", body: "Tower awards; Super Tranquilizer." },
      { x: 71,  y: 35,  type: "key",   label: "RR", name: "Right Ramp", body: "Pteranodon Attack; extra ball." },
      { x: 76,  y: 47,  type: "info",  label: "UF", name: "Upper Flipper", body: "Upper loop and tower ramp." },
      { x: 82,  y: 47,  type: "info",  label: "RO", name: "Right Orbit", body: "Rescues; skill shot finish." },
      { x: 10,  y: 51,  type: "info",  label: "C",  name: "C Lane", body: "CHAOS letter; secret skill shot." },
      { x: 9,   y: 45,  type: "info",  label: "CR", name: "Control Room Target (approx.)", body: "Control Room modes." },
      { x: 42,  y: 33,  type: "info",  label: "SP", name: "Spinner", body: "Value built by ramp shots." },
      { x: 64,  y: 27,  type: "info",  label: "UL", name: "Upper Loop (approx.)", body: "Loop awards; Super Supply Drop." },
      { x: 6,   y: 80,  type: "avoid", label: "E",  name: "Left Outlane (Escape)", body: "Saved when Escape is lit." },
      { x: 85,  y: 79,  type: "avoid", label: "N",  name: "Right Outlane (Nedry)", body: "Saved when Nedry is lit." },
    ],
  };
