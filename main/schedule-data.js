/* ============================================================
   SCHEDULE DATA — transcribed from in-game "Custom Schedule"
   screenshots (2 per team, weeks 0-8 and 7-15, overlap on
   weeks 7-8 deduped by hand when this file was built).

   Only teams whose coach has shared a screenshot appear here.
   As more coaches send schedules, add a new entry to
   TEAM_SCHEDULES following the same shape — the site picks it
   up automatically in both the Weekly and By Team views.

   Each week entry:
     { week, opponent, location, stadium }   — location is
       "vs" (home) or "at" (away)
     { week, note }                          — bye / Army-Navy /
       conference championship weeks with no fixed opponent yet

   THE POSTSEASON LIVES HERE TOO — weeks 15-19.

   A conference championship, a bowl or a CFP round that a COACHED
   team played is an ordinary row on that team's schedule, with three
   optional extra fields:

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

   Weeks 16-19 are the game's Bowl Weeks 1-4. A team only has a row
   for a week it actually played, so most teams stop at 15 and a
   team with a first-round bye has no week 16 row at all.

   A game between two teams NOBODY coaches — most of the CFP bracket
   — does not belong here. It has no coach's schedule to live on and
   goes in postseason-data.js instead.

   SCORES: once a week's games are final, add teamScore and
   opponentScore to that entry (that TEAM's own perspective —
   teamScore is this team's points, opponentScore is the other
   team's points, regardless of home/away). Do this on BOTH teams'
   entries for a league game so it shows correctly on both coaches'
   schedules, e.g.:
     { week: 4, opponent: "Clemson", location: "vs", stadium: "...",
       teamScore: 27, opponentScore: 24 }
   The site converts this into home/away scores automatically and
   marks the game "Final" everywhere it appears (Home preview,
   Schedule > Weekly, Schedule > By Team).

   CURRENT WEEK: script.js has a SEASON.currentWeek value (starts
   as "PRESEASON") that controls the Home tab. Bump it to a week
   number once that week actually kicks off in-game.
   ============================================================ */
const TEAM_SCHEDULES = [
  {
    team: "California",
    conference: "ACC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Oklahoma", location: "vs", stadium: "California Memorial Stadium", teamScore: 52, opponentScore: 14 },
      { week: 2, opponent: "North Carolina", location: "vs", stadium: "California Memorial Stadium", teamScore: 34, opponentScore: 31 },
      { week: 3, opponent: "UCLA", location: "at", stadium: "Rose Bowl Stadium" },
      { week: 4, opponent: "West Virginia", location: "vs", stadium: "California Memorial Stadium" },
      { week: 5, opponent: "Louisville", location: "at", stadium: "L&N Stadium" },
      { week: 6, opponent: "Miami", location: "at", stadium: "Hard Rock Stadium" },
      { week: 7, opponent: "SMU", location: "vs", stadium: "California Memorial Stadium" },
      { week: 8, opponent: "Georgia Tech", location: "at", stadium: "Bobby Dodd Stadium" },
      { week: 9, opponent: "Syracuse", location: "at", stadium: "JMA Wireless Dome" },
      { week: 10, opponent: "Virginia", location: "vs", stadium: "California Memorial Stadium" },
      { week: 11, note: "BYE" },
      { week: 12, opponent: "Stanford", location: "vs", stadium: "California Memorial Stadium" },
      { week: 13, opponent: "NC State", location: "vs", stadium: "California Memorial Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "TCU",
    conference: "Big 12",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Oregon", location: "vs", stadium: "Amon G. Carter Stadium", teamScore: 51, opponentScore: 3 },
      { week: 2, opponent: "LSU", location: "at", stadium: "Tiger Stadium" },
      { week: 3, opponent: "Notre Dame", location: "vs", stadium: "Amon G. Carter Stadium" },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "Houston", location: "at", stadium: "TDECU Stadium" },
      { week: 6, opponent: "Kansas State", location: "at", stadium: "Bill Snyder Family Stadium" },
      { week: 7, opponent: "Cincinnati", location: "vs", stadium: "Amon G. Carter Stadium" },
      { week: 8, opponent: "Arizona State", location: "at", stadium: "Mountain America Stadium" },
      { week: 9, opponent: "West Virginia", location: "at", stadium: "Milan Puskar Stadium" },
      { week: 10, opponent: "BYU", location: "at", stadium: "LaVell Edwards Stadium" },
      { week: 11, opponent: "Baylor", location: "vs", stadium: "Amon G. Carter Stadium" },
      { week: 12, opponent: "Iowa State", location: "vs", stadium: "Amon G. Carter Stadium" },
      { week: 13, opponent: "Colorado", location: "vs", stadium: "Amon G. Carter Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Clemson",
    conference: "ACC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Syracuse", location: "at", stadium: "JMA Wireless Dome", teamScore: 49, opponentScore: 24 },
      { week: 2, opponent: "Ohio State", location: "vs", stadium: "Clemson Memorial Stadium", teamScore: 26, opponentScore: 27 },
      { week: 3, opponent: "Pittsburgh", location: "vs", stadium: "Clemson Memorial Stadium" },
      { week: 4, opponent: "Oregon", location: "at", stadium: "Autzen Stadium" },
      { week: 5, opponent: "Georgia Tech", location: "at", stadium: "Bobby Dodd Stadium" },
      { week: 6, opponent: "Louisville", location: "vs", stadium: "Clemson Memorial Stadium" },
      { week: 7, note: "BYE" },
      { week: 8, opponent: "Northern Illinois", location: "vs", stadium: "Clemson Memorial Stadium" },
      { week: 9, opponent: "NC State", location: "at", stadium: "Carter-Finley Stadium" },
      { week: 10, opponent: "Florida State", location: "at", stadium: "Doak Campbell Stadium" },
      { week: 11, opponent: "North Carolina", location: "vs", stadium: "Clemson Memorial Stadium" },
      { week: 12, opponent: "Virginia Tech", location: "vs", stadium: "Clemson Memorial Stadium" },
      { week: 13, opponent: "South Carolina", location: "at", stadium: "Williams-Brice Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Florida",
    conference: "SEC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Minnesota", location: "at", neutral: true, stadium: "Mercedes-Benz Stadium", teamScore: 49, opponentScore: 6 },
      { week: 2, opponent: "Middle Tennessee", location: "vs", stadium: "Ben Hill Griffin Stadium", teamScore: 45, opponentScore: 7 },
      { week: 3, opponent: "Miami", location: "vs", stadium: "Ben Hill Griffin Stadium" },
      { week: 4, opponent: "Texas A&M", location: "at", stadium: "Kyle Field" },
      { week: 5, opponent: "Mississippi St", location: "vs", stadium: "Ben Hill Griffin Stadium" },
      { week: 6, opponent: "Kentucky", location: "at", stadium: "Kroger Field" },
      { week: 7, opponent: "Ole Miss", location: "at", stadium: "Vaught-Hemingway Stadium" },
      { week: 8, opponent: "Texas", location: "vs", stadium: "Ben Hill Griffin Stadium" },
      { week: 9, opponent: "LSU", location: "at", stadium: "Tiger Stadium" },
      { week: 10, opponent: "Georgia", location: "vs", neutral: true, stadium: "EverBank Stadium" },
      { week: 11, note: "BYE" },
      { week: 12, opponent: "Tennessee", location: "vs", stadium: "Ben Hill Griffin Stadium" },
      { week: 13, opponent: "Florida State", location: "vs", stadium: "Ben Hill Griffin Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Oregon",
    conference: "Big Ten",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "TCU", location: "at", stadium: "Amon G. Carter Stadium", teamScore: 3, opponentScore: 51 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "Oregon State", location: "vs", stadium: "Autzen Stadium" },
      { week: 4, opponent: "Clemson", location: "vs", stadium: "Autzen Stadium" },
      { week: 5, opponent: "Northwestern", location: "at", stadium: "Ryan Field" },
      { week: 6, opponent: "USC", location: "vs", stadium: "Autzen Stadium" },
      { week: 7, opponent: "Iowa", location: "at", stadium: "Kinnick Stadium" },
      { week: 8, opponent: "Washington", location: "at", stadium: "Husky Stadium" },
      { week: 9, opponent: "Minnesota", location: "vs", stadium: "Autzen Stadium" },
      { week: 10, opponent: "Rutgers", location: "at", stadium: "SHI Stadium" },
      { week: 11, opponent: "Wisconsin", location: "vs", stadium: "Autzen Stadium" },
      { week: 12, opponent: "Indiana", location: "vs", stadium: "Autzen Stadium" },
      { week: 13, opponent: "Penn State", location: "at", stadium: "West Shore Home Field at Beaver Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Florida State",
    conference: "ACC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Duke", location: "at", stadium: "Wallace Wade Stadium", teamScore: 49, opponentScore: 21 },
      { week: 2, opponent: "Stanford", location: "vs", stadium: "Doak Campbell Stadium" },
      { week: 3, opponent: "Utah", location: "vs", stadium: "Doak Campbell Stadium" },
      { week: 4, opponent: "Virginia", location: "at", stadium: "Scott Stadium" },
      { week: 5, opponent: "SMU", location: "vs", stadium: "Doak Campbell Stadium" },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "Miami", location: "vs", stadium: "Doak Campbell Stadium" },
      { week: 8, opponent: "Wake Forest", location: "at", stadium: "Allegacy Federal Credit Union Stadium" },
      { week: 9, opponent: "North Carolina", location: "at", stadium: "Kenan Stadium" },
      { week: 10, opponent: "Clemson", location: "vs", stadium: "Doak Campbell Stadium" },
      { week: 11, opponent: "Notre Dame", location: "vs", stadium: "Doak Campbell Stadium" },
      { week: 12, opponent: "Louisville", location: "at", stadium: "L&N Stadium" },
      { week: 13, opponent: "Florida", location: "at", stadium: "Ben Hill Griffin Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "SMU",
    conference: "ACC",
    /* CPU for 2029: no active coach. No coached rows. */
    weeks: [
    ],
  },
  {
    team: "Washington",
    conference: "Big Ten",
    /* CPU for 2029: no active coach. No coached rows. */
    weeks: [
    ],
  },
  {
    team: "South Carolina",
    conference: "SEC",
    /* CPU for 2029: no active coach. No coached rows. */
    weeks: [
    ],
  },
  {
    team: "Ohio State",
    conference: "Big Ten",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Texas", location: "vs", stadium: "Ohio Stadium", teamScore: 31, opponentScore: 20 },
      { week: 2, opponent: "Clemson", location: "at", stadium: "Clemson Memorial Stadium", teamScore: 27, opponentScore: 26 },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "UCLA", location: "vs", stadium: "Ohio Stadium" },
      { week: 5, opponent: "LSU", location: "vs", stadium: "Ohio Stadium" },
      { week: 6, opponent: "Rutgers", location: "vs", stadium: "Ohio Stadium" },
      { week: 7, opponent: "Penn State", location: "vs", stadium: "Ohio Stadium" },
      { week: 8, opponent: "Minnesota", location: "vs", stadium: "Ohio Stadium" },
      { week: 9, opponent: "Illinois", location: "at", stadium: "Gies Memorial Stadium" },
      { week: 10, opponent: "Washington", location: "at", stadium: "Husky Stadium" },
      { week: 11, opponent: "Purdue", location: "at", stadium: "Ross-Ade Stadium" },
      { week: 12, opponent: "Wisconsin", location: "at", stadium: "Camp Randall Stadium" },
      { week: 13, opponent: "Michigan", location: "at", stadium: "Michigan Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Texas",
    conference: "SEC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Ohio State", location: "at", stadium: "Ohio Stadium", teamScore: 20, opponentScore: 31 },
      { week: 2, note: "BYE" },
      { week: 3, opponent: "UTEP", location: "vs", stadium: "Texas Memorial Stadium" },
      { week: 4, opponent: "Notre Dame", location: "vs", stadium: "Texas Memorial Stadium" },
      { week: 5, opponent: "Arkansas", location: "vs", stadium: "Texas Memorial Stadium" },
      { week: 6, opponent: "Liberty", location: "vs", stadium: "Texas Memorial Stadium" },
      { week: 7, opponent: "Oklahoma", location: "vs", neutral: true, stadium: "Cotton Bowl" },
      { week: 8, opponent: "Florida", location: "at", stadium: "Ben Hill Griffin Stadium" },
      { week: 9, opponent: "Vanderbilt", location: "vs", stadium: "Texas Memorial Stadium" },
      { week: 10, opponent: "Kentucky", location: "at", stadium: "Kroger Field" },
      { week: 11, opponent: "Georgia", location: "at", stadium: "Sanford Stadium" },
      { week: 12, opponent: "Mississippi St", location: "at", stadium: "Davis Wade Stadium" },
      { week: 13, opponent: "Texas A&M", location: "vs", stadium: "Texas Memorial Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "USC",
    conference: "Big Ten",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Utah State", location: "vs", stadium: "Los Angeles Memorial Coliseum", teamScore: 32, opponentScore: 7 },
      { week: 2, opponent: "Arkansas", location: "vs", stadium: "Los Angeles Memorial Coliseum", teamScore: 12, opponentScore: 30 },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Iowa", location: "vs", stadium: "Los Angeles Memorial Coliseum" },
      { week: 5, opponent: "Michigan State", location: "vs", stadium: "Los Angeles Memorial Coliseum" },
      { week: 6, opponent: "Oregon", location: "at", stadium: "Autzen Stadium" },
      { week: 7, opponent: "Illinois", location: "at", stadium: "Gies Memorial Stadium" },
      { week: 8, opponent: "Notre Dame", location: "at", stadium: "Notre Dame Stadium" },
      { week: 9, opponent: "Michigan", location: "vs", stadium: "Los Angeles Memorial Coliseum" },
      { week: 10, opponent: "Purdue", location: "at", stadium: "Ross-Ade Stadium" },
      { week: 11, opponent: "Northwestern", location: "vs", stadium: "Los Angeles Memorial Coliseum" },
      { week: 12, opponent: "Nebraska", location: "at", stadium: "Memorial Stadium" },
      { week: 13, opponent: "UCLA", location: "vs", stadium: "Los Angeles Memorial Coliseum" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Georgia",
    conference: "SEC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "BYU", location: "vs", neutral: true, stadium: "Mercedes-Benz Stadium", teamScore: 42, opponentScore: 45 },
      { week: 2, opponent: "Michigan", location: "at", stadium: "Michigan Stadium", teamScore: 12, opponentScore: 27 },
      { week: 3, opponent: "Wake Forest", location: "vs", stadium: "Sanford Stadium" },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "Ole Miss", location: "vs", stadium: "Sanford Stadium" },
      { week: 6, opponent: "Alabama", location: "vs", stadium: "Sanford Stadium" },
      { week: 7, opponent: "Tennessee", location: "at", stadium: "Neyland Stadium" },
      { week: 8, opponent: "Auburn", location: "at", stadium: "Jordan-Hare Stadium" },
      { week: 9, opponent: "Mississippi St", location: "at", stadium: "Davis Wade Stadium" },
      { week: 10, opponent: "Florida", location: "at", neutral: true, stadium: "EverBank Stadium" },
      { week: 11, opponent: "Texas", location: "vs", stadium: "Sanford Stadium" },
      { week: 12, opponent: "Kentucky", location: "vs", stadium: "Sanford Stadium" },
      { week: 13, opponent: "Georgia Tech", location: "at", stadium: "Bobby Dodd Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Michigan",
    conference: "Big Ten",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "W. Michigan", location: "vs", stadium: "Michigan Stadium", teamScore: 34, opponentScore: 9 },
      { week: 2, opponent: "Georgia", location: "vs", stadium: "Michigan Stadium", teamScore: 27, opponentScore: 12 },
      { week: 3, opponent: "Troy", location: "vs", stadium: "Michigan Stadium" },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "Purdue", location: "vs", stadium: "Michigan Stadium" },
      { week: 6, opponent: "Wisconsin", location: "vs", stadium: "Michigan Stadium" },
      { week: 7, opponent: "Washington", location: "vs", stadium: "Michigan Stadium" },
      { week: 8, opponent: "Northwestern", location: "at", stadium: "Ryan Field" },
      { week: 9, opponent: "USC", location: "at", stadium: "Los Angeles Memorial Coliseum" },
      { week: 10, opponent: "Nebraska", location: "at", stadium: "Memorial Stadium" },
      { week: 11, opponent: "Michigan State", location: "at", stadium: "Spartan Stadium" },
      { week: 12, opponent: "Maryland", location: "at", stadium: "SECU Stadium" },
      { week: 13, opponent: "Ohio State", location: "vs", stadium: "Michigan Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "West Virginia",
    conference: "Big 12",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Pittsburgh", location: "vs", stadium: "Milan Puskar Stadium", teamScore: 42, opponentScore: 28 },
      { week: 2, opponent: "Duke", location: "vs", stadium: "Milan Puskar Stadium" },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "California", location: "at", stadium: "California Memorial Stadium" },
      { week: 5, opponent: "Colorado", location: "vs", stadium: "Milan Puskar Stadium" },
      { week: 6, opponent: "Utah", location: "vs", stadium: "Milan Puskar Stadium" },
      { week: 7, opponent: "Kansas", location: "at", stadium: "David Booth Kansas Memorial Stadium" },
      { week: 8, opponent: "BYU", location: "at", stadium: "LaVell Edwards Stadium" },
      { week: 9, opponent: "TCU", location: "vs", stadium: "Milan Puskar Stadium" },
      { week: 10, opponent: "Houston", location: "at", stadium: "TDECU Stadium" },
      { week: 11, opponent: "Arizona State", location: "at", stadium: "Mountain America Stadium" },
      { week: 12, opponent: "UCF", location: "at", stadium: "Acrisure Bounce House" },
      { week: 13, opponent: "Texas Tech", location: "vs", stadium: "Milan Puskar Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Colorado",
    conference: "Big 12",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Utah", location: "at", stadium: "Rice-Eccles Stadium", teamScore: 28, opponentScore: 20 },
      { week: 2, opponent: "Colorado State", location: "vs", stadium: "Folsom Field", teamScore: 36, opponentScore: 19 },
      { week: 3, opponent: "Arkansas", location: "at", stadium: "DW Reynolds Razorback Stadium" },
      { week: 4, note: "BYE" },
      { week: 5, opponent: "West Virginia", location: "at", stadium: "Milan Puskar Stadium" },
      { week: 6, opponent: "Kennesaw State", location: "vs", stadium: "Folsom Field" },
      { week: 7, opponent: "BYU", location: "vs", stadium: "Folsom Field" },
      { week: 8, opponent: "Iowa State", location: "vs", stadium: "Folsom Field" },
      { week: 9, opponent: "Arizona State", location: "vs", stadium: "Folsom Field" },
      { week: 10, opponent: "Kansas State", location: "at", stadium: "Bill Snyder Family Stadium" },
      { week: 11, opponent: "Arizona", location: "vs", stadium: "Folsom Field" },
      { week: 12, opponent: "Houston", location: "at", stadium: "TDECU Stadium" },
      { week: 13, opponent: "TCU", location: "at", stadium: "Amon G. Carter Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Wake Forest",
    conference: "ACC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Virginia Tech", location: "vs", stadium: "Allegacy Federal Credit Union Stadium", teamScore: 49, opponentScore: 10 },
      { week: 2, opponent: "Oklahoma", location: "at", stadium: "Gaylord-Oklahoma Memorial" },
      { week: 3, opponent: "Georgia", location: "at", stadium: "Sanford Stadium" },
      { week: 4, opponent: "NC State", location: "at", stadium: "Carter-Finley Stadium" },
      { week: 5, opponent: "Oregon State", location: "vs", stadium: "Allegacy Federal Credit Union Stadium" },
      { week: 6, opponent: "Virginia", location: "at", stadium: "Scott Stadium" },
      { week: 7, opponent: "Notre Dame", location: "vs", stadium: "Allegacy Federal Credit Union Stadium" },
      { week: 8, opponent: "Florida State", location: "vs", stadium: "Allegacy Federal Credit Union Stadium" },
      { week: 9, opponent: "Stanford", location: "at", stadium: "Stanford Stadium" },
      { week: 10, opponent: "Miami", location: "vs", stadium: "Allegacy Federal Credit Union Stadium" },
      { week: 11, opponent: "Boston College", location: "at", stadium: "Alumni Stadium" },
      { week: 12, opponent: "Georgia Tech", location: "vs", stadium: "Allegacy Federal Credit Union Stadium" },
      { week: 13, note: "BYE" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "UCLA",
    conference: "Big Ten",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "San Diego St.", location: "vs", stadium: "Rose Bowl Stadium", teamScore: 45, opponentScore: 7 },
      { week: 2, opponent: "Nebraska", location: "vs", stadium: "Rose Bowl Stadium", teamScore: 49, opponentScore: 7 },
      { week: 3, opponent: "California", location: "vs", stadium: "Rose Bowl Stadium" },
      { week: 4, opponent: "Ohio State", location: "at", stadium: "Ohio Stadium" },
      { week: 5, opponent: "Washington", location: "vs", stadium: "Rose Bowl Stadium" },
      { week: 6, note: "BYE" },
      { week: 7, opponent: "Virginia", location: "at", stadium: "Scott Stadium" },
      { week: 8, opponent: "Maryland", location: "vs", stadium: "Rose Bowl Stadium" },
      { week: 9, opponent: "Michigan State", location: "at", stadium: "Spartan Stadium" },
      { week: 10, opponent: "Penn State", location: "vs", stadium: "Rose Bowl Stadium" },
      { week: 11, opponent: "Indiana", location: "at", stadium: "Memorial Stadium" },
      { week: 12, opponent: "Northwestern", location: "at", stadium: "Ryan Field" },
      { week: 13, opponent: "USC", location: "at", stadium: "Los Angeles Memorial Coliseum" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Miami",
    conference: "ACC",
    /* CPU for 2029: wacky9speedy left the league before the season. No coached rows. */
    weeks: [
    ],
  },
  {
    team: "Notre Dame",
    conference: "Independent",
    /* CPU for 2029: Brian52682 left the league before the season. No coached rows. */
    weeks: [
    ],
  },
  {
    team: "Ole Miss",
    conference: "SEC",
    /* CPU for 2029: no active coach. No coached rows. */
    weeks: [
    ],
  },
  {
    team: "Oklahoma",
    conference: "SEC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "California", location: "at", stadium: "California Memorial Stadium", teamScore: 14, opponentScore: 52 },
      { week: 2, opponent: "Wake Forest", location: "vs", stadium: "Gaylord-Oklahoma Memorial" },
      { week: 3, opponent: "Nebraska", location: "vs", stadium: "Gaylord-Oklahoma Memorial" },
      { week: 4, opponent: "Oklahoma State", location: "vs", stadium: "Gaylord-Oklahoma Memorial" },
      { week: 5, note: "BYE" },
      { week: 6, opponent: "Missouri", location: "vs", stadium: "Gaylord-Oklahoma Memorial" },
      { week: 7, opponent: "Texas", location: "at", neutral: true, stadium: "Cotton Bowl" },
      { week: 8, opponent: "South Carolina", location: "at", stadium: "Williams-Brice Stadium" },
      { week: 9, opponent: "Auburn", location: "vs", stadium: "Gaylord-Oklahoma Memorial" },
      { week: 10, opponent: "Tennessee", location: "at", stadium: "Neyland Stadium" },
      { week: 11, opponent: "Ole Miss", location: "vs", stadium: "Gaylord-Oklahoma Memorial" },
      { week: 12, opponent: "Alabama", location: "at", stadium: "Saban Field at Bryant-Denny Stadium" },
      { week: 13, opponent: "LSU", location: "vs", stadium: "Gaylord-Oklahoma Memorial" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Alabama",
    conference: "SEC",
    /* CPU for 2029: no active coach. No coached rows. */
    weeks: [
    ],
  },
  {
    team: "Louisville",
    conference: "ACC",
    /* CPU for 2029: no active coach. No coached rows. */
    weeks: [
    ],
  },
  {
    team: "LSU",
    conference: "SEC",
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "SMU", location: "vs", stadium: "Tiger Stadium", teamScore: 36, opponentScore: 19 },
      { week: 2, opponent: "TCU", location: "vs", stadium: "Tiger Stadium" },
      { week: 3, note: "BYE" },
      { week: 4, opponent: "Vanderbilt", location: "at", stadium: "FirstBank Stadium" },
      { week: 5, opponent: "Ohio State", location: "at", stadium: "Ohio Stadium" },
      { week: 6, opponent: "UAB", location: "vs", stadium: "Tiger Stadium" },
      { week: 7, opponent: "Texas A&M", location: "vs", stadium: "Tiger Stadium" },
      { week: 8, opponent: "Alabama", location: "at", stadium: "Saban Field at Bryant-Denny Stadium" },
      { week: 9, opponent: "Florida", location: "vs", stadium: "Tiger Stadium" },
      { week: 10, opponent: "Ole Miss", location: "at", stadium: "Vaught-Hemingway Stadium" },
      { week: 11, opponent: "South Carolina", location: "vs", stadium: "Tiger Stadium" },
      { week: 12, opponent: "Arkansas", location: "vs", stadium: "Tiger Stadium" },
      { week: 13, opponent: "Oklahoma", location: "at", stadium: "Gaylord-Oklahoma Memorial" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
  {
    team: "Arkansas",
    conference: "SEC",
    /* Texan_hog returned in the 2028 preseason, taking Arkansas from week 0. */
    weeks: [
      { week: 0, note: "BYE" },
      { week: 1, opponent: "Tulsa", location: "vs", stadium: "DW Reynolds Razorback Stadium", teamScore: 42, opponentScore: 3 },
      { week: 2, opponent: "USC", location: "at", stadium: "Los Angeles Memorial Coliseum", teamScore: 30, opponentScore: 12 },
      { week: 3, opponent: "Colorado", location: "vs", stadium: "DW Reynolds Razorback Stadium" },
      { week: 4, opponent: "Auburn", location: "vs", stadium: "DW Reynolds Razorback Stadium" },
      { week: 5, opponent: "Texas", location: "at", stadium: "Texas Memorial Stadium" },
      { week: 6, opponent: "Tennessee", location: "at", stadium: "Neyland Stadium" },
      { week: 7, note: "BYE" },
      { week: 8, opponent: "Texas A&M", location: "vs", stadium: "DW Reynolds Razorback Stadium" },
      { week: 9, opponent: "Ole Miss", location: "at", stadium: "Vaught-Hemingway Stadium" },
      { week: 10, opponent: "Mississippi St", location: "vs", stadium: "DW Reynolds Razorback Stadium" },
      { week: 11, opponent: "Houston", location: "vs", stadium: "DW Reynolds Razorback Stadium" },
      { week: 12, opponent: "LSU", location: "at", stadium: "Tiger Stadium" },
      { week: 13, opponent: "Missouri", location: "vs", stadium: "DW Reynolds Razorback Stadium" },
      { week: 14, note: "Army-Navy Week" },
      { week: 15, note: "BYE" },
    ],
  },
];

/* Schedule-team-name -> roster-team-name, for the handful of cases
   where the in-game team name doesn't match what's in the sign-up
   sheet verbatim (e.g. "Cal" on the roster vs "California" in-game). */
const SCHEDULE_TEAM_ALIASES = {
  "California": "Cal",
  "Florida State": "FSU",
};
