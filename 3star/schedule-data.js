/* ============================================================
   3-STAR DYNASTY — SCHEDULE DATA
   ------------------------------------------------------------
   Transcribed from in-game "Team Schedule" screenshots, 2 per
   team (weeks 0-8 and weeks 8-16), overlap deduped by hand.
   Snapshot taken 2026-07-21, mid Week 0.

   All 15 coaches are represented. Every user-vs-user matchup was
   cross-checked against BOTH coaches' screenshots and the home/away
   sides agree in all cases.

   WEEK MAPPING. The in-game table lists rows 0-14, then
   "Conf Champ", then 16. This file follows the convention the
   main dynasty already uses and that script.js's weekLabel()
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
   The trailing in-game row 16 (a post-CCG bye for everyone) is
   not carried over — nothing renders it.

   STADIUMS. Record the venue on EVERY game row, home and away
   alike, the way main/schedule-data.js does. The 2027 Team
   Schedule screen has a STADIUM column, so it is transcribed
   straight off the screenshot: the home team's venue on a home
   game, the host's venue on a road game, the neutral site on a
   neutral game. (The 2026 screens had no such column, which is
   why seasons/2026/schedule-data.js carries none — that was a
   limit of the screenshot, not a house style. Don't re-inherit
   it.) script.js still treats stadium as optional, so a row that
   genuinely has no venue on screen may omit it.

   SCORES. Week 0 finals are recorded as teamScore/opponentScore
   from that team's own perspective. Every week 0 result so far is
   against a CPU opponent, so there's no second entry to keep in
   sync. Once a user-vs-user game goes final, add the score to BOTH
   teams' entries or it'll only show on one coach's schedule.

   NAME NOTE: Pittsburgh's week 1 opponent is "Miami University"
   (the Ohio RedHawks) — distinct from "Miami" (the ACC Hurricanes),
   who appear on the North Carolina, Pittsburgh and Virginia Tech
   schedules. Both are spelled as the game spells them; don't
   collapse them into one name.

   CONFERENCES use this league's custom realignment, matching
   league-data.js (ACC / SEC / XII / B1G) — James Madison, North
   Texas, Charlotte and North Dakota State really are in the SEC
   here. Don't "correct" them to stock alignment.
   ============================================================ */
const TEAM_SCHEDULES = [
  /* ---------------------------- ACC ---------------------------- */
  {
    team: "California",
    conference: "ACC",
    weeks: [
      { week: 0, opponent: "San Diego State", location: "vs", stadium: "California Memorial Stadium", teamScore: 33, opponentScore: 7 },
      { week: 1, opponent: "Washington State", location: "at", stadium: "Gesa Field", teamScore: 38, opponentScore: 31 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "UCLA", location: "vs", stadium: "California Memorial Stadium", teamScore: 42, opponentScore: 7 },
      { week: 4, opponent: "Virginia Tech", location: "at", stadium: "Lane Stadium", teamScore: 24, opponentScore: 28 },
      { week: 5, opponent: "Wake Forest", location: "vs", stadium: "California Memorial Stadium" },
      { week: 6, opponent: "James Madison", location: "at", stadium: "Bridgeforth Stadium" },
      { week: 7, opponent: "Clemson", location: "at", stadium: "Clemson Memorial Stadium" },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Boston College", location: "vs", stadium: "California Memorial Stadium" },
      { week: 10, opponent: "Syracuse", location: "vs", stadium: "California Memorial Stadium" },
      { week: 11, opponent: "Duke", location: "vs", stadium: "California Memorial Stadium" },
      { week: 12, opponent: "Florida State", location: "at", stadium: "Doak Campbell Stadium" },
      { week: 13, opponent: "Miami", location: "vs", stadium: "California Memorial Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "North Carolina",
    conference: "ACC",
    /* No 2029 schedule: EHDC12 is inactive, so this team is CPU
       all season. */
    weeks: [
    ],
  },
  {
    team: "Georgia Tech",
    conference: "ACC",
    /* Oldarmy324's team from 2028 (he coached Pittsburgh through 2027). */
    weeks: [
      { week: 0, opponent: "Oklahoma", location: "vs", stadium: "Bobby Dodd Stadium", teamScore: 66, opponentScore: 14 },
      { week: 1, opponent: "Ohio State", location: "at", stadium: "Ohio Stadium", teamScore: 27, opponentScore: 20 },
      { week: 2, opponent: "Louisville", location: "vs", stadium: "Bobby Dodd Stadium", teamScore: 59, opponentScore: 8 },
      { week: 3, opponent: "NC State", location: "at", stadium: "Carter-Finley Stadium", teamScore: 64, opponentScore: 0 },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "Miami", location: "at", stadium: "Hard Rock Stadium" },
      { week: 6, opponent: "SMU", location: "vs", stadium: "Bobby Dodd Stadium" },
      { week: 7, opponent: "Florida State", location: "at", stadium: "Doak Campbell Stadium" },
      { week: 8, opponent: "Virginia", location: "vs", stadium: "Bobby Dodd Stadium" },
      { week: 9, opponent: "Clemson", location: "at", stadium: "Clemson Memorial Stadium" },
      { week: 10, note: "BYE" },
      { week: 11, opponent: "Virginia Tech", location: "at", stadium: "Lane Stadium" },
      { week: 12, opponent: "Pittsburgh", location: "vs", stadium: "Bobby Dodd Stadium" },
      { week: 13, opponent: "Georgia", location: "vs", stadium: "Bobby Dodd Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "James Madison",
    conference: "ACC",
    /* Moved from the SEC to the ACC for 2029, matching the in-game
       schedule screen and league-data.js. */
    weeks: [
      { week: 0, opponent: "Missouri", location: "at", stadium: "Faurot Field at Memorial Stadium", teamScore: 32, opponentScore: 27 },
      { week: 1, opponent: "Duke", location: "at", stadium: "Wallace Wade Stadium", teamScore: 37, opponentScore: 34 },
      { week: 2, opponent: "Wisconsin", location: "vs", stadium: "Bridgeforth Stadium", teamScore: 28, opponentScore: 24 },
      { week: 3, opponent: "Old Dominion", location: "vs", stadium: "Bridgeforth Stadium", teamScore: 54, opponentScore: 17 },
      { week: 4, note: "BYE" },
      { week: 5, note: "BYE" },
      { week: 6, opponent: "California", location: "vs", stadium: "Bridgeforth Stadium" },
      { week: 7, opponent: "Stanford", location: "at", stadium: "Stanford Stadium" },
      { week: 8, opponent: "North Carolina", location: "vs", stadium: "Bridgeforth Stadium" },
      { week: 9, opponent: "Louisville", location: "vs", stadium: "Bridgeforth Stadium" },
      { week: 10, opponent: "Pittsburgh", location: "at", stadium: "Acrisure Stadium" },
      { week: 11, opponent: "NC State", location: "vs", stadium: "Bridgeforth Stadium" },
      { week: 12, opponent: "Wake Forest", location: "at", stadium: "Allegacy Federal Credit Union Stadium" },
      { week: 13, opponent: "Boston College", location: "at", stadium: "Alumni Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Pittsburgh",
    conference: "ACC",
    /* No 2028 schedule: Oldarmy324 moved to Georgia Tech, so this team is
       CPU all season. */
    weeks: [
    ],
  },
  {
    team: "Virginia Tech",
    conference: "ACC",
    /* No 2027 schedule: Cleveland is inactive, so this team is CPU
       all season and no screenshot is taken for it. */
    weeks: [
    ],
  },

  /* ---------------------------- B1G ---------------------------- */
  {
    team: "Maryland",
    conference: "B1G",
    /* Trick whitey left the league during championship week
       (departedAfterWeek: 14 in league-data.js). Weeks 0-14 are his
       and stay head-to-head. The Week 15 Big Ten Championship is not:
       Maryland was CPU by then and Salzy played the CPU, so that
       42-38 must not enter either coach's H2H record or power-poll
       window. isLeagueTeam("Maryland", 15) returns false, which is
       what keeps that true. The result is transcribed on both blocks
       anyway so the By Team pages agree with each other. */
    /* No 2027 schedule: Trick whitey is inactive, so this team is CPU
       all season and no screenshot is taken for it. */
    weeks: [
    ],
  },
  {
    team: "North Dakota State",
    conference: "B1G",
    /* Moved from the SEC to the B1G for 2027, matching the in-game
       schedule screen ("7th in Big Ten Division 1") and league-data.js. */
    weeks: [
      { week: 0, opponent: "Houston", location: "vs", stadium: "North Dakota State Stadium", teamScore: 37, opponentScore: 34 },
      { week: 1, note: "BYE" },
      { week: 2, opponent: "Baylor", location: "at", stadium: "McLane Stadium", teamScore: 38, opponentScore: 34 },
      { week: 3, opponent: "BYU", location: "vs", stadium: "North Dakota State Stadium", teamScore: 54, opponentScore: 14 },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "Ohio State", location: "vs", stadium: "North Dakota State Stadium" },
      { week: 6, opponent: "Washington", location: "at", stadium: "Husky Stadium" },
      { week: 7, opponent: "Rutgers", location: "vs", stadium: "North Dakota State Stadium" },
      { week: 8, opponent: "Oregon", location: "at", stadium: "Autzen Stadium" },
      { week: 9, opponent: "Iowa", location: "vs", stadium: "North Dakota State Stadium" },
      { week: 10, opponent: "Cincinnati", location: "at", stadium: "Nippert Stadium" },
      { week: 11, opponent: "Illinois", location: "at", stadium: "Gies Memorial Stadium" },
      { week: 12, opponent: "Northwestern", location: "vs", stadium: "North Dakota State Stadium" },
      { week: 13, opponent: "Oregon State", location: "vs", stadium: "North Dakota State Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Oregon State",
    conference: "B1G",
    weeks: [
      { week: 0, opponent: "Stanford", location: "vs", stadium: "Reser Stadium", teamScore: 38, opponentScore: 10 },
      { week: 1, opponent: "Sacramento State", location: "vs", stadium: "Reser Stadium", teamScore: 52, opponentScore: 0 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Wisconsin", location: "at", stadium: "Camp Randall Stadium", teamScore: 34, opponentScore: 24 },
      { week: 4, opponent: "Michigan", location: "vs", stadium: "Reser Stadium", teamScore: 43, opponentScore: 31 },
      { week: 5, note: "BYE" },
      { week: 6, opponent: "Houston", location: "vs", stadium: "Reser Stadium" },
      { week: 7, opponent: "Michigan State", location: "at", stadium: "Spartan Stadium" },
      { week: 8, opponent: "Purdue", location: "vs", stadium: "Reser Stadium" },
      { week: 9, opponent: "Nebraska", location: "vs", stadium: "Reser Stadium" },
      { week: 10, opponent: "Wake Forest", location: "at", stadium: "Allegacy Federal Credit Union Stadium" },
      { week: 11, opponent: "Ohio State", location: "at", stadium: "Ohio Stadium" },
      { week: 12, opponent: "Rutgers", location: "vs", stadium: "Reser Stadium" },
      { week: 13, opponent: "North Dakota State", location: "at", stadium: "North Dakota State Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Rutgers",
    conference: "B1G",
    /* Miles has the spot for all of 2027 — the mid-season handover and
       the CPU weeks it created belong to 2026 and live in
       seasons/2026/. */
    weeks: [
      { week: 0, opponent: "Pittsburgh", location: "vs", stadium: "SHI Stadium", teamScore: 38, opponentScore: 28 },
      { week: 1, opponent: "Navy", location: "vs", stadium: "SHI Stadium", teamScore: 29, opponentScore: 27 },
      { week: 2, opponent: "Georgia", location: "at", stadium: "Sanford Stadium", teamScore: 28, opponentScore: 20 },
      { week: 3, opponent: "Central Michigan", location: "vs", stadium: "SHI Stadium", teamScore: 42, opponentScore: 10 },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "Nebraska", location: "vs", stadium: "SHI Stadium" },
      { week: 6, opponent: "Ohio State", location: "at", stadium: "Ohio Stadium" },
      { week: 7, opponent: "North Dakota State", location: "at", stadium: "North Dakota State Stadium" },
      { week: 8, opponent: "Iowa", location: "vs", stadium: "SHI Stadium" },
      { week: 9, opponent: "Northwestern", location: "at", stadium: "Ryan Field" },
      { week: 10, opponent: "Penn State", location: "vs", stadium: "SHI Stadium" },
      { week: 11, note: "BYE" },
      { week: 12, opponent: "Oregon State", location: "at", stadium: "Reser Stadium" },
      { week: 13, opponent: "Maryland", location: "at", stadium: "SECU Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Wisconsin",
    conference: "B1G",
    weeks: [
      { week: 0, opponent: "Miami", location: "vs", stadium: "Camp Randall Stadium", teamScore: 55, opponentScore: 10 },
      { week: 1, note: "BYE" },
      { week: 2, opponent: "James Madison", location: "at", stadium: "Bridgeforth Stadium", teamScore: 24, opponentScore: 28 },
      { week: 3, opponent: "Oregon State", location: "vs", stadium: "Camp Randall Stadium", teamScore: 24, opponentScore: 34 },
      { week: 4, opponent: "Tennessee", location: "vs", stadium: "Camp Randall Stadium", teamScore: 34, opponentScore: 7 },
      { week: 5, opponent: "UCLA", location: "at", stadium: "Rose Bowl Stadium" },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "Maryland", location: "vs", stadium: "Camp Randall Stadium" },
      { week: 8, opponent: "East Carolina", location: "vs", stadium: "Camp Randall Stadium" },
      { week: 9, opponent: "USC", location: "vs", stadium: "Camp Randall Stadium" },
      { week: 10, opponent: "Washington", location: "at", stadium: "Husky Stadium" },
      { week: 11, opponent: "Penn State", location: "at", stadium: "West Shore Home Field at Beaver Stadium" },
      { week: 12, opponent: "Oregon", location: "vs", stadium: "Camp Randall Stadium" },
      { week: 13, opponent: "Minnesota", location: "at", stadium: "Huntington Bank Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },

  /* ---------------------------- XII ---------------------------- */
  {
    team: "Baylor",
    conference: "XII",
    weeks: [
    ],
  },
  {
    team: "Colorado",
    conference: "XII",
    weeks: [
      { week: 0, opponent: "Boise State", location: "vs", stadium: "Folsom Field", teamScore: 69, opponentScore: 24 },
      { week: 1, opponent: "Arizona", location: "vs", stadium: "Folsom Field", teamScore: 42, opponentScore: 21 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Colorado State", location: "at", stadium: "Canvas Stadium", teamScore: 45, opponentScore: 7 },
      { week: 4, opponent: "Baylor", location: "vs", stadium: "Folsom Field" },
      { week: 5, opponent: "Arizona State", location: "at", stadium: "Mountain America Stadium" },
      { week: 6, opponent: "Cincinnati", location: "at", stadium: "Nippert Stadium" },
      { week: 7, opponent: "Kansas State", location: "vs", stadium: "Folsom Field" },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Houston", location: "at", stadium: "TDECU Stadium" },
      { week: 10, opponent: "West Virginia", location: "at", stadium: "Milan Puskar Stadium" },
      { week: 11, opponent: "Iowa State", location: "at", stadium: "Jack Trice Stadium" },
      { week: 12, opponent: "LSU", location: "vs", stadium: "Folsom Field" },
      { week: 13, opponent: "UCF", location: "vs", stadium: "Folsom Field" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Iowa State",
    conference: "XII",
    weeks: [
      { week: 0, opponent: "Tulane", location: "vs", stadium: "Jack Trice Stadium", teamScore: 38, opponentScore: 14 },
      { week: 1, opponent: "Texas Tech", location: "at", stadium: "Jones Stadium", teamScore: 35, opponentScore: 24 },
      { week: 2, opponent: "Iowa", location: "vs", stadium: "Jack Trice Stadium", teamScore: 35, opponentScore: 3 },
      { week: 3, opponent: "Missouri", location: "vs", stadium: "Jack Trice Stadium", teamScore: 42, opponentScore: 10 },
      { week: 4, opponent: "West Virginia", location: "at", stadium: "Milan Puskar Stadium", teamScore: 21, opponentScore: 7 },
      { week: 5, opponent: "Utah", location: "vs", stadium: "Jack Trice Stadium" },
      { week: 6, opponent: "Ole Miss", location: "vs", stadium: "Jack Trice Stadium" },
      { week: 7, opponent: "Houston", location: "at", stadium: "TDECU Stadium" },
      { week: 8, opponent: "Arizona State", location: "vs", stadium: "Jack Trice Stadium" },
      { week: 9, opponent: "TCU", location: "at", stadium: "Amon G. Carter Stadium" },
      { week: 10, note: "BYE" },
      { week: 11, opponent: "Colorado", location: "vs", stadium: "Jack Trice Stadium" },
      { week: 12, opponent: "BYU", location: "at", stadium: "LaVell Edwards Stadium" },
      { week: 13, note: "BYE" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },

  /* ---------------------------- SEC ---------------------------- */
  {
    team: "Charlotte",
    conference: "SEC",
    /* No 2029 schedule: wacky9speedy is inactive, so this team is CPU
       all season. */
    weeks: [
    ],
  },
  {
    team: "Mississippi State",
    conference: "SEC",
    /* Trick whitey's team from 2028 (he coached Maryland through
       week 14 of 2027). */
    weeks: [
      { week: 0, opponent: "Clemson", location: "vs", stadium: "Davis Wade Stadium", teamScore: 33, opponentScore: 7 },
      { week: 1, opponent: "Louisiana Tech", location: "vs", stadium: "Davis Wade Stadium", teamScore: 77, opponentScore: 3 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Vanderbilt", location: "at", stadium: "FirstBank Stadium", teamScore: 59, opponentScore: 7 },
      { week: 4, opponent: "Kent State", location: "vs", stadium: "Davis Wade Stadium", teamScore: 65, opponentScore: 9 },
      { week: 5, opponent: "Tennessee", location: "at", stadium: "Neyland Stadium" },
      { week: 6, opponent: "Alabama", location: "vs", stadium: "Davis Wade Stadium" },
      { week: 7, opponent: "Georgia", location: "at", stadium: "Sanford Stadium" },
      { week: 8, opponent: "Indiana", location: "vs", stadium: "Davis Wade Stadium" },
      { week: 9, note: "BYE" },
      { week: 10, opponent: "LSU", location: "vs", stadium: "Davis Wade Stadium" },
      { week: 11, opponent: "Auburn", location: "at", stadium: "Jordan-Hare Stadium" },
      { week: 12, opponent: "Texas", location: "vs", stadium: "Davis Wade Stadium" },
      { week: 13, opponent: "Ole Miss", location: "vs", stadium: "Davis Wade Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Oklahoma State",
    conference: "SEC",
    /* Moved from the XII to the SEC for 2029, matching the in-game
       schedule screen and league-data.js. */
    weeks: [
      { week: 0, opponent: "Nebraska", location: "vs", stadium: "Boone Pickens Stadium", teamScore: 34, opponentScore: 28 },
      { week: 1, opponent: "Tulsa", location: "vs", stadium: "Boone Pickens Stadium", teamScore: 42, opponentScore: 19 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "LSU", location: "at", stadium: "Tiger Stadium", teamScore: 52, opponentScore: 10 },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "Texas", location: "at", stadium: "Texas Memorial Stadium" },
      { week: 6, opponent: "South Carolina", location: "vs", stadium: "Boone Pickens Stadium" },
      { week: 7, opponent: "Oklahoma", location: "vs", stadium: "Boone Pickens Stadium" },
      { week: 8, opponent: "Florida", location: "vs", stadium: "Boone Pickens Stadium" },
      { week: 9, opponent: "Georgia", location: "at", stadium: "Sanford Stadium" },
      { week: 10, opponent: "USC", location: "at", stadium: "Los Angeles Memorial Coliseum" },
      { week: 11, opponent: "Kentucky", location: "vs", stadium: "Boone Pickens Stadium" },
      { week: 12, opponent: "Ole Miss", location: "at", stadium: "Vaught-Hemingway Stadium" },
      { week: 13, opponent: "Baylor", location: "vs", stadium: "Boone Pickens Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "North Texas",
    conference: "SEC",
    /* No 2027 schedule: DiabeticSnail22 is inactive, so this team is CPU
       all season and no screenshot is taken for it. */
    weeks: [
    ],
  },
  {
    team: "UCF",
    conference: "SEC",
    /* Moved from the XII to the SEC for 2027, matching the in-game
       schedule screen ("2nd in SEC Division 1") and league-data.js. */
    /* No 2028 schedule: EYEDONTPULL19 is inactive, so this team is CPU
       all season. */
    weeks: [
    ],
  },
];

/* Schedule-team-name -> roster-team-name, for cases where the
   in-game team name doesn't match the sign-up sheet verbatim.

   Empty on purpose: every team above is written with the same
   expanded name league-data.js uses, so nothing needs remapping.
   If a future screenshot is transcribed with shorthand (e.g. "Cal",
   "NDSU", "VA Tech"), either expand it while transcribing or add
   the mapping here — validateData() logs a console warning for any
   schedule team no coach claims. */
const SCHEDULE_TEAM_ALIASES = {};
