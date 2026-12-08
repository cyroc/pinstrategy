  /* ─── TOY STORY 4 (JERSEY JACK 2022) ─────────────────────── */
MACHINES['toystory4'] = {
    name: "Toy Story 4",  sub: "2022 · Jersey Jack Pinball · Limited Edition · code 2.04",
    tagline: "Seven scenes to the carousel · Road Trip, Carnival and Buzz multiballs · Take A Chance Wheel · Duke Caboom jump ramp · FORKY rescue · carnival games on the playfield screen",
    image: "images/toy-story-4.webp",
    difficulty: "Medium", diffClass: "diff-medium", era: "Modern",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Start all seven scenes</strong> to light the <strong>Meet Me at the Carousel</strong> wizard mode at the scoop. Starting a scene is enough; completing it adds +1× to the wizard mode (up to 7×). Multiballs are the safest scenes and the biggest points.",
      steps: [
        { title: "Multiball scenes",
          body: "<strong>Road Trip:</strong> hit the drop target, then lock 3 balls in the lock-up behind it. <strong>Carnival:</strong> ramps collect tickets; play carnival games at the <strong>left ramp</strong>; each game played lights a lock at the <strong>scoop</strong>. <strong>Buzz Quick MB:</strong> keep hitting the <strong>Inner Voice</strong> saucer." },
        { title: "Other scenes",
          body: "<strong>Rescue Forky:</strong> FORKY targets, then left ramp, then jump ramp → scoop combo. <strong>Super Spinners:</strong> rip both spinners. <strong>Duke Caboom:</strong> inner loop, then either left inlane lowers the jump ramp (10 jumps). <strong>Bo Peep Loops:</strong> needs Super Loops from the wheel." },
        { title: "Take A Chance Wheel",
          body: "Spell ALIEN at the <strong>captive ball</strong> to light an award, then shoot its listed shot. Captive ball nudges the wheel, upper loop spins it. <strong>Unlimited Kickback</strong> (left outlane) early is huge. All 8 → Take A Chance Multiball." },
      ],
      shots: [
        { name: "Left ramp", why: "Tickets, carnival games, Rescue Forky." },
        { name: "Captive ball", why: "Wheel; Popcorn and spinner jackpots." },
        { name: "Scoop", why: "Carnival locks, Mystery, wizard modes." },
      ],
      avoid: [
        "Spinning the wheel away from Unlimited Kickback: collect it first (every award is needed for Take A Chance Multiball).",
        "Ignoring the ball save: Carnival character perks (long ball save, auto restart) make that multiball much safer.",
      ],
      target: "Milestones (estimates): Road Trip and Carnival Multiball started = baseline. Five scenes plus a wheel award or two = good. The carousel wizard mode = great.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Jersey Jack Pinball" },
        { label: "Year",         value: "2022" },
        { label: "Design",       value: "Pat Lawlor" },
        { label: "Art",          value: "John Youssi" },
        { label: "CG art director", value: "Joe Katz" },
        { label: "Sound",        value: "Unlock Audio" },
        { label: "Editions",     value: "Limited Edition (5,000, shown), Collector's Edition (1,000)" },
        { label: "Code",         value: "2.04 (March 2025)" },
      ],
      theme: "Woody, Buzz and the toys head to the carnival to rescue Forky, meeting Duke Caboom, Gabby Gabby and the lost toys on the way.",
      features: [
        { name: "Scenes", desc: "Road Trip MB, Buzz Quick MB, Rescue Forky, Carnival MB, Super Spinners, Duke Caboom Jump and Bo Peep Loops. Starting (qualifying) all seven lights the wizard mode." },
        { name: "Road Trip Multiball", desc: "Drop target lights the 3 physical locks in the lock-up. Jackpots 1×–3× by shot difficulty; Super at the drop target; then a Mega Jackpot hurry-up at the lock-up. Left ramp lights a Shot X (2×–4×) at the captive ball." },
        { name: "Carnival games", desc: "12 timed games (40 s) at the left ramp, chosen with the left flipper. Winning one and then making the left ramp collects a character, which gives a perk to the next Carnival Multiball." },
        { name: "Carnival Multiball", desc: "Lock 3 at the scoop. Four stages built around the Caboom jump ramp; the Popcorn Jackpot hurry-up at the captive ball completes the scene." },
        { name: "Take A Chance Wheel", desc: "8 awards: Gabby Gabby Frenzy, Caboom, Unlimited Kickback, Super Loops, Super X (2×–4× playfield), Tiki Party Pinball, Hold Bonus X, Light Extra Ball." },
        { name: "Tiki Party Pinball", desc: "A mini pinball game on the 10-inch playfield screen; 30 switches start Tiki Party Multiball." },
        { name: "Gabby Gabby", desc: "Pop-up target; 5 hits (8 later) start Gabby Gabby Multiball." },
      ],
      scoring: [
        { key: "Road Trip Mega Jackpot", val: "Hurry-up from 1M + jackpots collected" },
        { key: "Rescue Forky",           val: "250K (+250K per rescue)" },
        { key: "Popcorn Jackpot",        val: "Hurry-up from 500K (+100K each)" },
        { key: "Skill shot",             val: "50 tickets, 50K and +5× bonus" },
        { key: "Bonus",                  val: "Switches, tickets, jumps, loops, Gabby hits × bonus X" },
      ],
      rules: [
        "Skill shot: plunge into the Woody saucer (3 attempts per ball). After it, upper loops score Super Skill Shots.",
        "Hurry-Up: left target, then the inner left inlane lights a random shot.",
        "Mystery: switch hits light the Second Chance scoop.",
        "Extra balls (three skill shots, 8 jumps, wheel) are off in competition.",
        "Wizard mode: Woody's path and Buzz's path, four stages each, then Fireworks multiball. Both paths need all seven scenes again.",
        "Limited Edition is the base ruleset here.",
      ],
      benchmarks: [
        { score: "Meet Me at the Carousel (estimate)", label: "Great game" },
        { score: "Five scenes and wheel awards",      label: "Good game" },
        { score: "Road Trip and Carnival Multiball",  label: "Baseline" },
      ],
      resources: [
        { name: "Rulesheet (Tilt Forums wiki)", url: "https://pinballrulesheets.com/jersey-jack/toy-story-4-rulesheet.html", icon: "📖" },
        { name: "Jersey Jack Game Page", url: "https://jerseyjackpinball.com/collections/toy-story-4-pinball-game", icon: "🌐" },
        { name: "Pinside Game Page", url: "https://pinside.com/pinball/machine/toy-story-4-le", icon: "🕹️" },
      ],
    },

    strategy: {
      skillShot: "Plunge into the Woody saucer: 50 tickets, 50K and +5× bonus (more on later skill shots). Then shoot the upper loop repeatedly for Super Skill Shot awards (+1× bonus each).",
      multiball: [
        { name: "Road Trip", locks: "Drop target lights locks; lock 3 in the lock-up.", start: "Third lock.", jackpots: "Lit shots 1×–3×; Super at the drop; Mega hurry-up at the lock-up.", tip: "Left ramp then captive ball multiplies the next jackpot (2×–4×)." },
        { name: "Carnival", locks: "Each carnival game played lights a scoop lock (2 for the first).", start: "Third lock at the scoop.", jackpots: "4 stages; Super at the jump ramp; Popcorn Jackpot at the captive ball.", tip: "Win games first: each character is a perk." },
        { name: "Buzz Quick MB", locks: "Inner Voice saucer hits.", start: "Lit Inner Voice saucer.", jackpots: "Ramps and captive ball; Super at the saucer; Intergalactic hurry-up at the scoop.", tip: "Jets raise the multiplier (to 4×)." },
      ],
      goal: "<strong>Start every scene, complete the easy ones, then play the carousel.</strong>",
      phases: [
        { num: "Phase 1", title: "Locks and tickets", body: "Road Trip locks, ramp tickets, ALIEN at the captive ball." },
        { num: "Phase 2", title: "Scenes", body: "Carnival games and multiball, FORKY rescue, spinners and jumps." },
        { num: "Phase 3", title: "Wizard", body: "Meet Me at the Carousel, multiplied by scenes completed." },
      ],
      safeShots: [
        { name: "Left ramp", desc: "Feeds a flipper and is the main ticket and game shot." },
        { name: "Captive ball", desc: "Short, safe and advances the wheel." },
      ],
      avoidShots: [
        { name: "Missed jump ramp", desc: "The airborne ramp can send the ball wild; shoot it when lit." },
      ],
      tips: [
        { head: "Unlimited Kickback", body: "If the wheel shows it, it is collected when the ball goes down the left outlane: the kickback then stays lit all ball." },
        { head: "Light Extra Ball", body: "In competition extra balls are off, so spend wheel time on Unlimited Kickback, Super X and Super Loops instead." },
        { head: "Carnival perks", body: "Long ball save and auto restart come first; win games before locking." },
        { head: "Scene multipliers", body: "Each completed scene is +1× in the wizard mode: complete Rescue Forky and the Popcorn Jackpot before you start it." },
      ],
      mistakes: [
        "Locking Carnival balls before winning any games.",
        "Starting the wizard mode with few completed scenes.",
      ],
    },

    hotspots: [
      { x: 30,  y: 30,  type: "key",   label: "LR", name: "Left Ramp", body: "Tickets; carnival games; Rescue Forky; Tiki Party." },
      { x: 41,  y: 31,  type: "key",   label: "SC", name: "Second Chance Scoop", body: "Carnival locks; Mystery; wizard start." },
      { x: 20,  y: 41,  type: "key",   label: "LK", name: "Lock-up & Drop Target (approx.)", body: "Road Trip Multiball." },
      { x: 61,  y: 25,  type: "key",   label: "CB", name: "Captive Ball", body: "ALIEN → wheel; Popcorn and Super Spinner jackpots." },
      { x: 46,  y: 25,  type: "info",  label: "UL", name: "Upper Loop (approx.)", body: "Spins the wheel; Super Loops; Bo Peep." },
      { x: 48,  y: 20,  type: "info",  label: "IV", name: "Inner Voice Saucer", body: "Buzz Quick Multiball." },
      { x: 66,  y: 10,  type: "info",  label: "PB", name: "Buzz Pop Bumpers", body: "To Infinity & Beyond Jets." },
      { x: 64,  y: 41,  type: "key",   label: "JR", name: "Duke Caboom Jump Ramp", body: "Caboom Jackpot; Carnival supers." },
      { x: 83,  y: 49,  type: "key",   label: "FK", name: "FORKY Targets", body: "Light kickback and Rescue Forky." },
      { x: 69,  y: 27,  type: "info",  label: "RR", name: "Right Ramp (approx.)", body: "Tickets; Gabby Gabby Frenzy." },
      { x: 82,  y: 23,  type: "info",  label: "WS", name: "Woody Saucer (approx.)", body: "Skill shot; Hold Bonus X." },
      { x: 52,  y: 38,  type: "info",  label: "GG", name: "Gabby Gabby Target (approx.)", body: "Pop-up target; Gabby Gabby Multiball." },
      { x: 34,  y: 52,  type: "info",  label: "TW", name: "Take A Chance Wheel", body: "Shows the lit wheel award." },
      { x: 25,  y: 10,  type: "info",  label: "LCD", name: "Playfield Screen", body: "Tiki Party; popcorn meter." },
      { x: 10,  y: 71,  type: "safe",  label: "KB", name: "Left Outlane Kickback", body: "Lit by FORKY or Unlimited Kickback." },
      { x: 85,  y: 68,  type: "avoid", label: "RO", name: "Right Outlane", body: "No kickback on this side." },
      { x: 22,  y: 55,  type: "info",  label: "LT", name: "Left Target", body: "Hurry-Up; Super X wheel award." },
    ],
  };
