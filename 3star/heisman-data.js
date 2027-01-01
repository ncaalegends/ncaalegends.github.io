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
    week: 3,
    players: [
      { rank: 1, name: "De'Andre Lawry", pos: "HB", team: "James Madison", year: "SR", number: 42, archetype: "East/West Playmaker", ovr: 84, height: "6'2\"", weight: 220, hometown: "Middletown, DE",
        stats: [["RUSH ATT", 87], ["RUSH YDS", 576], ["YPC", 6], ["RUSH TD", 6], ["CATCHES", 15], ["REC YDS", 151]],
        gameLog: [
          { week: 0, opponent: "Missouri", result: "W 32-27", stats: [["CAR", 20], ["YARDS", 175], ["AVG", 8.8], ["TD", 2], ["FUMB", 0], ["BTK", 2], ["YAC", 38], ["LONG", 23], ["SNAPS", 59]] },
          { week: 1, opponent: "Duke", result: "W 37-34", stats: [["CAR", 20], ["YARDS", 162], ["AVG", 8.1], ["TD", 1], ["FUMB", 0], ["BTK", 3], ["YAC", 38], ["LONG", 17], ["SNAPS", 65]] },
          { week: 2, opponent: "Wisconsin", result: "W 28-24", stats: [["CAR", 22], ["YARDS", 110], ["AVG", 5], ["TD", 1], ["FUMB", 0], ["BTK", 2], ["YAC", 24], ["LONG", 15], ["SNAPS", 58]] },
          { week: 3, opponent: "Old Dominion", result: "W 54-17", stats: [["CAR", 25], ["YARDS", 129], ["AVG", 5.2], ["TD", 2], ["FUMB", 0], ["BTK", 2], ["YAC", 58], ["LONG", 12], ["SNAPS", 49]] },
        ] },
      { rank: 2, name: "George Harris", pos: "HB", team: "California", year: "SO", number: 23, archetype: "East/West Playmaker", ovr: 78, height: "5'10\"", weight: 182, hometown: "Wayne, NJ",
        stats: [["RUSH ATT", 67], ["RUSH YDS", 735], ["YPC", 10], ["RUSH TD", 7], ["CATCHES", 8], ["REC YDS", 11]],
        gameLog: [
          { week: 0, opponent: "San Diego State", result: "W 33-7", stats: [["CAR", 17], ["YARDS", 97], ["AVG", 5.7], ["TD", 1], ["FUMB", 0], ["BTK", 1], ["YAC", 23], ["LONG", 28], ["SNAPS", 35]] },
          { week: 1, opponent: "Washington State", result: "W 38-31", stats: [["CAR", 26], ["YARDS", 378], ["AVG", 14.5], ["TD", 4], ["FUMB", 0], ["BTK", 3], ["YAC", 61], ["LONG", 78], ["SNAPS", 43]] },
          { week: 3, opponent: "UCLA", result: "W 42-7", stats: [["CAR", 24], ["YARDS", 260], ["AVG", 10.8], ["TD", 2], ["FUMB", 0], ["BTK", 2], ["YAC", 43], ["LONG", 71], ["SNAPS", 32]] },
        ] },
      { rank: 3, name: "Jeffrey Overton Jr.", pos: "HB", team: "North Dakota State", year: "SR (RS)", number: 6, archetype: "East/West Playmaker", ovr: 88, height: "5'9\"", weight: 211, hometown: "Salem, VA",
        stats: [["RUSH ATT", 69], ["RUSH YDS", 608], ["YPC", 8], ["RUSH TD", 5], ["CATCHES", 10], ["REC YDS", 142]],
        gameLog: [
          { week: 0, opponent: "Houston", result: "W 37-34", stats: [["CAR", 19], ["YARDS", 112], ["AVG", 5.9], ["TD", 2], ["FUMB", 0], ["BTK", 1], ["YAC", 21], ["LONG", 32], ["SNAPS", 53]] },
          { week: 2, opponent: "Baylor", result: "W 38-34", stats: [["CAR", 22], ["YARDS", 230], ["AVG", 10.5], ["TD", 2], ["FUMB", 0], ["BTK", 1], ["YAC", 41], ["LONG", 75], ["SNAPS", 58]] },
          { week: 3, opponent: "BYU", result: "W 54-14", stats: [["CAR", 28], ["YARDS", 266], ["AVG", 9.5], ["TD", 1], ["FUMB", 0], ["BTK", 1], ["YAC", 42], ["LONG", 65], ["SNAPS", 63]] },
        ] },
      { rank: 4, name: "Torri Swoope", pos: "HB", team: "Georgia Tech", year: "SO (RS)", number: 36, archetype: "Backfield Threat", ovr: 86, height: "5'10\"", weight: 198, hometown: "Bogart, GA",
        stats: [["RUSH ATT", 38], ["RUSH YDS", 379], ["YPC", 9], ["RUSH TD", 3], ["CATCHES", 9], ["REC YDS", 35]],
        gameLog: [
          { week: 0, opponent: "Oklahoma", result: "W 66-14", stats: [["CAR", 9], ["YARDS", 150], ["AVG", 16.7], ["TD", 1], ["FUMB", 0], ["BTK", 0], ["YAC", 15], ["LONG", 88], ["SNAPS", 36]] },
          { week: 1, opponent: "Ohio State", result: "W 27-20", stats: [["CAR", 11], ["YARDS", 126], ["AVG", 11.5], ["TD", 1], ["FUMB", 0], ["BTK", 0], ["YAC", 10], ["LONG", 75], ["SNAPS", 28]] },
          { week: 2, opponent: "Louisville", result: "W 59-8", stats: [["CAR", 11], ["YARDS", 89], ["AVG", 8.1], ["TD", 1], ["FUMB", 0], ["BTK", 1], ["YAC", 24], ["LONG", 22], ["SNAPS", 28]] },
          { week: 3, opponent: "NC State", result: "W 64-0", stats: [["CAR", 7], ["YARDS", 14], ["AVG", 2], ["TD", 0], ["FUMB", 0], ["BTK", 1], ["YAC", 6], ["LONG", 7], ["SNAPS", 34]] },
        ] },
    ],
  },
  {
    week: 4,
    players: [
      { rank: 1, name: "George Harris", pos: "HB", team: "California", year: "SO", number: 23, archetype: "East/West Playmaker", ovr: 78, height: "5'10\"", weight: 182, hometown: "Wayne, NJ",
        stats: [["RUSH ATT", 93], ["RUSH YDS", 875], ["YPC", 9], ["RUSH TD", 8], ["CATCHES", 12], ["REC YDS", 57]],
        gameLog: [
          { week: 0, opponent: "San Diego State", result: "W 33-7", stats: [["CAR", 17], ["YARDS", 97], ["AVG", 5.7], ["TD", 1], ["FUMB", 0], ["BTK", 1], ["YAC", 23], ["LONG", 28], ["SNAPS", 35]] },
          { week: 1, opponent: "Washington State", result: "W 38-31", stats: [["CAR", 26], ["YARDS", 378], ["AVG", 14.5], ["TD", 4], ["FUMB", 0], ["BTK", 3], ["YAC", 61], ["LONG", 78], ["SNAPS", 43]] },
          { week: 3, opponent: "UCLA", result: "W 42-7", stats: [["CAR", 24], ["YARDS", 260], ["AVG", 10.8], ["TD", 2], ["FUMB", 0], ["BTK", 2], ["YAC", 43], ["LONG", 71], ["SNAPS", 32]] },
          { week: 4, opponent: "Virginia Tech", result: "L 28-24", stats: [["CAR", 26], ["YARDS", 140], ["AVG", 5.4], ["TD", 1], ["FUMB", 0], ["BTK", 0], ["YAC", 29], ["LONG", 34], ["SNAPS", 46]] },
        ] },
      { rank: 2, name: "De'Andre Lawry", pos: "HB", team: "James Madison", year: "SR", number: 42, archetype: "East/West Playmaker", ovr: 84, height: "6'2\"", weight: 220, hometown: "Middletown, DE",
        stats: [["RUSH ATT", 87], ["RUSH YDS", 576], ["YPC", 6], ["RUSH TD", 6], ["CATCHES", 15], ["REC YDS", 151]],
        gameLog: [
          { week: 0, opponent: "Missouri", result: "W 32-27", stats: [["CAR", 20], ["YARDS", 175], ["AVG", 8.8], ["TD", 2], ["FUMB", 0], ["BTK", 2], ["YAC", 38], ["LONG", 23], ["SNAPS", 59]] },
          { week: 1, opponent: "Duke", result: "W 37-34", stats: [["CAR", 20], ["YARDS", 162], ["AVG", 8.1], ["TD", 1], ["FUMB", 0], ["BTK", 3], ["YAC", 38], ["LONG", 17], ["SNAPS", 65]] },
          { week: 2, opponent: "Wisconsin", result: "W 28-24", stats: [["CAR", 22], ["YARDS", 110], ["AVG", 5], ["TD", 1], ["FUMB", 0], ["BTK", 2], ["YAC", 24], ["LONG", 15], ["SNAPS", 58]] },
          { week: 3, opponent: "Old Dominion", result: "W 54-17", stats: [["CAR", 25], ["YARDS", 129], ["AVG", 5.2], ["TD", 2], ["FUMB", 0], ["BTK", 2], ["YAC", 58], ["LONG", 12], ["SNAPS", 49]] },
        ] },
      { rank: 3, name: "Jeffrey Overton Jr.", pos: "HB", team: "North Dakota State", year: "SR (RS)", number: 6, archetype: "East/West Playmaker", ovr: 88, height: "5'9\"", weight: 211, hometown: "Salem, VA",
        stats: [["RUSH ATT", 69], ["RUSH YDS", 608], ["YPC", 8], ["RUSH TD", 5], ["CATCHES", 10], ["REC YDS", 142]],
        gameLog: [
          { week: 0, opponent: "Houston", result: "W 37-34", stats: [["CAR", 19], ["YARDS", 112], ["AVG", 5.9], ["TD", 2], ["FUMB", 0], ["BTK", 1], ["YAC", 21], ["LONG", 32], ["SNAPS", 53]] },
          { week: 2, opponent: "Baylor", result: "W 38-34", stats: [["CAR", 22], ["YARDS", 230], ["AVG", 10.5], ["TD", 2], ["FUMB", 0], ["BTK", 1], ["YAC", 41], ["LONG", 75], ["SNAPS", 58]] },
          { week: 3, opponent: "BYU", result: "W 54-14", stats: [["CAR", 28], ["YARDS", 266], ["AVG", 9.5], ["TD", 1], ["FUMB", 0], ["BTK", 1], ["YAC", 42], ["LONG", 65], ["SNAPS", 63]] },
        ] },
      { rank: 4, name: "Terrell Mitchell", pos: "HB", team: "Rutgers", year: "SR (RS)", number: 26, archetype: "East/West Playmaker", ovr: 88, height: "5'8\"", weight: 209, hometown: "Hillsdale, NJ",
        stats: [["RUSH ATT", 61], ["RUSH YDS", 385], ["YPC", 6], ["RUSH TD", 5], ["CATCHES", 13], ["REC YDS", 157]],
        gameLog: [
          { week: 0, opponent: "Pittsburgh", result: "W 38-28", stats: [["CAR", 20], ["YARDS", 97], ["AVG", 4.8], ["TD", 1], ["FUMB", 0], ["BTK", 0], ["YAC", 20], ["LONG", 16], ["SNAPS", 48]] },
          { week: 1, opponent: "Navy", result: "W 29-27", stats: [["CAR", 6], ["YARDS", 20], ["AVG", 3.3], ["TD", 0], ["FUMB", 0], ["BTK", 1], ["YAC", 8], ["LONG", 7], ["SNAPS", 23]] },
          { week: 2, opponent: "Georgia", result: "W 28-20", stats: [["CAR", 20], ["YARDS", 131], ["AVG", 6.6], ["TD", 2], ["FUMB", 0], ["BTK", 1], ["YAC", 24], ["LONG", 30], ["SNAPS", 52]] },
          { week: 3, opponent: "Central Michigan", result: "W 42-10", stats: [["CAR", 15], ["YARDS", 137], ["AVG", 9.1], ["TD", 2], ["FUMB", 0], ["BTK", 2], ["YAC", 17], ["LONG", 24], ["SNAPS", 35]] },
        ] },
    ],
  },
];
