  /* ─── GUNS N' ROSES: NOT IN THIS LIFETIME (JJP 2020) ─────── */
MACHINES['gunsnrosesjjp'] = {
    name: "Guns N' Roses (JJP)",  sub: "2020 · Jersey Jack Pinball · Limited Edition · code 3.03",
    tagline: "Not In This Lifetime: collect seven band members, lock balls in the Gibson headstock and play songs · Booster multiballs · patches · album modes · Slash's spinning record",
    image: "images/guns-n-roses-jjp.webp",
    difficulty: "Hard", diffClass: "diff-hard", era: "Modern",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Songs are the game:</strong> collect all <strong>7 band members</strong>, lock balls, then the <strong>center scoop</strong> starts a song. Raise the <strong>Song Level</strong> first, keep the <strong>Rock-It meter</strong> full and collect the <strong>Applause Jackpot</strong> at the scoop in the last 10 seconds.",
      steps: [
        { title: "Band members",
          body: "Axl: A-X-L top lanes. Slash: spin the record. Duff: the upper-playfield VUK (upper mini flipper) that feeds the bass. Richard: spinner left of the scoop. Melissa and Dizzy: keyboard rollovers below the scoop. Frank: jets or right ramp. J-A-M at the right inlane lights the JAM target for several at once." },
        { title: "Locks and Song Level",
          body: "After any member, lock balls in the headstock (LE: the lock shot). <strong>Six locks start the song automatically.</strong> Raise the level first: take the offered song (+15), its patch (+30), Booster supers (+50)." },
        { title: "Playing a song",
          body: "Make the lit shots; when the scoop flashes, shoot it to advance (adds a ball). Don't cradle: the Rock-It meter drains. A full meter at the end earns an Encore." },
      ],
      shots: [
        { name: "Center scoop", why: "Starts songs, advances stages, Applause Jackpot." },
        { name: "Duff VUK", why: "Duff, from the upper mini flipper." },
        { name: "Record", why: "Slash; Ignite the Flames and Slash Solo." },
      ],
      avoid: [
        "Locking a sixth ball before the Song Level is raised: the song starts at once.",
        "Holding the ball during songs: the crowd boos you off stage.",
      ],
      target: "Milestones (estimates): one song played = baseline. A song with an Applause Jackpot and a Booster Multiball = good. An Encore or an album mode = great.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Jersey Jack Pinball" },
        { label: "Year",         value: "2020" },
        { label: "Design",       value: "Eric Meunier, with Slash" },
        { label: "Software",     value: "Keith Johnson" },
        { label: "Editions",     value: "Standard Edition (no upper playfield), Limited Edition, Collector's Edition (500, shown)" },
        { label: "Code",         value: "3.03 (March 2025); rulesheet written for 1.20" },
      ],
      theme: "Guns N' Roses' Not In This Lifetime tour: four albums of songs, band members, patches and a world map of 53 cities.",
      features: [
        { name: "Songs", desc: "Four albums (Appetite for Destruction, Use Your Illusion I and II, Chinese Democracy). Album targets next to the ramps change the song; choosing with the action button costs 15 Song Level." },
        { name: "Gibson headstock", desc: "Upper playfield with a 6-ball lock (LE/CE). Re-locking balls during a song multiball scores Power Chords (up to 2.5M at 6 balls) and adds a ball." },
        { name: "Booster Multiballs", desc: "Make Some Noise (skill shots spell NOISE), Throw the Lights (Lights target 3 in a row), Ignite the Flames (Pyro target behind the record 4×), Turn it Up! (A-M-P at the far left inlane). Supers add +50 Song Level." },
        { name: "Patches", desc: "G-N-R at the left inlane (or draining from the upper playfield on the LE). Choose with the action button; sets give perks such as Unlimited Booster Multiballs or a doubled bonus." },
        { name: "Album modes", desc: "Earned by song time per album: Thirst for Carnage, Desert Demolition, Tear Down the Wall, Shall We Play a Game?" },
        { name: "Cities and Tour MB", desc: "Loops collect cities; enough start On the Road; all 53 qualify Tour Multiball." },
        { name: "Coma", desc: "Coma target hits light the left outlane Coma ball save; finishing it can start Coma Multiball." },
      ],
      scoring: [
        { key: "Applause Jackpot", val: "Built-up song jackpot (scoop, last 10 s)" },
        { key: "Power Chord",      val: "100K (2 balls) to 2.5M (6 balls)" },
        { key: "Song Level",       val: "Starts at 10; +15 given song, +30 patch, +50 Booster super" },
        { key: "Single-ball stage", val: "Action button takes the Song Jackpot and ends the song" },
      ],
      rules: [
        "Locking all 6 balls starts the selected song automatically.",
        "In single-ball play the scoop offers a choice: take the Song Jackpot, or continue with an added ball and no new ball save.",
        "Rock-It meter rises with lit shots and falls on misses and cradling; empty = song ends early.",
        "Mystery: spell GUNS N ROSES at the logo targets, then the scoop.",
        "Wizard mode: No Sympathy For The Devil (120 s), each band member's shot twice with a twist (reversed flippers and more).",
        "Extra-ball awards (Mystery, a patch set) don't apply with extra balls disabled.",
        "Code 3.00 rebalanced song and album scoring: treat exact values here as from code 1.20.",
      ],
      benchmarks: [
        { score: "An Encore or an album mode (estimate)", label: "Great game" },
        { score: "Applause Jackpot and a Booster MB",     label: "Good game" },
        { score: "One song played",                       label: "Baseline" },
      ],
      resources: [
        { name: "Rulesheet (Tilt Forums wiki, v1.20)", url: "https://pinballrulesheets.com/jersey-jack/guns-n-roses-jjp-rulesheet.html", icon: "📖" },
        { name: "Jersey Jack Game Page", url: "https://jerseyjackpinball.com/collections/guns-and-roses-pinball", icon: "🌐" },
        { name: "Pinside Game Page", url: "https://pinside.com/pinball/machine/guns-n-roses-le", icon: "🕹️" },
      ],
    },

    strategy: {
      skillShot: "Skill shots spell NOISE for the Make Some Noise Booster Multiball (shoot under the upper right flipper when lit).",
      multiball: [
        { name: "Song multiball", locks: "Lock after each band member (up to 6).", start: "Center scoop with all 7 members (or 6 locks).", jackpots: "Lit shots; scoop advances stages and adds a ball; Applause Jackpot at the end.", tip: "More locks = bigger start value and longer ball save." },
        { name: "Booster Multiballs", locks: "NOISE, Lights, Pyro or A-M-P.", start: "Their own shot.", jackpots: "Supers add +50 Song Level.", tip: "Play them before the song, not after." },
      ],
      goal: "<strong>Members → Boosters and patches → lock up → song with Applause Jackpot.</strong>",
      phases: [
        { num: "Phase 1", title: "Build", body: "Band members, Booster Multiballs, the song's patch." },
        { num: "Phase 2", title: "Song", body: "Lock balls, start at the scoop; keep the meter full." },
        { num: "Phase 3", title: "Albums", body: "Album modes, Tour MB and the wizard mode." },
      ],
      safeShots: [
        { name: "Center scoop", desc: "Holds the ball and is central to every song." },
        { name: "Duff VUK", desc: "Upper mini flipper shot; collects Duff." },
      ],
      avoidShots: [
        { name: "Right outlane", desc: "Unprotected; the Coma save is only on the left." },
      ],
      tips: [
        { head: "Take the given song", body: "Changing it costs 15 levels; the offered one gives +15." },
        { head: "Applause timing", body: "Watch the song clock: the Song Jackpot is lost if you miss the scoop in the last 10 seconds." },
        { head: "Power Chords", body: "During song multiballs, re-lock balls in the headstock for up to 2.5M and an added ball." },
        { head: "JAM", body: "Shoot the left orbit before the JAM target and hit it fast to collect more members." },
      ],
      mistakes: [
        "Starting a song at Song Level 10.",
        "Cradling the ball during a song.",
      ],
    },

    hotspots: [
      { x: 49,  y: 31,  type: "key",   label: "CS", name: "Center Scoop (VIP Entrance)", body: "Starts songs; stages; Applause Jackpot; Mystery." },
      { x: 48,  y: 24,  type: "key",   label: "GH", name: "Gibson Headstock Lock", body: "6-ball lock; Power Chords." },
      { x: 63,  y: 32,  type: "key",   label: "SL", name: "Slash Record Spinner", body: "Slash; Slash Solo; Tear Down the Wall." },
      { x: 62,  y: 26,  type: "info",  label: "PY", name: "Pyro Target (approx.)", body: "At Slash's hat behind the record; Ignite the Flames." },
      { x: 67,  y: 3,   type: "info",  label: "AXL", name: "A-X-L Top Lanes", body: "Axl." },
      { x: 68,  y: 12,  type: "info",  label: "PB", name: "Drum Kit Bumpers", body: "Frank." },
      { x: 13,  y: 7,   type: "info",  label: "FB", name: "Fender Bass Mini Playfield", body: "Fed by the Duff VUK/left ramp." },
      { x: 37,  y: 16,  type: "key",   label: "DV", name: "Duff VUK", body: "Duff; feeds the bass wireform (upper mini flipper)." },
      { x: 76,  y: 28,  type: "info",  label: "RR", name: "Right Ramp (approx.)", body: "Frank; drumstick ramp." },
      { x: 39,  y: 29,  type: "info",  label: "SP", name: "Center Spinner", body: "Richard." },
      { x: 50,  y: 42,  type: "info",  label: "KY", name: "Keyboard Rollovers", body: "Melissa and Dizzy." },
      { x: 7,   y: 68,  type: "safe",  label: "CM", name: "Left Outlane (Coma)", body: "Coma ball save when lit." },
      { x: 84,  y: 71,  type: "avoid", label: "RO", name: "Right Outlane", body: "Unprotected." },
      { x: 75,  y: 71,  type: "info",  label: "JAM", name: "Right Inlane (J-A-M)", body: "Lights the JAM target." },
      { x: 33,  y: 29,  type: "info",  label: "JT", name: "JAM Target (approx.)", body: "Left of the scoop; collects missing members." },
      { x: 21,  y: 69,  type: "info",  label: "GNR", name: "Left Inlanes (approx.)", body: "G-N-R patches; A-M-P on the far-left inlane." },
    ],
  };
