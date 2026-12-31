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
    week: 1,
    players: [
      { rank: 1, name: "Kaliq Lockett", pos: "WR", team: "Texas", year: "SR (RS)", number: 7, archetype: "Gadget", ovr: 96, height: "6'2\"", weight: 193, hometown: "Dallas, TX",
        stats: [["CATCHES", 0], ["REC YDS", 0], ["REC TD", 0], ["LONG REC", 0], ["REC YAC", 0], ["DROPS", 0]] },
      { rank: 2, name: "Keisean Henderson", pos: "QB", team: "Ohio State", year: "JR (RS)", number: 5, archetype: "Pocket Passer", ovr: 93, height: "6'5\"", weight: 201, hometown: "Houston, TX",
        stats: [["PASS YDS", 0], ["PASS TD", 0], ["PASS COMP %", 0], ["PASS INT", 0], ["RUSH ATT", 0], ["RUSH YDS", 0]] },
      { rank: 3, name: "Caleb Cunningham", pos: "WR", team: "Ohio State", year: "SR", number: 3, archetype: "Elusive Route Runner", ovr: 95, height: "6'1\"", weight: 220, hometown: "Booneville, MS",
        stats: [["CATCHES", 0], ["REC YDS", 0], ["REC TD", 0], ["LONG REC", 0], ["REC YAC", 0], ["DROPS", 0]] },
      { rank: 4, name: "Jasen Lopez", pos: "WR", team: "Florida State", year: "SR", number: 7, archetype: "Elusive Route Runner", ovr: 93, height: "6'0\"", weight: 194, hometown: "Hollywood, FL",
        stats: [["CATCHES", 0], ["REC YDS", 0], ["REC TD", 0], ["LONG REC", 0], ["REC YAC", 0], ["DROPS", 0]] },
    ],
  },
  {
    week: 2,
    players: [
      { rank: 1, name: "Kaliq Lockett", pos: "WR", team: "Texas", year: "SR (RS)", number: 7, archetype: "Gadget", ovr: 96, height: "6'2\"", weight: 193, hometown: "Dallas, TX",
        stats: [["CATCHES", 3], ["REC YDS", 54], ["REC TD", 1], ["LONG REC", 24], ["REC YAC", 10], ["DROPS", 0]],
        gameLog: [
          { week: 1, opponent: "Ohio State", result: "L 31-20", stats: [["REC", 3], ["YARDS", 54], ["AVG", 18], ["TD", 1], ["RAC", 10], ["RAC AVG", 3.3], ["LONG", 24], ["SNAPS", 36]] },
        ] },
      { rank: 2, name: "Keisean Henderson", pos: "QB", team: "Ohio State", year: "JR (RS)", number: 5, archetype: "Pocket Passer", ovr: 93, height: "6'5\"", weight: 201, hometown: "Houston, TX",
        stats: [["PASS YDS", 252], ["PASS TD", 3], ["PASS COMP %", 69], ["PASS INT", 1], ["RUSH ATT", 5], ["RUSH YDS", 0]],
        gameLog: [
          { week: 1, opponent: "Texas", result: "W 31-20", stats: [["RATING", 195.9], ["YARDS", 252], ["TD", 3], ["INT", 1], ["LONG", 75], ["SACKS", 1], ["COMP", 16], ["ATT", 23], ["COMP%", 69], ["YPA", 11], ["SNAPS", 48]] },
        ] },
      { rank: 3, name: "Caleb Cunningham", pos: "WR", team: "Ohio State", year: "SR", number: 3, archetype: "Elusive Route Runner", ovr: 95, height: "6'1\"", weight: 220, hometown: "Booneville, MS",
        stats: [["CATCHES", 2], ["REC YDS", 91], ["REC TD", 1], ["LONG REC", 75], ["REC YAC", 80], ["DROPS", 0]],
        gameLog: [
          { week: 1, opponent: "Texas", result: "W 31-20", stats: [["REC", 2], ["YARDS", 91], ["AVG", 45.5], ["TD", 1], ["RAC", 80], ["RAC AVG", 40], ["LONG", 75], ["SNAPS", 46]] },
        ] },
      { rank: 4, name: "Jasen Lopez", pos: "WR", team: "Florida State", year: "SR", number: 7, archetype: "Elusive Route Runner", ovr: 93, height: "6'0\"", weight: 194, hometown: "Hollywood, FL",
        stats: [["CATCHES", 5], ["REC YDS", 59], ["REC TD", 1], ["LONG REC", 28], ["REC YAC", 11], ["DROPS", 0]],
        gameLog: [
          { week: 1, opponent: "Duke", result: "W 49-21", stats: [["REC", 5], ["YARDS", 59], ["AVG", 11.8], ["TD", 1], ["RAC", 11], ["RAC AVG", 2.2], ["LONG", 28], ["SNAPS", 68]] },
        ] },
    ],
  },
];
