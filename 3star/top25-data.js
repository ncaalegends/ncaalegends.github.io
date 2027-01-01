/* ============================================================
   TOP 25 — the in-game AP poll, transcribed from screenshots
   ------------------------------------------------------------
   The 3-Star Dynasty's copy of the EA College Football 27 Top 25,
   one entry per week. It is NOT the site's own computed Power
   Rankings (that's the Rankings tab, built from head-to-head
   results). This poll is mostly CPU teams with a handful of coaches
   mixed in, and it drives two things on the site:

     1. The Top 25 tab.
     2. The "#N" rank badges on schedules. A game played in week N
        shows each team's rank from THAT week's poll, so a schedule
        always shows what a team was ranked WHEN the game was played,
        even after they rise or fall later.

   Because of (2), each week's poll is frozen history: once a week is
   entered, never edit it to reflect a later poll — add a new week
   instead.

   WHAT THE SITE SHOWS, AND WHEN (the reveal rule)
   The site shows the poll for SEASON.currentWeek — the week the season
   has actually advanced to — NOT simply the newest block in this file.
   So a poll added here for a week the site hasn't advanced to yet sits
   in the repo INVISIBLE, and reveals the moment someone advances to
   that week.

   NO ADVANCE GATE HERE (this is the difference from main)
   The main dynasty REFUSES to advance to week N until week N's poll is
   in its file, so the poll and the new week always surface together.
   3-star is deliberately not gated: advancing never waits on a
   screenshot. The cost is that the Top 25 tab can lag the schedule by
   a week when nobody's uploaded yet, which is the right trade for a
   league where the poll is a nice-to-have rather than the point. Drop
   a week in whenever it's convenient — including after the advance —
   and it appears as soon as it's pushed. See top25GateError() in
   tools/lib/league.js for where that choice is expressed.

   WHERE IT STARTS
   This file begins at the week 3-star started transcribing, not at
   week 1. Earlier weeks were never captured and won't be backfilled,
   so games before that week simply carry no rank badges — an absent
   poll renders as unranked, which is correct rather than broken.

   HOW TO ADD A WEEK
   Screenshot the in-game Top 25 for the week, then run:

     node tools/top25.js --league 3star --week N --file poll.txt

   The --league flag is the part that's easy to forget; without it the
   script writes to main. See tools/README.md. The tool counts to 25,
   catches a doubled rank, and won't let you quietly overwrite a week
   that's already history.

   Team names should match the roster / schedule spelling (the site
   resolves them the same way, through SCHEDULE_TEAM_ALIASES, so "Cal"
   vs "California" etc. still line up). `record` is whatever the poll
   shows next to the team.

     { rank, team, record }
       rank    1 = best, 1..25
       team    must resolve to a roster or schedule team name
       record  the W-L string shown in the poll (e.g. "1-0")
   ============================================================ */
const TOP25 = [
  {
    week: 3,
    teams: [
      { rank: 1, team: "Georgia Tech", record: "4-0" },
      { rank: 2, team: "James Madison", record: "4-0" },
      { rank: 3, team: "Oklahoma State", record: "3-0" },
      { rank: 4, team: "Mississippi State", record: "3-0" },
      { rank: 5, team: "Oregon State", record: "2-0" },
      { rank: 6, team: "Rutgers", record: "3-0" },
      { rank: 7, team: "Colorado", record: "2-0" },
      { rank: 8, team: "Tennessee", record: "2-0" },
      { rank: 9, team: "Wisconsin", record: "1-1" },
      { rank: 10, team: "California", record: "3-0" },
      { rank: 11, team: "South Carolina", record: "2-0" },
      { rank: 12, team: "Michigan", record: "2-0" },
      { rank: 13, team: "Iowa State", record: "3-0" },
      { rank: 14, team: "North Dakota State", record: "3-0" },
      { rank: 15, team: "Oregon", record: "2-0" },
      { rank: 16, team: "Georgia", record: "1-1" },
      { rank: 17, team: "Oklahoma", record: "2-1" },
      { rank: 18, team: "Indiana", record: "2-0" },
      { rank: 19, team: "Clemson", record: "1-1" },
      { rank: 20, team: "Ohio State", record: "1-1" },
      { rank: 21, team: "Texas A&M", record: "2-0" },
      { rank: 22, team: "Utah", record: "2-0" },
      { rank: 23, team: "Ole Miss", record: "1-0" },
      { rank: 24, team: "Washington", record: "1-1" },
      { rank: 25, team: "Missouri", record: "1-1" },
    ],
  },
  {
    week: 4,
    teams: [
      { rank: 1, team: "Georgia Tech", record: "4-0" },
      { rank: 2, team: "James Madison", record: "4-0" },
      { rank: 3, team: "Oregon State", record: "3-0" },
      { rank: 4, team: "Oklahoma State", record: "3-0" },
      { rank: 5, team: "Mississippi State", record: "4-0" },
      { rank: 6, team: "Rutgers", record: "4-0" },
      { rank: 7, team: "Colorado", record: "3-0" },
      { rank: 8, team: "Tennessee", record: "3-1" },
      { rank: 9, team: "California", record: "3-1" },
      { rank: 10, team: "Iowa State", record: "5-0" },
      { rank: 11, team: "North Dakota State", record: "3-0" },
      { rank: 12, team: "Oregon", record: "3-0" },
      { rank: 13, team: "Oklahoma", record: "3-1" },
      { rank: 14, team: "Indiana", record: "2-0" },
      { rank: 15, team: "Clemson", record: "2-1" },
      { rank: 16, team: "South Carolina", record: "2-1" },
      { rank: 17, team: "Ohio State", record: "2-1" },
      { rank: 18, team: "Texas A&M", record: "3-0" },
      { rank: 19, team: "Utah", record: "3-0" },
      { rank: 20, team: "Wisconsin", record: "2-2" },
      { rank: 21, team: "Ole Miss", record: "2-0" },
      { rank: 22, team: "USC", record: "2-0" },
      { rank: 23, team: "Michigan", record: "2-1" },
      { rank: 24, team: "Baylor", record: "2-1" },
      { rank: 25, team: "Memphis", record: "2-0" },
    ],
  },
];
