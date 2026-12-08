  /* ─── ELTON JOHN (JERSEY JACK 2023) ──────────────────────── */
MACHINES['eltonjohn'] = {
    name: "Elton John",  sub: "2023 · Jersey Jack Pinball · Platinum Edition · code 2.04",
    tagline: "15 songs with notes and wardrobe items · Rocka-Box albums and encore modes · Crocodile Rock, Rocket Man and Signature Stage multiballs · 10 milestones to the Final Tour",
    image: "images/elton-john.webp",
    difficulty: "Medium-Hard", diffClass: "diff-medium-hard", era: "Modern",

    /* ── QUICK GUIDE (30–90 s read) ───────────────────────────── */
    quick: {
      goal: "<strong>Earn milestones:</strong> any <strong>4 of 10</strong> light the <strong>Final Tour</strong> wizard mode at the side ramp. Along the way, stack <strong>Crocodile Rock</strong> and <strong>Rocket Man</strong> multiballs (double jackpots) and play the <strong>Signature Stage</strong> multiballs.",
      steps: [
        { title: "Songs",
          body: "A song is always running. Shoot the lit note shots; each of 3 levels lights a wardrobe item at <strong>Backstage</strong> (inner loop from the upper flipper). Third item = <strong>Victory Laps</strong>: every shot 3M–5M until the song ends." },
        { title: "Rocka-Box",
          body: "Knock down the <strong>center drop targets</strong> to fill 9 squares for an album. The <strong>5th album</strong> unlocks five encore modes; playing all five lights Champ Multiball." },
        { title: "Multiballs",
          body: "<strong>Croc:</strong> Tiny Dancer target lights lock at the crocodile VUK (2 locks, then 3). <strong>Rocket Man:</strong> fill 500 fuel, then the rocket kicker. Start one while the other runs for <strong>double jackpots</strong>. <strong>Signature Stage:</strong> spell ELTON JOHN at the 9 star shots, lock 3 in the piano (side ramp)." },
      ],
      shots: [
        { name: "Drop targets", why: "Albums; the 5th unlocks encores." },
        { name: "Backstage", why: "Wardrobe items and Victory Laps." },
        { name: "Side ramp", why: "Piano locks and all wizard modes." },
      ],
      avoid: [
        "Playing the 2023 London tour first: it has no ball save at all. 1970 Hollywood is the easiest.",
        "Draining with Final Tour regions running: mash the action button to cash them.",
      ],
      target: "Milestones (estimates): Croc and Rocket Man multiballs = baseline. A Signature Stage and Victory Laps = good. Final Tour = great. Easiest milestones: one combo, all 3 wardrobe items in a song, Rocket Man with +300 fuel, 2 Croc supers, 3 Honky Cats.",
    },

    info: {
      stats: [
        { label: "Manufacturer", value: "Jersey Jack Pinball" },
        { label: "Year",         value: "2023 (November)" },
        { label: "Design",       value: "Steve Ritchie" },
        { label: "Software",     value: "Bill Grupp (lead), Joe Katz, Duncan Brown, Ted Estes, Jason Allen, Taylor Snyder" },
        { label: "Art",          value: "Christopher Franchi (PE); John Youssi and Jean-Paul de Win (CE)" },
        { label: "Sound",        value: "Pierce Colbert" },
        { label: "CG art director", value: "Joe Katz" },
        { label: "Editions",     value: "Platinum Edition (shown), Collector's Edition" },
        { label: "Code",         value: "2.04 (rulesheet based on 2.03; 2.04 has no rule changes)" },
      ],
      theme: "Elton John's career: 15 playable songs (studio masters), his costumes and his tours from 1970 to 2023.",
      features: [
        { name: "Songs", desc: "Pick one of 15 at game start; later songs are random. Each song has its own note pattern and three levels (yellow, orange, red)." },
        { name: "Wardrobe items", desc: "Collected at Backstage: Double Song (30 s), Double Notes, then Victory Laps (3M per shot, +100K, up to 5M)." },
        { name: "Rocka-Box", desc: "3-bank drop targets fill a 3×3 grid; 26 album awards. Every six albums starts a frenzy (Party, Shuffle, Puzzle)." },
        { name: "Encore modes", desc: "Tiny Targets, Super Bennie and the Jets, Backstage Frenzy, Super Spinners, Piano-Matic. All five → Champ Multiball (scoring × balls in play)." },
        { name: "Crocodile Rock Multiball", desc: "Lock at the crocodile VUK (lit by the Tiny Dancer target). Super at the croc; lock again within 10 s for a double super." },
        { name: "Rocket Man Multiball", desc: "500 fuel lights the rocket kicker. Every extra 100 fuel adds a perk: ball saver, easier super, +1 ball, all jackpots lit." },
        { name: "Signature Stage Multiball", desc: "ELTON JOHN stars light the piano locks. Choose 1970 Hollywood, 1975 Los Angeles, 2009 Las Vegas or 2023 London with the action button. All four → Super Stardom." },
      ],
      scoring: [
        { key: "Victory Laps",        val: "3M per shot, +100K each, up to 5M" },
        { key: "Champ MB super",      val: "20M, 25M, 30M base" },
        { key: "London jackpots",     val: "1M jackpots, 10M supers" },
        { key: "Final Tour city",     val: "4M base at 4 milestones, up to 25M at 10" },
        { key: "Bonus",               val: "Switches, notes, albums, milestones × bonus X (STAR lanes)" },
      ],
      rules: [
        "Skill shot inserts above the plunger: Big Points, Bonus X, Spot Star, Rocket Fuel, Adv. Croc MB. Short plunge to the upper flipper, then Backstage or the side ramp = super skill shot. A full plunge lights the drop targets for an album.",
        "Honky Cat: hit the target near the left eject (1–3 hits) to light the eject; the eject starts a hurry-up at a random shot; make it to earn a left outlane kickback (up to 3 stored; a failed kickback gives a compensation ball save).",
        "Add-a-ball in any multiball: the light hurry-up target near the left eject (once per multiball; relights after a super jackpot).",
        "Croc and Rocket Man stack (double jackpots); Signature Stage locks out other multiballs.",
        "Milestones: 30 albums, SUPERSTAR!, 3 Signature supers in a row, 3 Honky Cats, a combo, all 3 wardrobe items, 2 Croc supers, Rocket Man started with +300 fuel, Super Stardom, Champ MB.",
        "Extra balls (15 piano ramps, frenzy targets, 5 combos) are off in competition.",
      ],
      benchmarks: [
        { score: "Final Tour (estimate)",            label: "Great game" },
        { score: "Signature Stage and Victory Laps", label: "Good game" },
        { score: "Croc and Rocket Man multiballs",   label: "Baseline" },
      ],
      resources: [
        { name: "Rulesheet (Tilt Forums wiki, code 2.03)", url: "https://pinballrulesheets.com/jersey-jack/elton-john-rulesheet.html", icon: "📖" },
        { name: "Jersey Jack Game Page", url: "https://jerseyjackpinball.com/collections/elton-john", icon: "🌐" },
        { name: "Pinside Game Page", url: "https://pinside.com/pinball/machine/elton-john-pe", icon: "🕹️" },
      ],
    },

    strategy: {
      skillShot: "Short plunge to the upper flipper and shoot Backstage or the side ramp for the super skill shot (pick Rocket Fuel or Adv. Croc MB early). Or full plunge and hit any drop target for a quick album.",
      multiball: [
        { name: "Crocodile Rock", locks: "Tiny Dancer target lights lock at the croc VUK.", start: "2nd lock (3rd in later ones).", jackpots: "Flashing shots; super at the croc.", tip: "Lock a ball within 10 s of the super to double it." },
        { name: "Rocket Man", locks: "500 fuel (skill shots, rocket, albums).", start: "Rocket kicker.", jackpots: "7 unique shots light the super at the rocket.", tip: "Collect 300–400 fuel first: +1 ball (300 = milestone) and all jackpots lit." },
        { name: "Signature Stage", locks: "Spell ELTON JOHN; lock 3 in the piano.", start: "Side ramp, choose a year.", jackpots: "Loop the side ramp for supers (+1× each loop).", tip: "Play 1970 first; save London for last." },
      ],
      goal: "<strong>Albums and fuel early, stacked multiballs, then milestones into the Final Tour.</strong>",
      phases: [
        { num: "Phase 1", title: "Setup", body: "Drop targets for albums, Tiny Dancer for croc locks, fuel." },
        { num: "Phase 2", title: "Stack", body: "Croc + Rocket Man for double jackpots; Victory Laps in songs." },
        { num: "Phase 3", title: "Tour", body: "Four milestones, then the Final Tour; cash regions with the button." },
      ],
      safeShots: [
        { name: "Drop targets", desc: "Big target bank in the center; albums and frenzies." },
        { name: "Backstage", desc: "Repeatable from the upper flipper." },
      ],
      avoidShots: [
        { name: "Far-side shots in Pinball Wizard", desc: "Left eject and rocket score 1.5× but are risky." },
      ],
      tips: [
        { head: "Combos", body: "One combo is a milestone: start with a star shot and follow the yellow-lit stars." },
        { head: "Honky Cat", body: "Earn kickbacks early; three hurry-ups are also a milestone." },
        { head: "Final Tour", body: "More milestones mean more cities and a higher base; you can abort it with the action button to collect more first (it then needs another milestone to relight)." },
        { head: "Champ Multiball", body: "Scoring is multiplied by balls in play (up to 2.5× with 5): add balls before shooting jackpots." },
      ],
      mistakes: [
        "Starting Rocket Man the moment it lights instead of building fuel perks.",
        "Letting a song end with wardrobe items uncollected.",
      ],
    },

    hotspots: [
      { x: 50,  y: 6,   type: "key",   label: "PN", name: "Piano Lock (side ramp)", body: "Signature Stage locks; wizard modes." },
      { x: 56,  y: 27,  type: "key",   label: "RB", name: "Rocka-Box Drop Targets", body: "Albums; encore modes; frenzies." },
      { x: 29.5, y: 35.5,  type: "key",   label: "TD", name: "Tiny Dancer Target", body: "Lights croc lock." },
      { x: 75.5, y: 21,  type: "key",   label: "CR", name: "Crocodile VUK", body: "Croc locks and supers." },
      { x: 81,  y: 49.5, type: "info",  label: "RK", name: "Rocket Kicker", body: "Rocket Man Multiball; fuel." },
      { x: 52,  y: 14,  type: "info",  label: "PB", name: "Bennie and the Jets Bumpers", body: "Super Bennie encore." },
      { x: 80,  y: 44.5,  type: "info",  label: "UF", name: "Upper Flipper", body: "Backstage and side ramp." },
      { x: 33.5, y: 23.5, type: "key",   label: "BS", name: "Backstage (approx.)", body: "Wardrobe items; Victory Laps." },
      { x: 33.5, y: 17.5, type: "info",  label: "LR", name: "Left Ramp", body: "Note shot; spinner in front." },
      { x: 22.5, y: 37,  type: "info",  label: "LO", name: "Left Orbit", body: "Feeds the jets." },
      { x: 15.5, y: 47,  type: "info",  label: "LE", name: "Left Eject", body: "Honky Cat hurry-up; add-a-ball target nearby." },
      { x: 11,  y: 68,  type: "safe",  label: "KB", name: "Left Outlane Kickback", body: "Earned from Honky Cat." },
      { x: 81.5, y: 68,  type: "avoid", label: "RO", name: "Right Outlane", body: "Drain risk." },
      { x: 32,  y: 30.5, type: "key",   label: "SR", name: "Side (Piano) Ramp Entrance (approx.)", body: "Piano locks; super jackpot loops; wizard modes." },
      { x: 62,  y: 15.5, type: "info",  label: "RR", name: "Right Ramp", body: "Spinner in front; notes." },
      { x: 82,  y: 26,  type: "info",  label: "RO2", name: "Right Orbit (approx.)", body: "Feeds the jets." },
      { x: 20,  y: 47,  type: "info",  label: "HT", name: "Light Hurry-Up Target", body: "Honky Cat; add-a-ball." },
    ],
  };
