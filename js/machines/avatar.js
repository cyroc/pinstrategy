  /* ─── AVATAR: THE BATTLE FOR PANDORA (JJP 2024) ──────────── */
MACHINES['avatar'] = {
    name: "Avatar: The Battle for Pandora",  sub: "2024 · Jersey Jack Pinball · Limited Edition · code 1.03",
    tagline: "Rise to the challenge: eight Sivako modes · songcord modes from collected tokens · Hallelujah Mountains and Awa'Atlu multiballs · crab suit lower playfield · arrows multiply the next event · spell PANDORA",
    image: "images/avatar.webp",
    difficulty: "Hard", diffClass: "diff-hard", era: "Modern",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Spell PANDORA</strong> to light the <strong>Eywa'Eveng</strong> wizard mode at the left scoop. Letters come from completed modes, multiball super jackpots, bond jackpots and eclipse jackpots. Collect <strong>arrows</strong> before each mode: they multiply it up to 4×.",
      steps: [
        { title: "Modes",
          body: "<strong>Sivako:</strong> three hits to one of eight major shots starts its mode. <strong>Songcords:</strong> shots give tokens; enough tokens light the <strong>left scoop</strong> to start a songcord mode (action button scraps unwanted tokens). Each completed mode = a PANDORA letter." },
        { title: "Multiballs",
          body: "<strong>Hallelujah Mountains:</strong> center (Jake &amp; Neytiri) targets light lock; lock 3 at the lit orbit or upper loop. <strong>Awa'Atlu:</strong> the upper right loop (or lowered scoop ramp) raises the scoop ramp; shoot the dive to the reef targets, then beat the crab suit on the lower playfield. Jackpots run in order; the <strong>RDA ramp</strong> is the super (a letter)." },
        { title: "Arrows",
          body: "Ramps that feed an inlane add arrows. <strong>Every flip uses one</strong>; when they run out the multiplier drops 0.25×. Flip only when you need to, and mash the action button on green to refill during modes." },
      ],
      shots: [
        { name: "Left scoop", why: "Songcord modes; wizard mode." },
        { name: "Center targets", why: "Light the A1 lock." },
        { name: "RDA ramp", why: "Multiball super jackpots." },
      ],
      avoid: [
        "Flipping nervously with arrows lit: each flip burns multiplier.",
        "Starting modes with no arrows: collect them first.",
      ],
      target: "Benchmarks (estimates): one multiball and a mode completed = baseline. Both multiballs and 3–4 PANDORA letters = good. Eywa'Eveng = great.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Jersey Jack Pinball" },
        { label: "Year",         value: "2024 (September)" },
        { label: "Design",       value: "Mark Seiden" },
        { label: "Software",     value: "Keith Johnson, Taylor Snyder, Jason Allen" },
        { label: "Art",          value: "Lea Faske" },
        { label: "Sound",        value: "Stemage" },
        { label: "Editions",     value: "Limited Edition (5,000), Collector's Edition (1,000, shown)" },
        { label: "Code",         value: "1.03 (JJP support page); 1.00 added the I See You wizard mode" },
      ],
      theme: "Avatar and The Way of Water: become a Na'vi, earn honor (meuia) and fight the RDA across Pandora's forests and reefs.",
      features: [
        { name: "Sivako modes", desc: "Spider, RDA, Omatikaya, Tree of Souls, Metkayina, Tulkun, Dive, Rookery: each started by 3 hits to its shot; timed, with a time bonus for completing." },
        { name: "Songcords", desc: "Tokens from shots combine into 22 modes: Omatikaya (film 1) and Metkayina (film 2). Started at the left scoop." },
        { name: "Hallelujah Mountains (A1)", desc: "Infinity mirror ball lock; 3 stages (lock 3 again for each)." },
        { name: "Battle of Awa'Atlu (A2)", desc: "Raised scoop ramp to the Pandora reef and crab suit lower playfields; defeat the crab suit to start; 3 stages." },
        { name: "Meuia", desc: "+1 per shot; collect at the home tree VUK for awards up to 100 (bonus X, big points, PANDORA letter at 25, eclipse at 100)." },
        { name: "Eclipse", desc: "Switch hits advance the day; during the eclipse all shots build a jackpot collected at the Eclipse spinner on the right (rulesheet: a strong right ramp shot; 5M+ = a letter)." },
        { name: "Bond combos", desc: "Eight unique combos, then combo into the scoop for the bond jackpot and a letter." },
      ],
      scoring: [
        { key: "Arrows",          val: "Next event up to 4×; −0.25× when the flips run out" },
        { key: "Meuia 12",        val: "1M big points" },
        { key: "Eclipse jackpot", val: "Builds during the eclipse; 5M+ awards a letter" },
        { key: "Multiball supers", val: "RDA ramp, after the jackpot sequence; each is a letter" },
      ],
      rules: [
        "Skill shot: plunge to one of 10 shots (+1 meuia on that shot for the ball); press the action button first to make it a super skill shot with its award.",
        "Jackpot order in both multiballs: center targets, reverse scoop, scoop, home tree VUK, spider target, RDA ramp (super).",
        "Lane awards (Tuk, Kiri, Lo'ak, Neteyam targets): left outlane Left Hand Combo, left inlane Max Toxin (4× for the next event), right inlane Unlimited Arrows, right outlane Skill Save.",
        "Kickback: super skill shot to the left outlane, or one per Sivako or songcord mode played.",
        "Eywa mystery: EYWA targets beside the upper left ramp.",
        "Ten milestones (win one / play all Sivako; win one / play three of each songcord set; a super jackpot / all 3 stages of each multiball) light Oel Ngati Kameie (I See You), the final wizard mode.",
        "Extra balls are off in competition.",
      ],
      benchmarks: [
        { score: "Eywa'Eveng (estimate)",                 label: "Great game" },
        { score: "Both multiballs, 3–4 PANDORA letters",  label: "Good game" },
        { score: "One multiball and a mode completed",    label: "Baseline" },
      ],
      resources: [
        { name: "Rulesheet (Tilt Forums wiki)", url: "https://pinballrulesheets.com/jersey-jack/avatar-the-battle-for-pandora-rulesheet.html", icon: "📖" },
        { name: "Jersey Jack Game Page", url: "https://jerseyjackpinball.com/collections/avatar-pinball-game", icon: "🌐" },
        { name: "Pinside Game Page", url: "https://pinside.com/pinball/machine/avatar-the-battle-for-pandora-le", icon: "🕹️" },
      ],
    },

    strategy: {
      skillShot: "Press the action button to set the super skill shot, then plunge to the left orbit lockup (locks an A1 ball) or the left outlane (adds a kickback). A normal skill shot gives +1 meuia on that shot for the ball.",
      multiball: [
        { name: "Hallelujah Mountains (A1)", locks: "Center targets light lock.", start: "Third lock (left orbit, upper loop or right orbit).", jackpots: "Fixed sequence ending at the RDA ramp.", tip: "Lucky orbit bounces into the mirror also lock." },
        { name: "Awa'Atlu (A2)", locks: "Upper right loop or lowered scoop ramp raises the scoop ramp; dive to the reef.", start: "Defeat the crab suit on the lower playfield.", jackpots: "Same sequence; super at the RDA ramp.", tip: "First crab suit takes ~6 target hits." },
      ],
      goal: "<strong>Arrows → modes and multiballs → PANDORA → Eywa'Eveng.</strong>",
      phases: [
        { num: "Phase 1", title: "Arrows and tokens", body: "Ramps for arrows, shots for tokens and meuia." },
        { num: "Phase 2", title: "Events", body: "Sivako, songcords and multiballs at full arrows." },
        { num: "Phase 3", title: "Wizard", body: "Seven PANDORA tasks, twice each." },
      ],
      safeShots: [
        { name: "Home tree VUK", desc: "Holds the ball; meuia awards." },
        { name: "Left scoop", desc: "Holds the ball; mode starts." },
      ],
      avoidShots: [
        { name: "Raised scoop ramp", desc: "Hard shot that sends the ball to the lower playfields." },
      ],
      tips: [
        { head: "Max Toxin", body: "Use it right before starting a multiball or a big mode." },
        { head: "Stack", body: "Sivako and songcord modes run during multiballs; start one, then the multiball." },
        { head: "Meuia", body: "Cash at 25: a PANDORA letter plus collect bonus." },
        { head: "Eclipse", body: "Shoot everything, then the Eclipse spinner for 5M+ and a letter." },
      ],
      mistakes: [
        "Wasting arrows by flipping when the ball isn't near the flippers.",
        "Keeping tokens that start an unwanted songcord.",
      ],
    },

    hotspots: [
      { x: 22,  y: 24,  type: "key",   label: "IM", name: "Infinity Mirror Lock", body: "Hallelujah Mountains locks." },
      { x: 45,  y: 30,  type: "key",   label: "CT", name: "Jake & Neytiri Targets (approx.)", body: "Light the A1 lock; first jackpot." },
      { x: 40,  y: 44,  type: "key",   label: "RDA", name: "RDA (Left) Ramp (approx.)", body: "Multiball supers; RDA Sivako." },
      { x: 72,  y: 16,  type: "info",  label: "TK", name: "Tulkun Ramp (approx.)", body: "Tulkun Sivako; extra-ball count." },
      { x: 64,  y: 34,  type: "info",  label: "RF", name: "Pandora Reef Lower Playfield", body: "A2 multiball: complete the reef targets." },
      { x: 68,  y: 52,  type: "info",  label: "CS", name: "Crab Suit Lower Playfield", body: "Defeat the crab suit to start A2." },
      { x: 82,  y: 35,  type: "info",  label: "UF", name: "Upper Flipper", body: "Mini-loop, raised scoop ramp, RDA shots." },
      { x: 81,  y: 46,  type: "info",  label: "KT", name: "Kids Targets", body: "Light lane awards." },
      { x: 17,  y: 56,  type: "info",  label: "SP", name: "Spider Target", body: "Spider Sivako; jackpot sequence." },
      { x: 28,  y: 48,  type: "key",   label: "LS", name: "Left (Songcord) Scoop (approx.)", body: "Songcord modes; Eywa'Eveng." },
      { x: 30,  y: 17,  type: "info",  label: "TS", name: "Upper Left Ramp – Tree of Souls (approx.)", body: "Eywa mystery; Tree of Souls Sivako." },
      { x: 40,  y: 13,  type: "info",  label: "HT", name: "Home Tree VUK (approx.)", body: "Meuia awards; jackpot sequence." },
      { x: 75,  y: 24,  type: "info",  label: "RR", name: "Right Ramp", body: "Hallelujah Mountains token." },
      { x: 88,  y: 18,  type: "info",  label: "RO", name: "Right Orbit", body: "Rookery Sivako; A1 lock." },
      { x: 63,  y: 24,  type: "info",  label: "DV", name: "Scoop Ramp / Dive (approx.)", body: "Raised: to the lower playfields." },
      { x: 10,  y: 66,  type: "safe",  label: "KB", name: "Left Outlane Kickback", body: "Lit by super skill shot or modes played." },
      { x: 68,  y: 7,   type: "info",  label: "HM", name: "Hallelujah Mountains", body: "A1 multiball theme." },
    ],
  };
