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
      { week: 0, opponent: "South Carolina", location: "at", stadium: "Williams-Brice Stadium", teamScore: 31, opponentScore: 10 },
      { week: 1, opponent: "UCLA", location: "vs", stadium: "California Memorial Stadium", teamScore: 40, opponentScore: 38 },
      { week: 2, opponent: "North Dakota State", location: "vs", stadium: "California Memorial Stadium", teamScore: 40, opponentScore: 44 },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Clemson", location: "at", stadium: "Clemson Memorial Stadium", teamScore: 20, opponentScore: 13 },
      { week: 5, opponent: "Boise State", location: "at", stadium: "Albertsons Stadium", teamScore: 33, opponentScore: 13 },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "SMU", location: "at", stadium: "Gerald J. Ford Stadium", teamScore: 24, opponentScore: 18 },
      { week: 8, opponent: "Boston College", location: "vs", stadium: "California Memorial Stadium", teamScore: 45, opponentScore: 28 },
      { week: 9, opponent: "NC State", location: "vs", stadium: "California Memorial Stadium", teamScore: 34, opponentScore: 10 },
      { week: 10, opponent: "North Carolina", location: "at", stadium: "Kenan Stadium", teamScore: 43, opponentScore: 21, sim: true },
      { week: 11, opponent: "Florida State", location: "vs", stadium: "California Memorial Stadium", teamScore: 30, opponentScore: 20 },
      { week: 12, opponent: "Stanford", location: "vs", stadium: "California Memorial Stadium", teamScore: 31, opponentScore: 14 },
      { week: 13, opponent: "Miami", location: "vs", stadium: "California Memorial Stadium", teamScore: 37, opponentScore: 21 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Georgia Tech", location: "vs", neutral: true, title: "ACC Championship", round: "ccg", teamScore: 9, opponentScore: 24 },
      { week: 16, opponent: "Georgia Tech", location: "at", stadium: "Bobby Dodd Stadium", round: "cfp-r1", teamScore: 3, opponentScore: 30 },
    ],
  },
  {
    team: "North Carolina",
    conference: "ACC",
    weeks: [
      { week: 0, opponent: "Florida", location: "at", stadium: "Ben Hill Griffin Stadium", teamScore: 37, opponentScore: 34 },
      { week: 1, opponent: "South Carolina", location: "vs", stadium: "Kenan Stadium", teamScore: 27, opponentScore: 37 },
      { week: 2, opponent: "Kennesaw State", location: "vs", stadium: "Kenan Stadium", teamScore: 34, opponentScore: 26 },
      { week: 3, opponent: "Pittsburgh", location: "at", stadium: "Acrisure Stadium", teamScore: 34, opponentScore: 33 },
      { week: 4, opponent: "Duke", location: "at", stadium: "Wallace Wade Stadium", teamScore: 16, opponentScore: 21 },
      { week: 5, note: "BYE" },
      { week: 6, opponent: "Syracuse", location: "at", stadium: "JMA Wireless Dome", teamScore: 38, opponentScore: 7 },
      { week: 7, opponent: "Virginia", location: "vs", stadium: "Kenan Stadium", teamScore: 24, opponentScore: 16 },
      { week: 8, opponent: "Virginia Tech", location: "at", stadium: "Lane Stadium", teamScore: 23, opponentScore: 38 },
      { week: 9, opponent: "Wake Forest", location: "vs", stadium: "Kenan Stadium", teamScore: 42, opponentScore: 31 },
      { week: 10, opponent: "California", location: "vs", stadium: "Kenan Stadium", teamScore: 21, opponentScore: 43, sim: true },
      { week: 11, note: "BYE" },
      { week: 12, opponent: "SMU", location: "at", stadium: "Gerald J. Ford Stadium", teamScore: 19, opponentScore: 27 },
      { week: 13, opponent: "NC State", location: "vs", stadium: "Kenan Stadium", teamScore: 41, opponentScore: 21 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Georgia Tech",
    conference: "ACC",
    /* Oldarmy324's team from 2028 (he coached Pittsburgh through 2027). */
    weeks: [
      { week: 0, opponent: "Texas A&M", location: "vs", stadium: "Bobby Dodd Stadium", teamScore: 54, opponentScore: 3 },
      { week: 1, opponent: "Auburn", location: "vs", stadium: "Bobby Dodd Stadium", teamScore: 66, opponentScore: 7 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Louisville", location: "at", stadium: "L&N Stadium", teamScore: 38, opponentScore: 7 },
      { week: 4, opponent: "Florida State", location: "at", stadium: "Doak Campbell Stadium", teamScore: 56, opponentScore: 20 },
      { week: 5, opponent: "Duke", location: "at", stadium: "Wallace Wade Stadium", teamScore: 62, opponentScore: 28 },
      { week: 6, opponent: "Pittsburgh", location: "vs", stadium: "Bobby Dodd Stadium", teamScore: 55, opponentScore: 7 },
      { week: 7, opponent: "Syracuse", location: "vs", stadium: "Bobby Dodd Stadium", teamScore: 72, opponentScore: 0 },
      { week: 8, opponent: "Virginia", location: "vs", stadium: "Bobby Dodd Stadium", teamScore: 70, opponentScore: 0 },
      { week: 9, note: "BYE" },
      { week: 10, opponent: "Stanford", location: "at", stadium: "Stanford Stadium", teamScore: 47, opponentScore: 7 },
      { week: 11, opponent: "Virginia Tech", location: "vs", stadium: "Bobby Dodd Stadium", teamScore: 56, opponentScore: 14 },
      { week: 12, opponent: "Wake Forest", location: "at", stadium: "Allegacy Federal Credit Union Stadium", teamScore: 62, opponentScore: 27 },
      { week: 13, opponent: "Georgia", location: "at", stadium: "Sanford Stadium", teamScore: 24, opponentScore: 21 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "California", location: "at", neutral: true, title: "ACC Championship", round: "ccg", teamScore: 24, opponentScore: 9 },
      { week: 16, opponent: "California", location: "vs", stadium: "Bobby Dodd Stadium", round: "cfp-r1", teamScore: 30, opponentScore: 3 },
      { week: 17, opponent: "Wisconsin", location: "at", neutral: true, title: "Rose", round: "cfp-qf", teamScore: 35, opponentScore: 28 },
      { week: 18, opponent: "Rutgers", location: "at", neutral: true, round: "cfp-sf", teamScore: 38, opponentScore: 14 },
      { week: 19, opponent: "Oklahoma State", location: "vs", neutral: true, title: "National Championship", round: "cfp-nc", teamScore: 31, opponentScore: 0 },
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
      { week: 0, opponent: "Arkansas", location: "at", stadium: "DW Reynolds Razorback Stadium", teamScore: 45, opponentScore: 7 },
      { week: 1, opponent: "New Mexico State", location: "vs", stadium: "North Dakota State Stadium", teamScore: 35, opponentScore: 0 },
      { week: 2, opponent: "California", location: "at", stadium: "California Memorial Stadium", teamScore: 44, opponentScore: 40 },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Washington", location: "at", stadium: "Husky Stadium", teamScore: 31, opponentScore: 44 },
      { week: 5, opponent: "Maryland", location: "vs", stadium: "North Dakota State Stadium", teamScore: 24, opponentScore: 20 },
      { week: 6, opponent: "Tulane", location: "vs", stadium: "North Dakota State Stadium", teamScore: 38, opponentScore: 24 },
      { week: 7, opponent: "Michigan", location: "at", stadium: "Michigan Stadium", teamScore: 17, opponentScore: 27 },
      { week: 8, opponent: "Penn State", location: "vs", stadium: "North Dakota State Stadium", teamScore: 35, opponentScore: 31 },
      { week: 9, note: "BYE" },
      { week: 10, opponent: "Minnesota", location: "vs", stadium: "North Dakota State Stadium", teamScore: 35, opponentScore: 7 },
      { week: 11, opponent: "Northwestern", location: "at", stadium: "Ryan Field", teamScore: 45, opponentScore: 31 },
      { week: 12, opponent: "Purdue", location: "vs", stadium: "North Dakota State Stadium", teamScore: 27, opponentScore: 24 },
      { week: 13, opponent: "Oregon State", location: "at", stadium: "Reser Stadium", teamScore: 16, opponentScore: 30 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Oregon State",
    conference: "B1G",
    weeks: [
      { week: 0, opponent: "Stanford", location: "vs", stadium: "Reser Stadium", teamScore: 45, opponentScore: 28 },
      { week: 1, opponent: "BYU", location: "at", stadium: "LaVell Edwards Stadium", teamScore: 41, opponentScore: 24 },
      { week: 2, opponent: "Nevada", location: "vs", stadium: "Reser Stadium", teamScore: 52, opponentScore: 26 },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "New Mexico State", location: "vs", stadium: "Reser Stadium", teamScore: 39, opponentScore: 7 },
      { week: 5, opponent: "Michigan State", location: "at", stadium: "Spartan Stadium", teamScore: 34, opponentScore: 14 },
      { week: 6, opponent: "UCLA", location: "vs", stadium: "Reser Stadium", teamScore: 70, opponentScore: 14 },
      { week: 7, opponent: "USC", location: "at", stadium: "Los Angeles Memorial Coliseum", teamScore: 21, opponentScore: 10 },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Ohio State", location: "vs", stadium: "Reser Stadium", teamScore: 49, opponentScore: 42 },
      { week: 10, opponent: "Iowa", location: "vs", stadium: "Reser Stadium", teamScore: 27, opponentScore: 24 },
      { week: 11, opponent: "Wisconsin", location: "vs", stadium: "Reser Stadium", teamScore: 34, opponentScore: 37 },
      { week: 12, opponent: "Illinois", location: "at", stadium: "Gies Memorial Stadium", teamScore: 38, opponentScore: 27 },
      { week: 13, opponent: "North Dakota State", location: "vs", stadium: "Reser Stadium", teamScore: 30, opponentScore: 16 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
      { week: 16, opponent: "Clemson", location: "vs", stadium: "Reser Stadium", round: "cfp-r1", teamScore: 49, opponentScore: 14 },
      { week: 17, opponent: "Rutgers", location: "at", neutral: true, title: "Orange", round: "cfp-qf", teamScore: 21, opponentScore: 29 },
    ],
  },
  {
    team: "Rutgers",
    conference: "B1G",
    /* Miles has the spot for all of 2027 — the mid-season handover and
       the CPU weeks it created belong to 2026 and live in
       seasons/2026/. */
    weeks: [
      { week: 0, opponent: "Georgia", location: "at", stadium: "Sanford Stadium", teamScore: 50, opponentScore: 47 },
      { week: 1, opponent: "UConn", location: "vs", stadium: "SHI Stadium", teamScore: 38, opponentScore: 24 },
      { week: 2, opponent: "Ole Miss", location: "vs", stadium: "SHI Stadium", teamScore: 45, opponentScore: 27 },
      { week: 3, opponent: "Kent State", location: "vs", stadium: "SHI Stadium", teamScore: 52, opponentScore: 14 },
      { week: 4, opponent: "Illinois", location: "at", stadium: "Gies Memorial Stadium", teamScore: 40, opponentScore: 0 },
      { week: 5, opponent: "Washington", location: "vs", stadium: "SHI Stadium", teamScore: 52, opponentScore: 40 },
      { week: 6, opponent: "Maryland", location: "vs", stadium: "SHI Stadium", teamScore: 30, opponentScore: 28 },
      { week: 7, note: "BYE" },
      { week: 8, opponent: "Michigan", location: "vs", stadium: "SHI Stadium", teamScore: 21, opponentScore: 14 },
      { week: 9, opponent: "Penn State", location: "at", stadium: "West Shore Home Field at Beaver Stadium", teamScore: 38, opponentScore: 23 },
      { week: 10, opponent: "Indiana", location: "at", stadium: "Memorial Stadium", teamScore: 28, opponentScore: 20 },
      { week: 11, opponent: "Minnesota", location: "at", stadium: "Huntington Bank Stadium", teamScore: 42, opponentScore: 31 },
      { week: 12, opponent: "Northwestern", location: "vs", stadium: "SHI Stadium", teamScore: 21, opponentScore: 14 },
      { week: 13, note: "BYE" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Wisconsin", location: "at", neutral: true, title: "Big Ten Championship", round: "ccg", teamScore: 49, opponentScore: 28 },
      { week: 17, opponent: "Oregon State", location: "vs", neutral: true, title: "Orange", round: "cfp-qf", teamScore: 29, opponentScore: 21 },
      { week: 18, opponent: "Georgia Tech", location: "vs", neutral: true, round: "cfp-sf", teamScore: 14, opponentScore: 38 },
    ],
  },
  {
    team: "Wisconsin",
    conference: "B1G",
    weeks: [
      { week: 0, opponent: "Notre Dame", location: "at", stadium: "Notre Dame Stadium", teamScore: 27, opponentScore: 0 },
      { week: 1, opponent: "Marshall", location: "vs", stadium: "Camp Randall Stadium", teamScore: 52, opponentScore: 10 },
      { week: 2, opponent: "Ball State", location: "vs", stadium: "Camp Randall Stadium", teamScore: 51, opponentScore: 3 },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Northwestern", location: "vs", stadium: "Camp Randall Stadium", teamScore: 42, opponentScore: 24 },
      { week: 5, opponent: "USC", location: "at", stadium: "Los Angeles Memorial Coliseum", teamScore: 24, opponentScore: 7 },
      { week: 6, opponent: "Purdue", location: "vs", stadium: "Camp Randall Stadium", teamScore: 52, opponentScore: 3 },
      { week: 7, opponent: "Ohio State", location: "at", stadium: "Ohio Stadium", teamScore: 35, opponentScore: 14 },
      { week: 8, opponent: "Indiana", location: "vs", stadium: "Camp Randall Stadium", teamScore: 45, opponentScore: 3 },
      { week: 9, opponent: "Texas", location: "at", stadium: "Texas Memorial Stadium", teamScore: 31, opponentScore: 28 },
      { week: 10, note: "BYE" },
      { week: 11, opponent: "Oregon State", location: "at", stadium: "Reser Stadium", teamScore: 37, opponentScore: 34 },
      { week: 12, opponent: "Nebraska", location: "vs", stadium: "Camp Randall Stadium", teamScore: 49, opponentScore: 24 },
      { week: 13, opponent: "Minnesota", location: "vs", stadium: "Camp Randall Stadium", teamScore: 58, opponentScore: 7 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Rutgers", location: "vs", neutral: true, title: "Big Ten Championship", round: "ccg", teamScore: 28, opponentScore: 49 },
      { week: 17, opponent: "Georgia Tech", location: "vs", neutral: true, title: "Rose", round: "cfp-qf", teamScore: 28, opponentScore: 35 },
    ],
  },

  /* ---------------------------- XII ---------------------------- */
  {
    team: "Baylor",
    conference: "XII",
    weeks: [
      { week: 0, opponent: "James Madison", location: "vs", stadium: "McLane Stadium", teamScore: 8, opponentScore: 58 },
      { week: 1, opponent: "North Texas", location: "vs", stadium: "McLane Stadium", teamScore: 42, opponentScore: 13 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Florida", location: "at", stadium: "Ben Hill Griffin Stadium", teamScore: 31, opponentScore: 38 },
      { week: 4, opponent: "Colorado", location: "vs", stadium: "McLane Stadium", teamScore: 23, opponentScore: 35 },
      { week: 5, note: "BYE" },
      { week: 6, opponent: "Texas Tech", location: "at", stadium: "Jones Stadium", teamScore: 42, opponentScore: 39 },
      { week: 7, opponent: "Arizona State", location: "at", stadium: "Mountain America Stadium", teamScore: 43, opponentScore: 40 },
      { week: 8, opponent: "Houston", location: "at", stadium: "TDECU Stadium" },
      { week: 9, opponent: "West Virginia", location: "vs", stadium: "McLane Stadium" },
      { week: 10, opponent: "Oklahoma State", location: "vs", stadium: "McLane Stadium" },
      { week: 11, opponent: "TCU", location: "at", stadium: "Amon G. Carter Stadium" },
      { week: 12, opponent: "Utah", location: "at", stadium: "Rice-Eccles Stadium" },
      { week: 13, opponent: "Cincinnati", location: "vs", stadium: "McLane Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Colorado",
    conference: "XII",
    weeks: [
      { week: 0, opponent: "Florida State", location: "at", stadium: "Doak Campbell Stadium", teamScore: 41, opponentScore: 9 },
      { week: 1, opponent: "Colorado State", location: "vs", stadium: "Folsom Field", teamScore: 63, opponentScore: 7 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "West Virginia", location: "vs", stadium: "Folsom Field", teamScore: 48, opponentScore: 27 },
      { week: 4, opponent: "Baylor", location: "at", stadium: "McLane Stadium", teamScore: 35, opponentScore: 23 },
      { week: 5, opponent: "Arizona State", location: "vs", stadium: "Folsom Field", teamScore: 35, opponentScore: 14 },
      { week: 6, opponent: "Cincinnati", location: "vs", stadium: "Folsom Field", teamScore: 42, opponentScore: 17 },
      { week: 7, opponent: "Kansas State", location: "at", stadium: "Bill Snyder Family Stadium", teamScore: 39, opponentScore: 7 },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Houston", location: "vs", stadium: "Folsom Field", teamScore: 41, opponentScore: 10 },
      { week: 10, opponent: "Arizona", location: "at", stadium: "Casino Del Sol Stadium", teamScore: 31, opponentScore: 18 },
      { week: 11, opponent: "Iowa State", location: "vs", stadium: "Folsom Field", teamScore: 35, opponentScore: 21 },
      { week: 12, opponent: "UTEP", location: "vs", stadium: "Folsom Field", teamScore: 38, opponentScore: 24 },
      { week: 13, opponent: "UCF", location: "at", stadium: "Acrisure Bounce House", teamScore: 28, opponentScore: 0 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Oklahoma State", location: "vs", neutral: true, title: "Big 12 Championship", round: "ccg", teamScore: 22, opponentScore: 15 },
      { week: 16, opponent: "Boise State", location: "vs", stadium: "Folsom Field", round: "cfp-r1", teamScore: 35, opponentScore: 7 },
      { week: 17, opponent: "James Madison", location: "at", neutral: true, title: "Cotton", round: "cfp-qf", teamScore: 31, opponentScore: 35 },
    ],
  },
  {
    team: "Iowa State",
    conference: "XII",
    weeks: [
      { week: 0, opponent: "Minnesota", location: "at", stadium: "Huntington Bank Stadium", teamScore: 14, opponentScore: 27 },
      { week: 1, opponent: "Tulane", location: "vs", stadium: "Jack Trice Stadium", teamScore: 48, opponentScore: 3 },
      { week: 2, opponent: "Iowa", location: "at", stadium: "Kinnick Stadium", teamScore: 24, opponentScore: 16 },
      { week: 3, opponent: "Texas Tech", location: "vs", stadium: "Jack Trice Stadium", teamScore: 38, opponentScore: 14 },
      { week: 4, opponent: "West Virginia", location: "vs", stadium: "Jack Trice Stadium", teamScore: 45, opponentScore: 3 },
      { week: 5, opponent: "Utah", location: "at", stadium: "Rice-Eccles Stadium", teamScore: 31, opponentScore: 0 },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "Houston", location: "vs", stadium: "Jack Trice Stadium", teamScore: 48, opponentScore: 21 },
      { week: 8, opponent: "Arizona State", location: "at", stadium: "Mountain America Stadium", teamScore: 49, opponentScore: 21 },
      { week: 9, opponent: "TCU", location: "vs", stadium: "Jack Trice Stadium", teamScore: 17, opponentScore: 14 },
      { week: 10, note: "BYE" },
      { week: 11, opponent: "Colorado", location: "at", stadium: "Folsom Field", teamScore: 21, opponentScore: 35 },
      { week: 12, opponent: "BYU", location: "vs", stadium: "Jack Trice Stadium", teamScore: 28, opponentScore: 10 },
      { week: 13, opponent: "Oklahoma State", location: "at", stadium: "Boone Pickens Stadium", teamScore: 21, opponentScore: 24, sim: true },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Oklahoma State",
    conference: "XII",
    weeks: [
      { week: 0, opponent: "Ohio State", location: "at", stadium: "Ohio Stadium", teamScore: 49, opponentScore: 24 },
      { week: 1, opponent: "Tulsa", location: "vs", stadium: "Boone Pickens Stadium", teamScore: 49, opponentScore: 17 },
      { week: 2, opponent: "Cincinnati", location: "at", stadium: "Nippert Stadium", teamScore: 35, opponentScore: 21 },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Southern Mississippi", location: "vs", stadium: "Boone Pickens Stadium", teamScore: 48, opponentScore: 10 },
      { week: 5, opponent: "Kansas State", location: "vs", stadium: "Boone Pickens Stadium", teamScore: 42, opponentScore: 10 },
      { week: 6, opponent: "TCU", location: "at", stadium: "Amon G. Carter Stadium", teamScore: 42, opponentScore: 35 },
      { week: 7, note: "BYE" },
      { week: 8, opponent: "Kansas", location: "vs", stadium: "Boone Pickens Stadium", teamScore: 35, opponentScore: 7 },
      { week: 9, opponent: "BYU", location: "at", stadium: "LaVell Edwards Stadium", teamScore: 42, opponentScore: 7 },
      { week: 10, opponent: "Baylor", location: "at", stadium: "McLane Stadium", teamScore: 42, opponentScore: 14 },
      { week: 11, opponent: "UCF", location: "vs", stadium: "Boone Pickens Stadium", teamScore: 28, opponentScore: 3 },
      { week: 12, opponent: "Arizona", location: "at", stadium: "Casino Del Sol Stadium", teamScore: 45, opponentScore: 0 },
      { week: 13, opponent: "Iowa State", location: "vs", stadium: "Boone Pickens Stadium", teamScore: 24, opponentScore: 21, sim: true },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Colorado", location: "at", neutral: true, title: "Big 12 Championship", round: "ccg", teamScore: 15, opponentScore: 22 },
      { week: 16, opponent: "Oklahoma", location: "at", round: "cfp-r1", teamScore: 35, opponentScore: 28 },
      { week: 17, opponent: "Mississippi State", location: "at", neutral: true, title: "Sugar", round: "cfp-qf", teamScore: 42, opponentScore: 28 },
      { week: 18, opponent: "James Madison", location: "at", neutral: true, round: "cfp-sf", teamScore: 45, opponentScore: 31 },
      { week: 19, opponent: "Georgia Tech", location: "at", neutral: true, title: "National Championship", round: "cfp-nc", teamScore: 0, opponentScore: 31 },
    ],
  },

  /* ---------------------------- SEC ---------------------------- */
  {
    team: "Charlotte",
    conference: "SEC",
    weeks: [
      { week: 0, opponent: "Clemson", location: "at", stadium: "Clemson Memorial Stadium", teamScore: 34, opponentScore: 18 },
      { week: 1, opponent: "Georgia Southern", location: "vs", stadium: "Jerry Richardson Stadium", teamScore: 16, opponentScore: 10 },
      { week: 2, opponent: "Boise State", location: "vs", stadium: "Jerry Richardson Stadium", teamScore: 10, opponentScore: 14 },
      { week: 3, opponent: "Appalachian State", location: "vs", stadium: "Jerry Richardson Stadium", teamScore: 30, opponentScore: 27 },
      { week: 4, opponent: "Florida", location: "at", stadium: "Ben Hill Griffin Stadium", teamScore: 28, opponentScore: 7 },
      { week: 5, note: "BYE" },
      { week: 6, opponent: "Arkansas", location: "vs", stadium: "Jerry Richardson Stadium", teamScore: 16, opponentScore: 13 },
      { week: 7, note: "BYE" },
      { week: 8, opponent: "LSU", location: "at", stadium: "Tiger Stadium", teamScore: 17, opponentScore: 38 },
      { week: 9, opponent: "Ole Miss", location: "vs", stadium: "Jerry Richardson Stadium", teamScore: 24, opponentScore: 7 },
      { week: 10, opponent: "Texas", location: "at", stadium: "Texas Memorial Stadium", teamScore: 41, opponentScore: 28 },
      { week: 11, opponent: "Auburn", location: "vs", stadium: "Jerry Richardson Stadium", teamScore: 22, opponentScore: 30 },
      { week: 12, opponent: "Mississippi State", location: "at", stadium: "Davis Wade Stadium", teamScore: 21, opponentScore: 24, sim: true },
      { week: 13, opponent: "James Madison", location: "at", stadium: "Bridgeforth Stadium", teamScore: 7, opponentScore: 26, sim: true },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "James Madison",
    conference: "SEC",
    weeks: [
      { week: 0, opponent: "Baylor", location: "at", stadium: "McLane Stadium", teamScore: 58, opponentScore: 8 },
      { week: 1, opponent: "Delaware", location: "vs", stadium: "Bridgeforth Stadium", teamScore: 42, opponentScore: 3 },
      { week: 2, opponent: "Oklahoma", location: "vs", stadium: "Bridgeforth Stadium", teamScore: 30, opponentScore: 38 },
      { week: 3, opponent: "Virginia Tech", location: "vs", stadium: "Bridgeforth Stadium", teamScore: 52, opponentScore: 42 },
      { week: 4, opponent: "Kentucky", location: "at", stadium: "Kroger Field", teamScore: 42, opponentScore: 14 },
      { week: 5, note: "BYE" },
      { week: 6, opponent: "Vanderbilt", location: "vs", stadium: "Bridgeforth Stadium", teamScore: 63, opponentScore: 21 },
      { week: 7, opponent: "Clemson", location: "at", stadium: "Clemson Memorial Stadium", teamScore: 49, opponentScore: 45 },
      { week: 8, note: "BYE" },
      { week: 9, opponent: "Texas A&M", location: "vs", stadium: "Bridgeforth Stadium", teamScore: 22, opponentScore: 21 },
      { week: 10, opponent: "Tennessee", location: "at", stadium: "Neyland Stadium", teamScore: 42, opponentScore: 17 },
      { week: 11, opponent: "Texas", location: "vs", stadium: "Bridgeforth Stadium", teamScore: 31, opponentScore: 14 },
      { week: 12, opponent: "Alabama", location: "at", stadium: "Saban Field at Bryant-Denny Stadium", teamScore: 38, opponentScore: 20 },
      { week: 13, opponent: "Charlotte", location: "vs", stadium: "Bridgeforth Stadium", teamScore: 26, opponentScore: 7, sim: true },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
      { week: 17, opponent: "Colorado", location: "vs", neutral: true, title: "Cotton", round: "cfp-qf", teamScore: 35, opponentScore: 31 },
      { week: 18, opponent: "Oklahoma State", location: "vs", neutral: true, round: "cfp-sf", teamScore: 31, opponentScore: 45 },
    ],
  },
  {
    team: "Mississippi State",
    conference: "SEC",
    /* Trick whitey's team from 2028 (he coached Maryland through
       week 14 of 2027). */
    weeks: [
      { week: 0, opponent: "Maryland", location: "at", stadium: "SECU Stadium", teamScore: 42, opponentScore: 14 },
      { week: 1, opponent: "Wake Forest", location: "vs", stadium: "Davis Wade Stadium", teamScore: 34, opponentScore: 3 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Memphis", location: "vs", stadium: "Davis Wade Stadium", teamScore: 31, opponentScore: 6 },
      { week: 4, opponent: "Missouri State", location: "vs", stadium: "Davis Wade Stadium", teamScore: 45, opponentScore: 3 },
      { week: 5, opponent: "Alabama", location: "at", stadium: "Saban Field at Bryant-Denny Stadium", teamScore: 26, opponentScore: 7 },
      { week: 6, opponent: "Georgia", location: "vs", stadium: "Davis Wade Stadium", teamScore: 21, opponentScore: 6 },
      { week: 7, opponent: "Florida", location: "at", stadium: "Ben Hill Griffin Stadium", teamScore: 27, opponentScore: 14 },
      { week: 8, opponent: "Arkansas", location: "vs", stadium: "Davis Wade Stadium", teamScore: 37, opponentScore: 7 },
      { week: 9, opponent: "LSU", location: "at", stadium: "Tiger Stadium", teamScore: 28, opponentScore: 21 },
      { week: 10, opponent: "Vanderbilt", location: "vs", stadium: "Davis Wade Stadium", teamScore: 42, opponentScore: 7 },
      { week: 11, note: "BYE" },
      { week: 12, opponent: "Charlotte", location: "vs", stadium: "Davis Wade Stadium", teamScore: 24, opponentScore: 21, sim: true },
      { week: 13, opponent: "Ole Miss", location: "at", stadium: "Vaught-Hemingway Stadium", teamScore: 28, opponentScore: 7 },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, opponent: "Oklahoma", location: "vs", neutral: true, title: "SEC Championship", round: "ccg", teamScore: 24, opponentScore: 10 },
      { week: 17, opponent: "Oklahoma State", location: "vs", neutral: true, title: "Sugar", round: "cfp-qf", teamScore: 28, opponentScore: 42 },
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
