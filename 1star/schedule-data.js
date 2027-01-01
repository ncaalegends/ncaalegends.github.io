/* ============================================================
   1-STAR DYNASTY — SCHEDULE DATA
   ------------------------------------------------------------
   2029 SEASON: transcribed 2027-01-01 from the in-game Team
   Schedule screen at Week 0 (no games played yet).

   2028 SEASON (archived in seasons/2028/). Transcribed 2026-10-28 from in-game "Custom
   Schedule" screenshots, 2 per team (weeks 0-8 and weeks 7-15),
   overlap deduped. These are the league owner's final schedules —
   transcribed as shown, nothing moved or swapped. Snapshot taken
   2028 preseason; no row carries a result yet.

   All 9 coaches are represented. Every user-vs-user matchup was
   cross-checked against BOTH coaches' screenshots and the
   home/away sides agree in all cases (10 league games total):
   New Glarus-Westeros w3, Patriot Tech-Westeros w5, Wawa-Westeros
   w6, Minneapolis-North Shore w9, Baldwin Wallace-Appalachian
   State w9, North Shore-New Glarus w10, Dillon-Baldwin Wallace
   w12, Dillon-Appalachian State w13, Minneapolis-New Glarus w13,
   Patriot Tech-Wawa w13. Seven coaches have two league games;
   New Glarus and Westeros have three.

   North Shore's week 4 "FCS West" is on the final schedule and is
   kept as the game spells it.

   In-game AP ranks shown beside opponents are preseason and not
   carried over — the site takes ranks from top25-data.js.

   WEEK MAPPING. The in-game table lists rows 0-14, then
   "Conf Champ", then 16. This file follows the convention the
   main and 3-star dynasties use and that script.js's weekLabel()
   expects:
       weeks 0-13   regular season games
       week 14      Army-Navy Week
       week 15      conference championship
       weeks 16-19  Bowl Weeks 1-4 (CFP rounds + bowls)

   THE POSTSEASON LIVES HERE TOO — weeks 15-19. A conference
   championship, a bowl or a CFP round that a COACHED team played is
   an ordinary row on that team's schedule, with three optional extra
   fields:

     neutral: true      no true home team. home/away still decide
                        which score is which; the row renders "VS" at
                        the named stadium rather than claiming "AT".
     title: "Rose Bowl" the game's own name. Replaces the week number
                        in the schedule row and the card footer.
     round: "cfp-qf"    the machine-readable round id. One of:
                        ccg, bowl-w1, bowl-w2,
                        cfp-r1, cfp-qf, cfp-sf, cfp-nc

   `round` IS LOAD-BEARING AND `title` IS NOT. Conference titles, CFP
   appearances and national championships on the roster cards are
   derived by matching `round`; a bowl game with a title and no round
   renders correctly and earns nothing. The round is never inferred
   from the title, because a sponsor renaming a bowl would silently
   stop counting it.

     { week: 17, opponent: "Miami", location: "vs", neutral: true,
       stadium: "AT&T Stadium", title: "Cotton Bowl", round: "cfp-qf",
       teamScore: 31, opponentScore: 24 }

   A game between two teams NOBODY coaches — most of the CFP bracket
   — has no coach's schedule to live on and goes in
   postseason-data.js instead.
   Week 14 (Army-Navy Week) and week 15 (conference championship)
   are written as note rows for all nine teams; nobody has
   qualified for a championship yet, so week 15 is "BYE".

   TEAM NAMES. The roster names in league-data.js are the short
   location-only names (no mascot) — "Baldwin Wallace", "North
   Shore", "Wawa University", "Westeros", "Patriot Tech",
   "Minneapolis", "New Glarus", "Dillon" — which is also close to
   what the in-game Team Schedule screen shows. Spell them exactly
   that way here so validateData() resolves them without aliases.
   Mascots live in the logo art, not the name.

   STADIUMS. The Team Schedule screen doesn't display venue, so
   stadium is intentionally omitted. script.js treats it as
   optional (renders an empty span). Can be filled in per entry
   later if it's wanted.

   SCORES. None yet — every row still shows a kickoff time rather
   than a result. When a game goes final, add teamScore /
   opponentScore from THAT team's own perspective. For a
   user-vs-user game, add it to BOTH teams' entries or it'll only
   show on one coach's schedule.

   NAME NOTES
     - "Miami University" (the Ohio RedHawks, MAC) appears on the
       Minneapolis and North Shore schedules. It is NOT "Miami"
       (the ACC Hurricanes). Don't collapse them.
     - FCS opponents are regional placeholders — FCS Southeast,
       FCS Midwest, FCS East — and are spelled as the game
       spells them.

   CONFERENCES match league-data.js: Sun Belt, MAC and CUSA. Each
   of these teams replaced a stock team in that league, so the
   alignment is stock; only the team identities are custom.
   ============================================================ */
const TEAM_SCHEDULES = [
  /* -------------------------- SUN BELT -------------------------- */
  {
    team: "Baldwin Wallace",
    conference: "Sun Belt",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "FCS West", location: "vs" },
      { week: 2, opponent: "UCF", location: "at" },
      { week: 3, opponent: "Wisconsin", location: "vs" },
      { week: 4, opponent: "Oregon", location: "at" },
      { week: 5, opponent: "Nebraska", location: "vs" },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "Northwestern", location: "at" },
      { week: 8, opponent: "Michigan", location: "vs" },
      { week: 9, opponent: "Rice", location: "vs" },
      { week: 10, opponent: "Penn State", location: "at" },
      { week: 11, opponent: "Minnesota", location: "at" },
      { week: 12, opponent: "Dillon", location: "vs" },
      { week: 13, opponent: "New Glarus", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    /* Added 2026-07-27 from Scuba's two Team Schedule screenshots
       (weeks 0-8, weeks 8-16). Both league games check out against
       the other coach's transcription: Baldwin Wallace already had
       week 13 "vs Appalachian State" and Dillon week 9 "vs", and
       this schedule reads "at" for both. The in-game screen renders
       Baldwin Wallace as "BaldwinWallace" with no space; expanded
       here to the roster spelling per the TEAM NAMES note above. */
    team: "Appalachian State",
    conference: "Sun Belt",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "North Shore", location: "vs" },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Oklahoma State", location: "at" },
      { week: 4, opponent: "FCS Midwest", location: "vs" },
      { week: 5, opponent: "Texas Tech", location: "vs" },
      { week: 6, opponent: "Utah", location: "vs" },
      { week: 7, opponent: "Kansas State", location: "at" },
      { week: 8, opponent: "Baylor", location: "at" },
      { week: 9, opponent: "Arizona State", location: "vs" },
      { week: 10, opponent: "UConn", location: "at" },
      { week: 11, opponent: "Kansas", location: "at" },
      { week: 12, opponent: "Wawa University", location: "vs" },
      { week: 13, opponent: "Dillon", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Dillon",
    conference: "Sun Belt",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "FCS Southeast", location: "vs" },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Baylor", location: "vs" },
      { week: 4, opponent: "Nebraska", location: "at" },
      { week: 5, opponent: "Northwestern", location: "vs" },
      { week: 6, opponent: "Michigan", location: "at" },
      { week: 7, opponent: "Minnesota", location: "vs" },
      { week: 8, opponent: "New Glarus", location: "at" },
      { week: 9, opponent: "Indiana", location: "at" },
      { week: 10, opponent: "Oregon", location: "vs" },
      { week: 11, opponent: "Ohio State", location: "vs" },
      { week: 12, opponent: "Baldwin Wallace", location: "at" },
      { week: 13, opponent: "Appalachian State", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },

  /* ---------------------------- MAC ---------------------------- */
  {
    team: "Minneapolis",
    conference: "MAC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Clemson", location: "vs" },
      { week: 2, opponent: "FCS East", location: "vs" },
      { week: 3, opponent: "Boston College", location: "at" },
      { week: 4, opponent: "Georgia", location: "at" },
      { week: 5, opponent: "SMU", location: "vs" },
      { week: 6, opponent: "TCU", location: "vs" },
      { week: 7, opponent: "NC State", location: "at" },
      { week: 8, opponent: "North Carolina", location: "vs" },
      { week: 9, opponent: "Georgia Tech", location: "at" },
      { week: 10, note: "BYE" },
      { week: 11, opponent: "Patriot Tech", location: "vs" },
      { week: 12, opponent: "Westeros", location: "at" },
      { week: 13, opponent: "Miami", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "New Glarus",
    conference: "MAC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "FCS Southeast", location: "vs" },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Michigan", location: "vs" },
      { week: 4, opponent: "Minnesota", location: "at" },
      { week: 5, opponent: "Michigan State", location: "at" },
      { week: 6, opponent: "Ohio State", location: "vs" },
      { week: 7, opponent: "Iowa", location: "at" },
      { week: 8, opponent: "Dillon", location: "vs" },
      { week: 9, opponent: "SMU", location: "at" },
      { week: 10, opponent: "Nebraska", location: "vs" },
      { week: 11, opponent: "Delaware", location: "vs" },
      { week: 12, opponent: "Northwestern", location: "vs" },
      { week: 13, opponent: "Baldwin Wallace", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "North Shore",
    conference: "MAC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Appalachian State", location: "at" },
      { week: 2, opponent: "Wawa University", location: "vs" },
      { week: 3, opponent: "FCS West", location: "vs" },
      { week: 4, opponent: "Colorado State", location: "at" },
      { week: 5, opponent: "Kansas", location: "at" },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "Houston", location: "vs" },
      { week: 8, opponent: "Arizona", location: "at" },
      { week: 9, opponent: "TCU", location: "at" },
      { week: 10, opponent: "Colorado", location: "vs" },
      { week: 11, opponent: "BYU", location: "vs" },
      { week: 12, opponent: "UConn", location: "at" },
      { week: 13, opponent: "Iowa State", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },

  /* ---------------------------- CUSA --------------------------- */
  {
    team: "Patriot Tech",
    conference: "CUSA",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Boston College", location: "vs" },
      { week: 2, opponent: "SMU", location: "at" },
      { week: 3, opponent: "FCS East", location: "vs" },
      { week: 4, opponent: "USF", location: "vs" },
      { week: 5, opponent: "NC State", location: "vs" },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "North Carolina", location: "at" },
      { week: 8, opponent: "Georgia Tech", location: "vs" },
      { week: 9, opponent: "Michigan State", location: "vs" },
      { week: 10, opponent: "Miami", location: "at" },
      { week: 11, opponent: "Minneapolis", location: "at" },
      { week: 12, opponent: "Florida State", location: "vs" },
      { week: 13, opponent: "Westeros", location: "vs" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Wawa University",
    conference: "CUSA",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Navy", location: "at" },
      { week: 2, opponent: "North Shore", location: "at" },
      { week: 3, opponent: "Florida Atlantic", location: "vs" },
      { week: 4, opponent: "FCS Southeast", location: "vs" },
      { week: 5, opponent: "Houston", location: "at" },
      { week: 6, opponent: "Arizona", location: "vs" },
      { week: 7, opponent: "Colorado", location: "at" },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Iowa State", location: "vs" },
      { week: 10, opponent: "BYU", location: "at" },
      { week: 11, opponent: "Arizona State", location: "vs" },
      { week: 12, opponent: "Appalachian State", location: "at" },
      { week: 13, opponent: "Utah", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Westeros",
    conference: "CUSA",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "South Carolina", location: "vs" },
      { week: 2, opponent: "Indiana", location: "at" },
      { week: 3, opponent: "SMU", location: "vs" },
      { week: 4, opponent: "NC State", location: "at" },
      { week: 5, opponent: "FCS Northwest", location: "vs" },
      { week: 6, opponent: "North Carolina", location: "vs" },
      { week: 7, opponent: "Georgia Tech", location: "at" },
      { week: 8, opponent: "Miami", location: "vs" },
      { week: 9, opponent: "Florida State", location: "at" },
      { week: 10, note: "BYE" },
      { week: 11, opponent: "Pittsburgh", location: "vs" },
      { week: 12, opponent: "Minneapolis", location: "vs" },
      { week: 13, opponent: "Patriot Tech", location: "at" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
];

/* Schedule-team-name -> roster-team-name, for cases where the
   in-game team name doesn't match the sign-up sheet verbatim.

   Empty on purpose: the short names the Team Schedule screen shows
   were expanded to full roster names during transcription, so
   nothing needs remapping. If a future screenshot is transcribed
   with shorthand (e.g. "Wawa Universit", "BaldwinWallace"), either
   expand it while transcribing or add the mapping here —
   validateData() logs a console warning for any schedule team no
   coach claims. */
const SCHEDULE_TEAM_ALIASES = {};
