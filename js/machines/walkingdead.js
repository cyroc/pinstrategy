  /* ─── THE WALKING DEAD PRO (STERN 2014) ──────────────────── */
MACHINES['walkingdead'] = {
    name: "The Walking Dead",  sub: "2014 · Stern · Pro · code 1.60",
    tagline: "Left drop targets light five Dead Features modes · Walkers and the growing inlane X shot multiplier · Prison and Well Walker multiballs · Multi-Kills to Horde · Escape Terminus and Last Man Standing",
    image: "images/the-walking-dead.webp",
    difficulty: "Hard", diffClass: "diff-hard", era: "DMD",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Modes feed everything:</strong> complete the <strong>left drop targets</strong> to light a mode, start it at a flashing shot, and earn its <strong>Multi-Kill</strong>. Collect white-crosshair <strong>Walkers</strong> for bonus and the inlane <strong>X</strong> multiplier, and use the <strong>Prison</strong> or <strong>Well Walker</strong> multiball as your safety net.",
      steps: [
        { title: "Modes",
          body: "Drop the <strong>left 3-bank</strong> (once for the first mode, twice after) and shoot a flashing shot: <strong>Barn</strong> (left orbit), <strong>CDC</strong> (left ramp), <strong>Riot</strong> (center loop), <strong>Tunnel</strong> (right orbit), <strong>Arena</strong> (right ramp). Doing well lights a <strong>Multi-Kill</strong> (yellow shot): 2 Walkers plus 5% of your mode scoring." },
        { title: "Walkers and X",
          body: "Every 2 Walkers light an inlane <strong>X</strong>: roll through it and your next shot is multiplied. Wait and collect more Walkers first to grow it to 3×, 4× and beyond, then use it on a big shot." },
        { title: "Multiball and 2×",
          body: "Hit the <strong>Prison</strong> to spell PRISON, clear the yard, then hit the Prison again for Prison Multiball, or hit the <strong>Well Walker</strong> for Well Walker Multiball. Hit both posts beside the Prison, then the Riot loop to the <strong>Tower</strong> target: 2× playfield (timed). Save a big X for a multiball Super Jackpot." },
      ],
      shots: [
        { name: "Left drop targets", why: "Light the next mode." },
        { name: "Riot center loop", why: "Tower 2×, Riot mode, Prison super jackpot." },
        { name: "Lit Walker shots", why: "Bonus, extra-ball progress and the X multiplier." },
      ],
      avoid: [
        "Wasting the inlane X: during multiball it fires on whatever you hit next.",
        "Ignoring the left drops: no drops, no modes.",
      ],
      target: "Milestones (estimates): two modes and a multiball = baseline. Four modes with Multi-Kills = good. Escape Terminus or Horde = great.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Stern Pinball" },
        { label: "Year",         value: "2014" },
        { label: "Design",       value: "John Borg" },
        { label: "Software",     value: "Lyman Sheats" },
        { label: "Art",          value: "Greg Freres, Kevin O'Connor" },
        { label: "Platform",     value: "Stern SAM (DMD)" },
        { label: "Code",         value: "1.60 (final)" },
        { label: "Model",        value: "Pro (image: Premium/LE layout)" },
      ],
      theme: "AMC's The Walking Dead: survive the zombie apocalypse from Hershel's barn and the CDC to the Prison, Woodbury and Terminus.",
      features: [
        { name: "Dead Features modes", desc: "Left drop targets qualify (1 completion, then 2). Barn (left orbit), CDC (left ramp), Riot (center loop), Tunnel (right orbit), Arena (right ramp). All five → Escape Terminus." },
        { name: "Walkers", desc: "White-crosshair shots: 50K bonus each; extra ball lit at 10 and 60 Walkers (void in competition); 115 → Last Man Standing." },
        { name: "Inlane X", desc: "Every 2 Walkers light an inlane X; unused, it grows 2× → 3× → 4×… for the next shot." },
        { name: "Multi-Kill", desc: "Earned by doing well in modes and multiballs: a moving yellow shot for 2 Walkers + 5% of qualifying mode scoring. Multi-Kills from six different features light Horde." },
        { name: "Prison Multiball", desc: "Spell PRISON at the Prison, clear the yard, then 3 balls; super jackpot via the Riot loop to the Tower." },
        { name: "Well Walker Multiball", desc: "Spell WELL, then Well Walker hits; 2 balls with switch-built jackpots. Can't stack with Prison Multiball. Blood Bath is a stackable 2-ball multiball." },
        { name: "Blood Bath", desc: "Collect all three supplies, then the drops; stackable." },
      ],
      scoring: [
        { key: "Walker",           val: "50K bonus each" },
        { key: "Multi-Kill",       val: "2 Walkers + 5% of scoring in Multi-Kill modes (all game)" },
        { key: "2× playfield",     val: "Timed, 20–30 s by source (posts → Tower)" },
        { key: "Skill shot",       val: "250K + 150K per lit star (first time; later more)" },
        { key: "Bit (outlane)",    val: "500K+, lit by the top lanes" },
      ],
      rules: [
        "Skill shot: plunge over the lit star rollovers into the lit top lane (lane change with the flippers).",
        "Top lanes raise bonus X and light or raise Bit at an outlane.",
        "Horde (Multi-Kills from six different features) starts at the Woodbury free-ball lane; Last Man Standing at 115 Walkers.",
        "Competition mode: modes don't start during multiball, and a bite in Horde ends the ball.",
      ],
      benchmarks: [
        { score: "Escape Terminus or Horde (estimate)", label: "Great game" },
        { score: "Four modes with Multi-Kills",         label: "Good game" },
        { score: "Two modes and a multiball",           label: "Baseline" },
      ],
      resources: [
        { name: "Rules (The Pinball Primer, Pro)", url: "https://pinballprimer.github.io/walkingdeadpro_G5nz5.html", icon: "📖" },
        { name: "Rulesheet (Tilt Forums wiki)", url: "https://pinballrulesheets.com/stern/walking-dead-wiki-rulesheet.html", icon: "📄" },
        { name: "Pinside Game Page", url: "https://pinside.com/pinball/machine/walking-dead-pro", icon: "🕹️" },
      ],
    },

    strategy: {
      skillShot: "Plunge so the ball rolls over the lit star rollovers and down the lit top lane (move it with the flippers): 250K, +150K per lit star; later skill shots are worth more.",
      multiball: [
        { name: "Prison Multiball", locks: "Spell PRISON at the Prison, then clear the yard.", start: "After the yard is cleared.", jackpots: "Lit shots; super jackpot via the Riot loop to the Tower.", tip: "Light 2× first if you can." },
        { name: "Well Walker Multiball", locks: "Spell WELL, then 5 more Well Walker hits (+2 each later time).", start: "Enough Well Walker hits.", jackpots: "Switch-built jackpots.", tip: "Can't stack with Prison Multiball: pick one." },
        { name: "Horde", locks: "Multi-Kills from six different features.", start: "Woodbury free-ball lane.", jackpots: "Kill walkers; avoid bites.", tip: "In Competition mode a bite ends the ball." },
      ],
      goal: "<strong>Drops → mode → Multi-Kill, with Walkers for the X multiplier and a multiball when the ball gets wild.</strong>",
      phases: [
        { num: "Phase 1", title: "First mode", body: "One drop completion lights it; pick a shot you make well." },
        { num: "Phase 2", title: "Multi-Kills", body: "Earn the Multi-Kill in each mode; build Walkers and the X." },
        { num: "Phase 3", title: "Terminus", body: "All five modes → Escape Terminus; six Multi-Kills → Horde." },
      ],
      safeShots: [
        { name: "Left drop targets", desc: "Close and wide; they drive mode progress." },
        { name: "Left orbit (Barn)", desc: "A smooth loop back to the flippers." },
      ],
      avoidShots: [
        { name: "Wild Prison bashes", desc: "Rebounds from the Prison come straight down the middle." },
      ],
      tips: [
        { head: "Grow the X", body: "Don't use the inlane X right away: two more Walkers make it 3×, then 4×. Spend it on a mode shot or jackpot." },
        { head: "2× before modes", body: "Light the Tower 2× (posts, then the Riot loop) before cashing big mode shots. Save a big inlane X for a Prison or Well Walker Super Jackpot." },
        { head: "Pick your mode", body: "Barn and Riot are repeat-the-same-shot modes; play them if those loops are your best shots." },
      ],
      mistakes: [
        "Using the X multiplier on a target hit by accident.",
        "Ignoring the left drops: no drops, no modes.",
      ],
    },

    hotspots: [
      { x: 14,  y: 47,  type: "key",   label: "BA", name: "Left Orbit (Barn)", body: "Barn mode; Walkers." },
      { x: 30,  y: 52,  type: "key",   label: "CD", name: "Left Ramp (CDC)", body: "CDC mode; Walkers." },
      { x: 32,  y: 30,  type: "key",   label: "RI", name: "Riot Center Loop", body: "Riot mode; reaches the Tower for 2×." },
      { x: 71,  y: 49,  type: "key",   label: "TU", name: "Right Orbit (Tunnel)", body: "Tunnel mode." },
      { x: 71,  y: 60,  type: "key",   label: "AR", name: "Right Ramp (Arena)", body: "Arena mode; Fish Heads." },
      { x: 16,  y: 62,  type: "key",   label: "DT", name: "Left Drop Targets", body: "Light modes; +10 s during a mode." },
      { x: 47,  y: 28,  type: "key",   label: "PR", name: "Prison", body: "Spell PRISON for Prison Multiball." },
      { x: 55,  y: 45,  type: "key",   label: "WW", name: "Well Walker", body: "Well Walker Multiball." },
      { x: 64,  y: 19,  type: "info",  label: "TW", name: "Tower Target", body: "2× playfield when lit." },
      { x: 73,  y: 69,  type: "info",  label: "WB", name: "Woodbury Lane", body: "Horde; extra ball (void in competition)." },
      { x: 47,  y: 81,  type: "info",  label: "HO", name: "Weapon / Horde Inserts", body: "Multi-Kills from six different features light Horde." },
      { x: 21,  y: 35,  type: "info",  label: "BG", name: "Bicycle Girl", body: "Hurry-ups at the left ramp (5, 25, 45… Walkers); pop-up target Premium/LE only." },
      { x: 8,   y: 82,  type: "avoid", label: "!",  name: "Left Outlane", body: "Bit award when lit." },
      { x: 83,  y: 82,  type: "avoid", label: "!",  name: "Right Outlane", body: "Bit award when lit." },
    ],
  };
