/* ============================================================
   HEISMAN WATCH — the in-game watch list, one snapshot per week
   ------------------------------------------------------------
   This is the EA College Football 27 "Heisman Watch" screen as it
   appeared in the game, one entry per week. It is always exactly
   four players. The site shows it on the Top 25 tab, under the poll,
   and builds each player's history from every week he appears in.

   Like the Top 25, each week is frozen history: a snapshot of what the
   screen said that week. Never edit an earlier week to reflect a later
   one — add a new week instead. Players come and go; a player who
   drops off simply has no row that week, and that gap IS his history.

   WHAT THE SITE SHOWS, AND WHEN
   The same reveal rule as the poll: the site shows the newest week
   at or before SEASON.currentWeek. A week added here for a week the
   season hasn't reached sits in the repo invisible until the advance.

   HOW TO ADD A WEEK
   node tools/heisman.js --week N --file watch.json
   The tool checks for exactly four players, ranks 1-4, known team
   names, and refuses to overwrite a week that's already here.

   THE WINNER
   In Bowl Week 1 the screen's title changes from "Heisman Watchlist"
   to "Heisman Winner". That week's block carries `winner: true`
   (node tools/heisman.js --week N --winner ...) and its rank-1
   player is the winner. Go by the title, not the week number.

   Player shape:
     { rank, name, pos, team, year, number, archetype, ovr, height,
       weight, hometown, stats }
       rank       1-4, the order on the screen
       name       as the game prints it
       pos        "QB", "WR", "RB", ... as the game prints it
       team       must resolve to a roster or schedule team name
       year       "SR", "JR (RS)", ... as the game prints it
       number .. hometown
                  optional — the player card on the right of the
                  screen. Leave out anything not captured.
       stats      the SEASON STATS panel, in screen order, as
                  [label, value] pairs. Labels are whatever the game
                  shows for that position, so a QB and a WR carry
                  different sets. [] when not captured that week.
                  The six the screen shows, in order:
                    QB  PASS YDS, PASS TD, PASS COMP %, PASS INT,
                        RUSH ATT, RUSH YDS
                    WR  CATCHES, REC YDS, REC TD, LONG REC, REC YAC,
                        DROPS
       gameLog    optional — View Player Stats > Game Log, one entry
                  per game: { week, opponent, result, stats }, stats
                  as [label, value] pairs in the game's own columns.
                  The newest week's log is what the player history
                  shows game by game.
   ============================================================ */
const HEISMAN = [
  {
    week: 0,
    players: [
      { rank: 1, name: "Donovan Olugbode", pos: "WR", team: "Texas Tech", year: "SR", number: 17, archetype: "Contested Specialist", ovr: 95, height: "6'2\"", weight: 210, hometown: "Chicago, IL",
        stats: [["CATCHES", 0], ["REC YDS", 0], ["REC TD", 0], ["LONG REC", 0], ["REC YAC", 0], ["DROPS", 0]] },
      { rank: 2, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 91, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 0], ["PASS TD", 0], ["PASS COMP %", 0], ["PASS INT", 0], ["RUSH ATT", 0], ["RUSH YDS", 0]] },
      { rank: 3, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 0], ["PASS TD", 0], ["PASS COMP %", 0], ["PASS INT", 0], ["RUSH ATT", 0], ["RUSH YDS", 0]] },
      { rank: 4, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 90, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 0], ["PASS TD", 0], ["PASS COMP %", 0], ["PASS INT", 0], ["RUSH ATT", 0], ["RUSH YDS", 0]] },
    ],
  },
  {
    week: 1,
    players: [
      { rank: 1, name: "Donovan Olugbode", pos: "WR", team: "Texas Tech", year: "SR", number: 17, archetype: "Contested Specialist", ovr: 95, height: "6'2\"", weight: 210, hometown: "Chicago, IL",
        stats: [["CATCHES", 7], ["REC YDS", 96], ["REC TD", 0], ["LONG REC", 36], ["REC YAC", 34], ["DROPS", 0]] },
      { rank: 2, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 91, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 0], ["PASS TD", 0], ["PASS COMP %", 0], ["PASS INT", 0], ["RUSH ATT", 0], ["RUSH YDS", 0]] },
      { rank: 3, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 0], ["PASS TD", 0], ["PASS COMP %", 0], ["PASS INT", 0], ["RUSH ATT", 0], ["RUSH YDS", 0]] },
      { rank: 4, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 90, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 0], ["PASS TD", 0], ["PASS COMP %", 0], ["PASS INT", 0], ["RUSH ATT", 0], ["RUSH YDS", 0]] },
    ],
  },
  {
    week: 2,
    players: [
      { rank: 1, name: "Donovan Olugbode", pos: "WR", team: "Texas Tech", year: "SR", number: 17, archetype: "Contested Specialist", ovr: 95, height: "6'2\"", weight: 210, hometown: "Chicago, IL",
        stats: [["CATCHES", 11], ["REC YDS", 146], ["REC TD", 0], ["LONG REC", 36], ["REC YAC", 52], ["DROPS", 1]] },
      { rank: 2, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 91, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 268], ["PASS TD", 4], ["PASS COMP %", 57], ["PASS INT", 0], ["RUSH ATT", 14], ["RUSH YDS", 84]] },
      { rank: 3, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 182], ["PASS TD", 3], ["PASS COMP %", 50], ["PASS INT", 0], ["RUSH ATT", 13], ["RUSH YDS", 82]] },
      { rank: 4, name: "Landon Duckworth", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 4, archetype: "Pure Runner", ovr: 90, height: "6'4\"", weight: 213, hometown: "Jackson, AL",
        stats: [["PASS YDS", 0], ["PASS TD", 0], ["PASS COMP %", 0], ["PASS INT", 0], ["RUSH ATT", 0], ["RUSH YDS", 0]] },
    ],
  },
  {
    week: 3,
    players: [
      { rank: 1, name: "Quincy Porter", pos: "WR", team: "Miami", year: "JR (RS)", number: 80, archetype: "Contested Specialist", ovr: 90, height: "6'4\"", weight: 213, hometown: "Cherry Hill, NJ",
        stats: [["CATCHES", 13], ["REC YDS", 233], ["REC TD", 6], ["LONG REC", 52], ["REC YAC", 110], ["DROPS", 1]] },
      { rank: 2, name: "Gerald Ezekiel", pos: "QB", team: "Baldwin Wallace", year: "FR", number: 9, archetype: "Dual Threat", ovr: 73, height: "6'3\"", weight: 218, hometown: "Danville, KY",
        stats: [["PASS YDS", 584], ["PASS TD", 4], ["PASS COMP %", 70], ["PASS INT", 2], ["RUSH ATT", 47], ["RUSH YDS", 236]],
        gameLog: [
          { week: 0, opponent: "California", result: "W 45-14", stats: [["RATING", 160.8], ["YARDS", 193], ["TD", 2], ["INT", 0], ["LONG", 27], ["SACKS", 0], ["COMP", 19], ["ATT", 26], ["COMP%", 73], ["YPA", 7.4], ["SNAPS", 60]] },
          { week: 1, opponent: "Ole Miss", result: "W 33-7", stats: [["RATING", 104.8], ["YARDS", 121], ["TD", 0], ["INT", 2], ["LONG", 16], ["SACKS", 2], ["COMP", 19], ["ATT", 24], ["COMP%", 79], ["YPA", 5], ["SNAPS", 59]] },
          { week: 2, opponent: "Middle Tennessee", result: "W 28-10", stats: [["RATING", 163], ["YARDS", 270], ["TD", 2], ["INT", 0], ["LONG", 65], ["SACKS", 5], ["COMP", 18], ["ATT", 29], ["COMP%", 62], ["YPA", 9.3], ["SNAPS", 62]] },
        ] },
      { rank: 3, name: "Nick Bercovici", pos: "QB", team: "Oklahoma", year: "SO", number: 15, archetype: "Pure Runner", ovr: 85, height: "6'5\"", weight: 204, hometown: "Wichita Falls, TX",
        stats: [["PASS YDS", 437], ["PASS TD", 6], ["PASS COMP %", 75], ["PASS INT", 0], ["RUSH ATT", 34], ["RUSH YDS", 210]] },
      { rank: 4, name: "Jayden Sellers", pos: "WR", team: "South Carolina", year: "SR", number: 17, archetype: "Elusive Route Runner", ovr: 83, height: "5'11\"", weight: 190, hometown: "Florence, SC",
        stats: [["CATCHES", 17], ["REC YDS", 275], ["REC TD", 4], ["LONG REC", 81], ["REC YAC", 140], ["DROPS", 0]] },
    ],
  },
  {
    week: 4,
    players: [
      { rank: 1, name: "Quincy Porter", pos: "WR", team: "Miami", year: "JR (RS)", number: 80, archetype: "Contested Specialist", ovr: 90, height: "6'4\"", weight: 213, hometown: "Cherry Hill, NJ",
        stats: [["CATCHES", 19], ["REC YDS", 417], ["REC TD", 8], ["LONG REC", 84], ["REC YAC", 235], ["DROPS", 1]] },
      { rank: 2, name: "Chris Denson", pos: "QB", team: "Miami", year: "JR (RS)", number: 15, archetype: "Pure Runner", ovr: 87, height: "6'2\"", weight: 203, hometown: "Plant City, FL",
        stats: [["PASS YDS", 1117], ["PASS TD", 13], ["PASS COMP %", 65], ["PASS INT", 3], ["RUSH ATT", 30], ["RUSH YDS", 161]] },
      { rank: 3, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 91, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 857], ["PASS TD", 9], ["PASS COMP %", 70], ["PASS INT", 1], ["RUSH ATT", 30], ["RUSH YDS", 164]] },
      { rank: 4, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 767], ["PASS TD", 9], ["PASS COMP %", 63], ["PASS INT", 1], ["RUSH ATT", 43], ["RUSH YDS", 273]] },
    ],
  },
  {
    week: 5,
    players: [
      { rank: 1, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 1089], ["PASS TD", 11], ["PASS COMP %", 68], ["PASS INT", 1], ["RUSH ATT", 54], ["RUSH YDS", 403]] },
      { rank: 2, name: "Chris Denson", pos: "QB", team: "Miami", year: "JR (RS)", number: 15, archetype: "Pure Runner", ovr: 87, height: "6'2\"", weight: 203, hometown: "Plant City, FL",
        stats: [["PASS YDS", 1495], ["PASS TD", 17], ["PASS COMP %", 69], ["PASS INT", 4], ["RUSH ATT", 40], ["RUSH YDS", 162]] },
      { rank: 3, name: "Quincy Porter", pos: "WR", team: "Miami", year: "JR (RS)", number: 80, archetype: "Contested Specialist", ovr: 91, height: "6'4\"", weight: 213, hometown: "Cherry Hill, NJ",
        stats: [["CATCHES", 24], ["REC YDS", 479], ["REC TD", 9], ["LONG REC", 84], ["REC YAC", 257], ["DROPS", 2]] },
      { rank: 4, name: "Jimmy Simon", pos: "QB", team: "USC", year: "SO", number: 1, archetype: "Backfield Creator", ovr: 82, height: "6'3\"", weight: 196, hometown: "Concord, CA",
        stats: [["PASS YDS", 1357], ["PASS TD", 10], ["PASS COMP %", 63], ["PASS INT", 2], ["RUSH ATT", 38], ["RUSH YDS", 130]] },
    ],
  },
  {
    week: 6,
    players: [
      { rank: 1, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 1277], ["PASS TD", 11], ["PASS COMP %", 68], ["PASS INT", 1], ["RUSH ATT", 64], ["RUSH YDS", 472]] },
      { rank: 2, name: "Chris Denson", pos: "QB", team: "Miami", year: "JR (RS)", number: 15, archetype: "Pure Runner", ovr: 87, height: "6'2\"", weight: 203, hometown: "Plant City, FL",
        stats: [["PASS YDS", 1665], ["PASS TD", 20], ["PASS COMP %", 65], ["PASS INT", 4], ["RUSH ATT", 48], ["RUSH YDS", 231]] },
      { rank: 3, name: "Connor Salmin", pos: "WR", team: "Dillon", year: "SO (RS)", number: 6, archetype: "Gadget", ovr: 88, height: "6'1\"", weight: 195, hometown: "Winchester, VA",
        stats: [["CATCHES", 51], ["REC YDS", 815], ["REC TD", 10], ["LONG REC", 71], ["REC YAC", 444], ["DROPS", 1]],
        gameLog: [
          { week: 0, opponent: "Cincinnati", result: "W 28-17", stats: [["REC", 10], ["YARDS", 147], ["AVG", 14.7], ["TD", 1], ["RAC", 58], ["RAC AVG", 5.8], ["LONG", 60], ["SNAPS", 58]] },
          { week: 1, opponent: "Auburn", result: "L 44-25", stats: [["REC", 7], ["YARDS", 90], ["AVG", 12.9], ["TD", 0], ["RAC", 28], ["RAC AVG", 4], ["LONG", 27], ["SNAPS", 87]] },
          { week: 2, opponent: "Michigan", result: "L 32-25", stats: [["REC", 6], ["YARDS", 40], ["AVG", 6.7], ["TD", 1], ["RAC", 15], ["RAC AVG", 2.5], ["LONG", 17], ["SNAPS", 56]] },
          { week: 4, opponent: "Boston College", result: "W 45-27", stats: [["REC", 10], ["YARDS", 222], ["AVG", 22.2], ["TD", 3], ["RAC", 154], ["RAC AVG", 15.4], ["LONG", 58], ["SNAPS", 52]] },
          { week: 5, opponent: "Louisiana Tech", result: "W 49-34", stats: [["REC", 9], ["YARDS", 210], ["AVG", 23.3], ["TD", 3], ["RAC", 121], ["RAC AVG", 13.4], ["LONG", 71], ["SNAPS", 44]] },
          { week: 6, opponent: "Marshall", result: "W 41-10", stats: [["REC", 9], ["YARDS", 106], ["AVG", 11.8], ["TD", 2], ["RAC", 68], ["RAC AVG", 7.6], ["LONG", 23], ["SNAPS", 59]] },
        ] },
      { rank: 4, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 91, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 1249], ["PASS TD", 12], ["PASS COMP %", 71], ["PASS INT", 1], ["RUSH ATT", 42], ["RUSH YDS", 187]] },
    ],
  },
  {
    week: 7,
    players: [
      { rank: 1, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 1617], ["PASS TD", 14], ["PASS COMP %", 70], ["PASS INT", 1], ["RUSH ATT", 79], ["RUSH YDS", 551]] },
      { rank: 2, name: "Chris Denson", pos: "QB", team: "Miami", year: "JR (RS)", number: 15, archetype: "Pure Runner", ovr: 87, height: "6'2\"", weight: 203, hometown: "Plant City, FL",
        stats: [["PASS YDS", 1996], ["PASS TD", 23], ["PASS COMP %", 66], ["PASS INT", 5], ["RUSH ATT", 56], ["RUSH YDS", 243]] },
      { rank: 3, name: "Connor Salmin", pos: "WR", team: "Dillon", year: "SO (RS)", number: 6, archetype: "Gadget", ovr: 88, height: "6'1\"", weight: 195, hometown: "Winchester, VA",
        stats: [["CATCHES", 59], ["REC YDS", 912], ["REC TD", 12], ["LONG REC", 71], ["REC YAC", 517], ["DROPS", 1]],
        gameLog: [
          { week: 0, opponent: "Cincinnati", result: "W 28-17", stats: [["REC", 10], ["YARDS", 147], ["AVG", 14.7], ["TD", 1], ["RAC", 58], ["RAC AVG", 5.8], ["LONG", 60], ["SNAPS", 58]] },
          { week: 1, opponent: "Auburn", result: "L 44-25", stats: [["REC", 7], ["YARDS", 90], ["AVG", 12.9], ["TD", 0], ["RAC", 28], ["RAC AVG", 4], ["LONG", 27], ["SNAPS", 87]] },
          { week: 2, opponent: "Michigan", result: "L 32-25", stats: [["REC", 6], ["YARDS", 40], ["AVG", 6.7], ["TD", 1], ["RAC", 15], ["RAC AVG", 2.5], ["LONG", 17], ["SNAPS", 56]] },
          { week: 4, opponent: "Boston College", result: "W 45-27", stats: [["REC", 10], ["YARDS", 222], ["AVG", 22.2], ["TD", 3], ["RAC", 154], ["RAC AVG", 15.4], ["LONG", 58], ["SNAPS", 52]] },
          { week: 5, opponent: "Louisiana Tech", result: "W 49-34", stats: [["REC", 9], ["YARDS", 210], ["AVG", 23.3], ["TD", 3], ["RAC", 121], ["RAC AVG", 13.4], ["LONG", 71], ["SNAPS", 44]] },
          { week: 6, opponent: "Marshall", result: "W 41-10", stats: [["REC", 9], ["YARDS", 106], ["AVG", 11.8], ["TD", 2], ["RAC", 68], ["RAC AVG", 7.6], ["LONG", 23], ["SNAPS", 59]] },
          { week: 7, opponent: "UL Monroe", result: "W 44-27", stats: [["REC", 8], ["YARDS", 97], ["AVG", 12.1], ["TD", 2], ["RAC", 73], ["RAC AVG", 9.1], ["LONG", 58], ["SNAPS", 63]] },
        ] },
      { rank: 4, name: "Quincy Porter", pos: "WR", team: "Miami", year: "JR (RS)", number: 80, archetype: "Contested Specialist", ovr: 91, height: "6'4\"", weight: 213, hometown: "Cherry Hill, NJ",
        stats: [["CATCHES", 39], ["REC YDS", 667], ["REC TD", 11], ["LONG REC", 84], ["REC YAC", 313], ["DROPS", 2]] },
    ],
  },
  {
    week: 8,
    players: [
      { rank: 1, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 1896], ["PASS TD", 17], ["PASS COMP %", 73], ["PASS INT", 1], ["RUSH ATT", 83], ["RUSH YDS", 551]] },
      { rank: 2, name: "Connor Salmin", pos: "WR", team: "Dillon", year: "SO (RS)", number: 6, archetype: "Gadget", ovr: 88, height: "6'1\"", weight: 195, hometown: "Winchester, VA",
        stats: [["CATCHES", 67], ["REC YDS", 1019], ["REC TD", 14], ["LONG REC", 71], ["REC YAC", 566], ["DROPS", 1]],
        gameLog: [
          { week: 0, opponent: "Cincinnati", result: "W 28-17", stats: [["REC", 10], ["YARDS", 147], ["AVG", 14.7], ["TD", 1], ["RAC", 58], ["RAC AVG", 5.8], ["LONG", 60], ["SNAPS", 58]] },
          { week: 1, opponent: "Auburn", result: "L 44-25", stats: [["REC", 7], ["YARDS", 90], ["AVG", 12.9], ["TD", 0], ["RAC", 28], ["RAC AVG", 4], ["LONG", 27], ["SNAPS", 87]] },
          { week: 2, opponent: "Michigan", result: "L 32-25", stats: [["REC", 6], ["YARDS", 40], ["AVG", 6.7], ["TD", 1], ["RAC", 15], ["RAC AVG", 2.5], ["LONG", 17], ["SNAPS", 56]] },
          { week: 4, opponent: "Boston College", result: "W 45-27", stats: [["REC", 10], ["YARDS", 222], ["AVG", 22.2], ["TD", 3], ["RAC", 154], ["RAC AVG", 15.4], ["LONG", 58], ["SNAPS", 52]] },
          { week: 5, opponent: "Louisiana Tech", result: "W 49-34", stats: [["REC", 9], ["YARDS", 210], ["AVG", 23.3], ["TD", 3], ["RAC", 121], ["RAC AVG", 13.4], ["LONG", 71], ["SNAPS", 44]] },
          { week: 6, opponent: "Marshall", result: "W 41-10", stats: [["REC", 9], ["YARDS", 106], ["AVG", 11.8], ["TD", 2], ["RAC", 68], ["RAC AVG", 7.6], ["LONG", 23], ["SNAPS", 59]] },
          { week: 7, opponent: "UL Monroe", result: "W 44-27", stats: [["REC", 8], ["YARDS", 97], ["AVG", 12.1], ["TD", 2], ["RAC", 73], ["RAC AVG", 9.1], ["LONG", 58], ["SNAPS", 63]] },
          { week: 8, opponent: "Troy", result: "W 38-24", stats: [["REC", 8], ["YARDS", 107], ["AVG", 13.4], ["TD", 2], ["RAC", 49], ["RAC AVG", 6.1], ["LONG", 40], ["SNAPS", 54]] },
        ] },
      { rank: 3, name: "Chris Denson", pos: "QB", team: "Miami", year: "JR (RS)", number: 15, archetype: "Pure Runner", ovr: 87, height: "6'2\"", weight: 203, hometown: "Plant City, FL",
        stats: [["PASS YDS", 2082], ["PASS TD", 23], ["PASS COMP %", 64], ["PASS INT", 6], ["RUSH ATT", 68], ["RUSH YDS", 340]] },
      { rank: 4, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 91, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 1693], ["PASS TD", 12], ["PASS COMP %", 69], ["PASS INT", 2], ["RUSH ATT", 70], ["RUSH YDS", 356]] },
    ],
  },
  {
    week: 9,
    players: [
      { rank: 1, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 2248], ["PASS TD", 19], ["PASS COMP %", 71], ["PASS INT", 2], ["RUSH ATT", 94], ["RUSH YDS", 560]] },
      { rank: 2, name: "Connor Salmin", pos: "WR", team: "Dillon", year: "SO (RS)", number: 6, archetype: "Gadget", ovr: 88, height: "6'1\"", weight: 195, hometown: "Winchester, VA",
        stats: [["CATCHES", 67], ["REC YDS", 1019], ["REC TD", 14], ["LONG REC", 71], ["REC YAC", 566], ["DROPS", 1]],
        gameLog: [
          { week: 0, opponent: "Cincinnati", result: "W 28-17", stats: [["REC", 10], ["YARDS", 147], ["AVG", 14.7], ["TD", 1], ["RAC", 58], ["RAC AVG", 5.8], ["LONG", 60], ["SNAPS", 58]] },
          { week: 1, opponent: "Auburn", result: "L 44-25", stats: [["REC", 7], ["YARDS", 90], ["AVG", 12.9], ["TD", 0], ["RAC", 28], ["RAC AVG", 4], ["LONG", 27], ["SNAPS", 87]] },
          { week: 2, opponent: "Michigan", result: "L 32-25", stats: [["REC", 6], ["YARDS", 40], ["AVG", 6.7], ["TD", 1], ["RAC", 15], ["RAC AVG", 2.5], ["LONG", 17], ["SNAPS", 56]] },
          { week: 4, opponent: "Boston College", result: "W 45-27", stats: [["REC", 10], ["YARDS", 222], ["AVG", 22.2], ["TD", 3], ["RAC", 154], ["RAC AVG", 15.4], ["LONG", 58], ["SNAPS", 52]] },
          { week: 5, opponent: "Louisiana Tech", result: "W 49-34", stats: [["REC", 9], ["YARDS", 210], ["AVG", 23.3], ["TD", 3], ["RAC", 121], ["RAC AVG", 13.4], ["LONG", 71], ["SNAPS", 44]] },
          { week: 6, opponent: "Marshall", result: "W 41-10", stats: [["REC", 9], ["YARDS", 106], ["AVG", 11.8], ["TD", 2], ["RAC", 68], ["RAC AVG", 7.6], ["LONG", 23], ["SNAPS", 59]] },
          { week: 7, opponent: "UL Monroe", result: "W 44-27", stats: [["REC", 8], ["YARDS", 97], ["AVG", 12.1], ["TD", 2], ["RAC", 73], ["RAC AVG", 9.1], ["LONG", 58], ["SNAPS", 63]] },
          { week: 8, opponent: "Troy", result: "W 38-24", stats: [["REC", 8], ["YARDS", 107], ["AVG", 13.4], ["TD", 2], ["RAC", 49], ["RAC AVG", 6.1], ["LONG", 40], ["SNAPS", 54]] },
        ] },
      { rank: 3, name: "Chris Denson", pos: "QB", team: "Miami", year: "JR (RS)", number: 15, archetype: "Pure Runner", ovr: 87, height: "6'2\"", weight: 203, hometown: "Plant City, FL",
        stats: [["PASS YDS", 2422], ["PASS TD", 27], ["PASS COMP %", 66], ["PASS INT", 7], ["RUSH ATT", 72], ["RUSH YDS", 344]] },
      { rank: 4, name: "Quincy Porter", pos: "WR", team: "Miami", year: "JR (RS)", number: 80, archetype: "Contested Specialist", ovr: 91, height: "6'4\"", weight: 213, hometown: "Cherry Hill, NJ",
        stats: [["CATCHES", 52], ["REC YDS", 873], ["REC TD", 13], ["LONG REC", 84], ["REC YAC", 369], ["DROPS", 2]] },
    ],
  },
  {
    week: 10,
    players: [
      { rank: 1, name: "Connor Salmin", pos: "WR", team: "Dillon", year: "SO (RS)", number: 6, archetype: "Gadget", ovr: 88, height: "6'1\"", weight: 195, hometown: "Winchester, VA",
        stats: [["CATCHES", 77], ["REC YDS", 1210], ["REC TD", 15], ["LONG REC", 87], ["REC YAC", 714], ["DROPS", 2]],
        gameLog: [
          { week: 0, opponent: "Cincinnati", result: "W 28-17", stats: [["REC", 10], ["YARDS", 147], ["AVG", 14.7], ["TD", 1], ["RAC", 58], ["RAC AVG", 5.8], ["LONG", 60], ["SNAPS", 58]] },
          { week: 1, opponent: "Auburn", result: "L 44-25", stats: [["REC", 7], ["YARDS", 90], ["AVG", 12.9], ["TD", 0], ["RAC", 28], ["RAC AVG", 4], ["LONG", 27], ["SNAPS", 87]] },
          { week: 2, opponent: "Michigan", result: "L 32-25", stats: [["REC", 6], ["YARDS", 40], ["AVG", 6.7], ["TD", 1], ["RAC", 15], ["RAC AVG", 2.5], ["LONG", 17], ["SNAPS", 56]] },
          { week: 4, opponent: "Boston College", result: "W 45-27", stats: [["REC", 10], ["YARDS", 222], ["AVG", 22.2], ["TD", 3], ["RAC", 154], ["RAC AVG", 15.4], ["LONG", 58], ["SNAPS", 52]] },
          { week: 5, opponent: "Louisiana Tech", result: "W 49-34", stats: [["REC", 9], ["YARDS", 210], ["AVG", 23.3], ["TD", 3], ["RAC", 121], ["RAC AVG", 13.4], ["LONG", 71], ["SNAPS", 44]] },
          { week: 6, opponent: "Marshall", result: "W 41-10", stats: [["REC", 9], ["YARDS", 106], ["AVG", 11.8], ["TD", 2], ["RAC", 68], ["RAC AVG", 7.6], ["LONG", 23], ["SNAPS", 59]] },
          { week: 7, opponent: "UL Monroe", result: "W 44-27", stats: [["REC", 8], ["YARDS", 97], ["AVG", 12.1], ["TD", 2], ["RAC", 73], ["RAC AVG", 9.1], ["LONG", 58], ["SNAPS", 63]] },
          { week: 8, opponent: "Troy", result: "W 38-24", stats: [["REC", 8], ["YARDS", 107], ["AVG", 13.4], ["TD", 2], ["RAC", 49], ["RAC AVG", 6.1], ["LONG", 40], ["SNAPS", 54]] },
          { week: 9, opponent: "Coastal Carolina", result: "W 34-13", stats: [["REC", 10], ["YARDS", 191], ["AVG", 19.1], ["TD", 1], ["RAC", 148], ["RAC AVG", 14.8], ["LONG", 87], ["SNAPS", 58]] },
        ] },
      { rank: 2, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 91, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 2343], ["PASS TD", 16], ["PASS COMP %", 68], ["PASS INT", 3], ["RUSH ATT", 93], ["RUSH YDS", 450]] },
      { rank: 3, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 93, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 2442], ["PASS TD", 23], ["PASS COMP %", 65], ["PASS INT", 6], ["RUSH ATT", 103], ["RUSH YDS", 578]] },
      { rank: 4, name: "Chris Denson", pos: "QB", team: "Miami", year: "JR (RS)", number: 15, archetype: "Pure Runner", ovr: 87, height: "6'2\"", weight: 203, hometown: "Plant City, FL",
        stats: [["PASS YDS", 2422], ["PASS TD", 27], ["PASS COMP %", 66], ["PASS INT", 7], ["RUSH ATT", 72], ["RUSH YDS", 344]] },
    ],
  },
  {
    week: 11,
    players: [
      { rank: 1, name: "Connor Salmin", pos: "WR", team: "Dillon", year: "SO (RS)", number: 6, archetype: "Gadget", ovr: 88, height: "6'1\"", weight: 195, hometown: "Winchester, VA",
        stats: [["CATCHES", 80], ["REC YDS", 1248], ["REC TD", 15], ["LONG REC", 87], ["REC YAC", 727], ["DROPS", 2]],
        gameLog: [
          { week: 0, opponent: "Cincinnati", result: "W 28-17", stats: [["REC", 10], ["YARDS", 147], ["AVG", 14.7], ["TD", 1], ["RAC", 58], ["RAC AVG", 5.8], ["LONG", 60], ["SNAPS", 58]] },
          { week: 1, opponent: "Auburn", result: "L 44-25", stats: [["REC", 7], ["YARDS", 90], ["AVG", 12.9], ["TD", 0], ["RAC", 28], ["RAC AVG", 4], ["LONG", 27], ["SNAPS", 87]] },
          { week: 2, opponent: "Michigan", result: "L 32-25", stats: [["REC", 6], ["YARDS", 40], ["AVG", 6.7], ["TD", 1], ["RAC", 15], ["RAC AVG", 2.5], ["LONG", 17], ["SNAPS", 56]] },
          { week: 4, opponent: "Boston College", result: "W 45-27", stats: [["REC", 10], ["YARDS", 222], ["AVG", 22.2], ["TD", 3], ["RAC", 154], ["RAC AVG", 15.4], ["LONG", 58], ["SNAPS", 52]] },
          { week: 5, opponent: "Louisiana Tech", result: "W 49-34", stats: [["REC", 9], ["YARDS", 210], ["AVG", 23.3], ["TD", 3], ["RAC", 121], ["RAC AVG", 13.4], ["LONG", 71], ["SNAPS", 44]] },
          { week: 6, opponent: "Marshall", result: "W 41-10", stats: [["REC", 9], ["YARDS", 106], ["AVG", 11.8], ["TD", 2], ["RAC", 68], ["RAC AVG", 7.6], ["LONG", 23], ["SNAPS", 59]] },
          { week: 7, opponent: "UL Monroe", result: "W 44-27", stats: [["REC", 8], ["YARDS", 97], ["AVG", 12.1], ["TD", 2], ["RAC", 73], ["RAC AVG", 9.1], ["LONG", 58], ["SNAPS", 63]] },
          { week: 8, opponent: "Troy", result: "W 38-24", stats: [["REC", 8], ["YARDS", 107], ["AVG", 13.4], ["TD", 2], ["RAC", 49], ["RAC AVG", 6.1], ["LONG", 40], ["SNAPS", 54]] },
          { week: 9, opponent: "Coastal Carolina", result: "W 34-13", stats: [["REC", 10], ["YARDS", 191], ["AVG", 19.1], ["TD", 1], ["RAC", 148], ["RAC AVG", 14.8], ["LONG", 87], ["SNAPS", 58]] },
          { week: 10, opponent: "Southern Mississippi", result: "W 38-6", stats: [["REC", 3], ["YARDS", 38], ["AVG", 12.7], ["TD", 0], ["RAC", 13], ["RAC AVG", 4.3], ["LONG", 24], ["SNAPS", 79]] },
        ] },
      { rank: 2, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 91, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 2698], ["PASS TD", 18], ["PASS COMP %", 67], ["PASS INT", 3], ["RUSH ATT", 100], ["RUSH YDS", 457]] },
      { rank: 3, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 2709], ["PASS TD", 23], ["PASS COMP %", 71], ["PASS INT", 2], ["RUSH ATT", 104], ["RUSH YDS", 620]] },
      { rank: 4, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 93, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 2727], ["PASS TD", 26], ["PASS COMP %", 66], ["PASS INT", 7], ["RUSH ATT", 114], ["RUSH YDS", 627]] },
    ],
  },
  {
    week: 12,
    players: [
      { rank: 1, name: "Connor Salmin", pos: "WR", team: "Dillon", year: "SO (RS)", number: 6, archetype: "Gadget", ovr: 88, height: "6'1\"", weight: 195, hometown: "Winchester, VA",
        stats: [["CATCHES", 80], ["REC YDS", 1248], ["REC TD", 15], ["LONG REC", 87], ["REC YAC", 727], ["DROPS", 2]],
        gameLog: [
          { week: 0, opponent: "Cincinnati", result: "W 28-17", stats: [["REC", 10], ["YARDS", 147], ["AVG", 14.7], ["TD", 1], ["RAC", 58], ["RAC AVG", 5.8], ["LONG", 60], ["SNAPS", 58]] },
          { week: 1, opponent: "Auburn", result: "L 44-25", stats: [["REC", 7], ["YARDS", 90], ["AVG", 12.9], ["TD", 0], ["RAC", 28], ["RAC AVG", 4], ["LONG", 27], ["SNAPS", 87]] },
          { week: 2, opponent: "Michigan", result: "L 32-25", stats: [["REC", 6], ["YARDS", 40], ["AVG", 6.7], ["TD", 1], ["RAC", 15], ["RAC AVG", 2.5], ["LONG", 17], ["SNAPS", 56]] },
          { week: 4, opponent: "Boston College", result: "W 45-27", stats: [["REC", 10], ["YARDS", 222], ["AVG", 22.2], ["TD", 3], ["RAC", 154], ["RAC AVG", 15.4], ["LONG", 58], ["SNAPS", 52]] },
          { week: 5, opponent: "Louisiana Tech", result: "W 49-34", stats: [["REC", 9], ["YARDS", 210], ["AVG", 23.3], ["TD", 3], ["RAC", 121], ["RAC AVG", 13.4], ["LONG", 71], ["SNAPS", 44]] },
          { week: 6, opponent: "Marshall", result: "W 41-10", stats: [["REC", 9], ["YARDS", 106], ["AVG", 11.8], ["TD", 2], ["RAC", 68], ["RAC AVG", 7.6], ["LONG", 23], ["SNAPS", 59]] },
          { week: 7, opponent: "UL Monroe", result: "W 44-27", stats: [["REC", 8], ["YARDS", 97], ["AVG", 12.1], ["TD", 2], ["RAC", 73], ["RAC AVG", 9.1], ["LONG", 58], ["SNAPS", 63]] },
          { week: 8, opponent: "Troy", result: "W 38-24", stats: [["REC", 8], ["YARDS", 107], ["AVG", 13.4], ["TD", 2], ["RAC", 49], ["RAC AVG", 6.1], ["LONG", 40], ["SNAPS", 54]] },
          { week: 9, opponent: "Coastal Carolina", result: "W 34-13", stats: [["REC", 10], ["YARDS", 191], ["AVG", 19.1], ["TD", 1], ["RAC", 148], ["RAC AVG", 14.8], ["LONG", 87], ["SNAPS", 58]] },
          { week: 10, opponent: "Southern Mississippi", result: "W 38-6", stats: [["REC", 3], ["YARDS", 38], ["AVG", 12.7], ["TD", 0], ["RAC", 13], ["RAC AVG", 4.3], ["LONG", 24], ["SNAPS", 79]] },
        ] },
      { rank: 2, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 93, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 3039], ["PASS TD", 27], ["PASS COMP %", 66], ["PASS INT", 8], ["RUSH ATT", 127], ["RUSH YDS", 644]] },
      { rank: 3, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 2975], ["PASS TD", 26], ["PASS COMP %", 72], ["PASS INT", 3], ["RUSH ATT", 111], ["RUSH YDS", 621]] },
      { rank: 4, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 91, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 3052], ["PASS TD", 20], ["PASS COMP %", 67], ["PASS INT", 5], ["RUSH ATT", 111], ["RUSH YDS", 442]] },
    ],
  },
  {
    week: 13,
    players: [
      { rank: 1, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 3173], ["PASS TD", 26], ["PASS COMP %", 71], ["PASS INT", 3], ["RUSH ATT", 119], ["RUSH YDS", 735]] },
      { rank: 2, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 93, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 3325], ["PASS TD", 28], ["PASS COMP %", 65], ["PASS INT", 8], ["RUSH ATT", 144], ["RUSH YDS", 671]] },
      { rank: 3, name: "Connor Salmin", pos: "WR", team: "Dillon", year: "SO (RS)", number: 6, archetype: "Gadget", ovr: 88, height: "6'1\"", weight: 195, hometown: "Winchester, VA",
        stats: [["CATCHES", 84], ["REC YDS", 1284], ["REC TD", 15], ["LONG REC", 87], ["REC YAC", 749], ["DROPS", 2]],
        gameLog: [
          { week: 0, opponent: "Cincinnati", result: "W 28-17", stats: [["REC", 10], ["YARDS", 147], ["AVG", 14.7], ["TD", 1], ["RAC", 58], ["RAC AVG", 5.8], ["LONG", 60], ["SNAPS", 58]] },
          { week: 1, opponent: "Auburn", result: "L 44-25", stats: [["REC", 7], ["YARDS", 90], ["AVG", 12.9], ["TD", 0], ["RAC", 28], ["RAC AVG", 4], ["LONG", 27], ["SNAPS", 87]] },
          { week: 2, opponent: "Michigan", result: "L 32-25", stats: [["REC", 6], ["YARDS", 40], ["AVG", 6.7], ["TD", 1], ["RAC", 15], ["RAC AVG", 2.5], ["LONG", 17], ["SNAPS", 56]] },
          { week: 4, opponent: "Boston College", result: "W 45-27", stats: [["REC", 10], ["YARDS", 222], ["AVG", 22.2], ["TD", 3], ["RAC", 154], ["RAC AVG", 15.4], ["LONG", 58], ["SNAPS", 52]] },
          { week: 5, opponent: "Louisiana Tech", result: "W 49-34", stats: [["REC", 9], ["YARDS", 210], ["AVG", 23.3], ["TD", 3], ["RAC", 121], ["RAC AVG", 13.4], ["LONG", 71], ["SNAPS", 44]] },
          { week: 6, opponent: "Marshall", result: "W 41-10", stats: [["REC", 9], ["YARDS", 106], ["AVG", 11.8], ["TD", 2], ["RAC", 68], ["RAC AVG", 7.6], ["LONG", 23], ["SNAPS", 59]] },
          { week: 7, opponent: "UL Monroe", result: "W 44-27", stats: [["REC", 8], ["YARDS", 97], ["AVG", 12.1], ["TD", 2], ["RAC", 73], ["RAC AVG", 9.1], ["LONG", 58], ["SNAPS", 63]] },
          { week: 8, opponent: "Troy", result: "W 38-24", stats: [["REC", 8], ["YARDS", 107], ["AVG", 13.4], ["TD", 2], ["RAC", 49], ["RAC AVG", 6.1], ["LONG", 40], ["SNAPS", 54]] },
          { week: 9, opponent: "Coastal Carolina", result: "W 34-13", stats: [["REC", 10], ["YARDS", 191], ["AVG", 19.1], ["TD", 1], ["RAC", 148], ["RAC AVG", 14.8], ["LONG", 87], ["SNAPS", 58]] },
          { week: 10, opponent: "Southern Mississippi", result: "W 38-6", stats: [["REC", 3], ["YARDS", 38], ["AVG", 12.7], ["TD", 0], ["RAC", 13], ["RAC AVG", 4.3], ["LONG", 24], ["SNAPS", 79]] },
          { week: 12, opponent: "Baldwin Wallace", result: "L 31-13", stats: [["REC", 4], ["YARDS", 36], ["AVG", 9], ["TD", 0], ["RAC", 22], ["RAC AVG", 5.5], ["LONG", 22], ["SNAPS", 50]] },
        ] },
      { rank: 4, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 91, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 3453], ["PASS TD", 21], ["PASS COMP %", 68], ["PASS INT", 8], ["RUSH ATT", 129], ["RUSH YDS", 447]] },
    ],
  },
  {
    week: 14,
    players: [
      { rank: 1, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 3559], ["PASS TD", 30], ["PASS COMP %", 71], ["PASS INT", 5], ["RUSH ATT", 129], ["RUSH YDS", 778]] },
      { rank: 2, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 93, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 3596], ["PASS TD", 29], ["PASS COMP %", 65], ["PASS INT", 8], ["RUSH ATT", 159], ["RUSH YDS", 701]] },
      { rank: 3, name: "Liam Thorpe", pos: "WR", team: "Stanford", year: "JR (RS)", number: 13, archetype: "Elusive Route Runner", ovr: 80, height: "6'0\"", weight: 202, hometown: "Hamburg, NY",
        stats: [["CATCHES", 89], ["REC YDS", 1714], ["REC TD", 12], ["LONG REC", 87], ["REC YAC", 494], ["DROPS", 9]] },
      { rank: 4, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 91, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 3817], ["PASS TD", 25], ["PASS COMP %", 68], ["PASS INT", 9], ["RUSH ATT", 146], ["RUSH YDS", 505]] },
    ],
  },
  {
    week: 15,
    players: [
      { rank: 1, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 93, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 3596], ["PASS TD", 29], ["PASS COMP %", 65], ["PASS INT", 8], ["RUSH ATT", 159], ["RUSH YDS", 701]] },
      { rank: 2, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 3559], ["PASS TD", 30], ["PASS COMP %", 71], ["PASS INT", 5], ["RUSH ATT", 129], ["RUSH YDS", 778]] },
      { rank: 3, name: "Liam Thorpe", pos: "WR", team: "Stanford", year: "JR (RS)", number: 13, archetype: "Elusive Route Runner", ovr: 80, height: "6'0\"", weight: 202, hometown: "Hamburg, NY",
        stats: [["CATCHES", 89], ["REC YDS", 1714], ["REC TD", 12], ["LONG REC", 87], ["REC YAC", 494], ["DROPS", 9]] },
      { rank: 4, name: "Bryce Underwood", pos: "QB", team: "LSU", year: "SR", number: 19, archetype: "Backfield Creator", ovr: 91, height: "6'4\"", weight: 230, hometown: "Detroit, MI",
        stats: [["PASS YDS", 3817], ["PASS TD", 25], ["PASS COMP %", 68], ["PASS INT", 9], ["RUSH ATT", 146], ["RUSH YDS", 505]] },
    ],
  },
  {
    week: 16,
    winner: true,
    players: [
      { rank: 1, name: "Jake Fette", pos: "QB", team: "Texas A&M", year: "SO (RS)", number: 16, archetype: "Pure Runner", ovr: 90, height: "6'1\"", weight: 201, hometown: "El Paso, TX",
        stats: [["PASS YDS", 3839], ["PASS TD", 32], ["PASS COMP %", 71], ["PASS INT", 6], ["RUSH ATT", 134], ["RUSH YDS", 814]] },
      { rank: 2, name: "Connor Salmin", pos: "WR", team: "Dillon", year: "SO (RS)", number: 6, archetype: "Gadget", ovr: 88, height: "6'1\"", weight: 195, hometown: "Winchester, VA",
        stats: [["CATCHES", 97], ["REC YDS", 1418], ["REC TD", 16], ["LONG REC", 87], ["REC YAC", 806], ["DROPS", 2]] },
      { rank: 3, name: "Quincy Porter", pos: "WR", team: "Miami", year: "JR (RS)", number: 80, archetype: "Contested Specialist", ovr: 92, height: "6'4\"", weight: 213, hometown: "Cherry Hill, NJ",
        stats: [["CATCHES", 88], ["REC YDS", 1371], ["REC TD", 16], ["LONG REC", 84], ["REC YAC", 587], ["DROPS", 4]] },
      { rank: 4, name: "Grant Lawless", pos: "QB", team: "Clemson", year: "SO (RS)", number: 11, archetype: "Pure Runner", ovr: 93, height: "6'4\"", weight: 200, hometown: "Wendell, NC",
        stats: [["PASS YDS", 3596], ["PASS TD", 29], ["PASS COMP %", 65], ["PASS INT", 8], ["RUSH ATT", 159], ["RUSH YDS", 701]] },
    ],
  },
];
