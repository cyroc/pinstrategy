  /* ─── NO FEAR: DANGEROUS SPORTS (WILLIAMS 1995) ──────────── */
MACHINES['nofear'] = {
    name: "No Fear: Dangerous Sports",  sub: "1995 · Williams · WPC-S (DCS)",
    tagline: "Loop the Jump ramp from the upper flipper · Skull and Skydive locks · five Challenges, then No Limits and Fear Fest multiballs · Payback Time · Meet Your Maker",
    image: "images/no-fear.webp",
    difficulty: "Medium", diffClass: "diff-medium", era: "DMD",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Left ramp → Jump ramp loops</strong> for steady points, <strong>multiball</strong> (Skull → Skydive → Jump ramp jackpots), and <strong>Payback Time</strong>. Advanced: play the five Challenges at the <strong>Skull</strong> to reach the big No Limits and Fear Fest multiballs.",
      steps: [
        { title: "Jump ramp",
          body: "The <strong>left ramp</strong> feeds the <strong>upper right flipper</strong>: shoot the <strong>Jump ramp</strong> and keep looping it. 5M, +5M per loop up to 25M; each Jump adds 5M to your bonus." },
        { title: "Multiball",
          body: "Lock 3 balls at the <strong>Skydive lane</strong> (right of the left ramp) or the <strong>Skull</strong>; hit a Skydive drop target to light locks. Jackpots in order: Skull 50M → Skydive 100M → Jump ramp 200M, then repeat." },
        { title: "Payback Time",
          body: "Shoot each ramp three times, alternating (only the flashing ramp counts): every shot scores 25M for 20 s. Get one ramp away before multiball." },
        { title: "Challenges",
          body: "The <strong>Skull</strong> starts Dirt, Asphalt, Water, Snow and Air (slings change which). After all five: No Limits, then Fear Fest and Meet Your Maker (spell NO FEAR before each)." },
      ],
      shots: [
        { name: "Left ramp → Jump ramp", why: "Loops, jackpots, bonus." },
        { name: "Skull", why: "Locks, Challenges, jackpots." },
        { name: "Both ramps", why: "Payback Time." },
      ],
      avoid: [
        "Balls rolling back down a ramp: a common center drain.",
        "Missed Skull shots off the posts.",
      ],
      target: "Milestones (estimates): one multiball and some Jump loops = baseline. Payback Time stacked on multiball = good. No Limits or Fear Fest = great.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Williams" },
        { label: "Year",         value: "1995" },
        { label: "Design",       value: "Steve Ritchie" },
        { label: "Software",     value: "Matt Coriale" },
        { label: "Art",          value: "Greg Freres" },
        { label: "Sound",        value: "Dan Forden" },
        { label: "Platform",     value: "WPC-S (DCS sound)" },
        { label: "Production",   value: "4,540" },
      ],
      theme: "The No Fear clothing brand's extreme sports: motocross, auto racing, water sports, skiing, skydiving and climbing.",
      features: [
        { name: "Jump ramp", desc: "Fed by the left ramp to the upper right flipper: 5M, +5M per loop (max 25M); 25M in any multiball; 5M per Jump in the bonus." },
        { name: "Multiball", desc: "Locks at the Skydive lane or Skull (only the Skull from the 3rd multiball). Jackpots Skull 50M, Skydive 100M, Jump ramp 200M. No jackpot = Last Chance (all lit 15 s)." },
        { name: "Challenges", desc: "Five minor modes at the Skull: Dirt (ramps), Asphalt (Skull/Track loop), Water (all shots, left saucer adds time), Snow (right ramp), Air (Skydive hurry-up then every shot). Then No Limits and Fear Fest (3-ball multiballs), then Meet Your Maker (4 balls)." },
        { name: "Payback Time", desc: "Three of each ramp (flashing ones only): all shots 25M for 20 s; runs on top of anything." },
        { name: "Track loop", desc: "Steering Wheels around the Skull: points, inlane hurry-ups, Over the Edge (2-ball)." },
        { name: "Climber targets", desc: "Lower right: relight the kickback; climb mountains to light Jump This! at an outlane (a drain shield)." },
      ],
      scoring: [
        { key: "Multiball jackpots", val: "50M → 100M → 200M" },
        { key: "Jump ramp",          val: "5M → 25M per loop" },
        { key: "Payback Time",       val: "25M per shot, 20 s" },
        { key: "Fear Fest jackpot",  val: "70M+ (Skull or Skydive)" },
        { key: "Bonus",              val: "10M per Challenge + 5M per Jump + 10K per Climber meter (held all game)" },
      ],
      rules: [
        "Skill shot: press launch when the award you want shows (flippers rotate it). Flipper Skill Shot: left ramp → Jump ramp for 50M.",
        "Left orbit Raceways (lit by the right inlane): 5M, 10M, 15M, 20M, then extra ball (void in competition).",
        "Right orbit Summits: 5M, Light Video Mode, Super Spinner, then 10M.",
        "Left saucer (Tube): a random mystery award when nothing is running.",
        "Timed modes pause if no switch is hit for a few seconds.",
      ],
      benchmarks: [
        { score: "No Limits or Fear Fest (estimate)", label: "Great game" },
        { score: "Payback Time with multiball",       label: "Good game" },
        { score: "A multiball and Jump loops",        label: "Baseline" },
      ],
      resources: [
        { name: "Rules (The Pinball Primer)", url: "https://pinballprimer.github.io/nofear_Gr2Y2.html", icon: "📖" },
        { name: "Operations Manual (Planetary Pinball)", url: "https://www.planetarypinball.com/reference/gamemanuals/No_Fear_Dangerous_Sport/files/assets/basic-html/toc.html", icon: "📘" },
        { name: "Pinside Game Page", url: "https://pinside.com/pinball/machine/no-fear-dangerous-sports", icon: "🕹️" },
      ],
    },

    strategy: {
      skillShot: "Press the launch button when the award you want is showing (flippers rotate it). Lock Ball or Supercross (15M and a shot to each ramp toward Payback Time) are good picks; the Flipper Skill Shot (left ramp → Jump ramp) is 50M.",
      multiball: [
        { name: "Multiball", locks: "Skydive lane or Skull (hit a Skydive drop to light).", start: "Third lock.", jackpots: "Skull 50M → Skydive 100M → Jump ramp 200M, repeating.", tip: "Park a ball in the left saucer (about 15 s) to play with fewer balls in the way." },
        { name: "No Limits", locks: "All five Challenges.", start: "Skull.", jackpots: "Every shot 20M, +1M each (max 70M).", tip: "Long ball save: shoot freely." },
        { name: "Fear Fest", locks: "No Limits played, spell NO FEAR (6 major shots).", start: "Skull.", jackpots: "Skull or Skydive 70M+, +20M per other shot.", tip: "Build with other shots, then cash the Skull." },
      ],
      goal: "<strong>Jump ramp loops and multiball jackpots, with Payback Time on top; Challenges lead to the big multiballs.</strong>",
      phases: [
        { num: "Phase 1", title: "Locks and ramps", body: "Lock at Skydive/Skull; alternate ramps toward Payback Time." },
        { num: "Phase 2", title: "Multiball", body: "Get Payback Time one ramp away, then cycle the jackpots." },
        { num: "Phase 3", title: "Challenges", body: "Start Challenges at the Skull; all five → No Limits." },
      ],
      safeShots: [
        { name: "Left ramp", desc: "Feeds the upper flipper for the Jump ramp." },
        { name: "Left orbit", desc: "Raceways; returns to the flippers." },
      ],
      avoidShots: [
        { name: "Skull from a bad angle", desc: "Rebounds off the posts toward the center." },
      ],
      tips: [
        { head: "Cradle in minor Challenges", body: "Strong players start Challenges and let the timer run with the ball held, to reach the multiball Challenges with less risk (the timer pauses if nothing is hit for a few seconds)." },
        { head: "Jump This!", body: "Climber targets light an outlane as a drain shield: worth hitting." },
        { head: "Meet Your Maker", body: "Trap balls and loop the Jump ramp: 200M every time." },
      ],
      mistakes: [
        "Shooting the same ramp twice for Payback Time: only the flashing ramp counts.",
        "Starting multiball with Payback Time far from ready.",
      ],
    },

    hotspots: [
      { x: 31,  y: 46,  type: "key",   label: "LR", name: "Left Ramp", body: "Feeds the upper flipper; Payback Time." },
      { x: 76,  y: 32,  type: "key",   label: "JR", name: "Jump Ramp", body: "Loop it: 5M → 25M; 200M jackpot." },
      { x: 42,  y: 42,  type: "key",   label: "SD", name: "Skydive Lane", body: "Locks; 100M jackpot; Air Challenge." },
      { x: 55,  y: 36,  type: "key",   label: "SK", name: "Skull", body: "Locks; Challenges; 50M jackpot." },
      { x: 61,  y: 43,  type: "info",  label: "TR", name: "Track Loop (approx.)", body: "Steering Wheels; Asphalt." },
      { x: 78,  y: 46,  type: "key",   label: "RR", name: "Right Ramp", body: "Payback Time; Snow Challenge." },
      { x: 14,  y: 54,  type: "info",  label: "LO", name: "Left Orbit", body: "Raceways when lit." },
      { x: 89,  y: 50,  type: "info",  label: "RO", name: "Right Orbit", body: "Summit awards; Video Mode." },
      { x: 22,  y: 50,  type: "info",  label: "TU", name: "Tube Lane → Left Saucer (approx.)", body: "Mystery; holds a ball in multiball." },
      { x: 77,  y: 62,  type: "info",  label: "CL", name: "Climber Targets (approx.)", body: "Kickback; Jump This!" },
      { x: 50,  y: 82,  type: "info",  label: "MD", name: "Mode Inserts", body: "Challenges and progress." },
      { x: 88,  y: 36,  type: "info",  label: "UF", name: "Upper Right Flipper", body: "Loops the Jump ramp." },
      { x: 5,   y: 82,  type: "avoid", label: "K",  name: "Left Outlane (kickback)", body: "Kickback when lit." },
      { x: 90,  y: 82,  type: "avoid", label: "!",  name: "Right Outlane", body: "Jump This! when lit." },
    ],
  };
