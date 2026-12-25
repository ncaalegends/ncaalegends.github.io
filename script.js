/* ============================================================
   NCAA LEGENDS — SITE LOGIC
   ------------------------------------------------------------
   You shouldn't need to edit this file. Everything you update
   week to week lives in:
     league-data.js    roster, season state, power rankings
     schedule-data.js  team schedules and scores

   No dates anywhere. Week number is the only clock, because
   in-game seasons drift years from real life. SEASON.currentWeek
   in league-data.js is the single source of truth for "now".
   ============================================================ */

/* ------------------------------------------------------------
   SAFETY
   Everything from the data files is escaped before it reaches
   the DOM, so an ampersand in a stadium name or a stray angle
   bracket in a gamertag can't break the page.
   ------------------------------------------------------------ */
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

// Only real web links become hrefs — blocks javascript: URLs.
function safeUrl(url) {
  const u = String(url ?? "").trim();
  return /^https?:\/\//i.test(u) ? u : "";
}

// Team colors go into a style attribute, so only accept a literal
// hex value — anything else can't break out into arbitrary CSS.
function safeHex(v) {
  const s = String(v ?? "").trim();
  return /^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(s) ? s : "";
}

/* ------------------------------------------------------------
   DATA HANDLES
   Guarded so a missing/typo'd data file degrades to an empty
   site instead of a blank white page.
   ------------------------------------------------------------ */
const SCHEDULES_RAW = typeof TEAM_SCHEDULES !== "undefined" ? TEAM_SCHEDULES : [];
const ALIASES = typeof SCHEDULE_TEAM_ALIASES !== "undefined" ? SCHEDULE_TEAM_ALIASES : {};
const ROSTER_RAW = typeof COACHES !== "undefined" ? COACHES : [];
const INFO = typeof LEAGUE_INFO !== "undefined" ? LEAGUE_INFO : { name: "League", tag: "" };

/* ------------------------------------------------------------
   COACHES WHO HAVE LEFT
   Two flags, two different amounts of history to preserve.

   `active: false` — on the books but not playing, with no played
   games worth keeping. They and their now-stale schedule block drop
   out here, at the data handles: the coach leaves the roster, their
   team stops counting as a league (coach-vs-coach) team and reverts
   to CPU, and they leave the By Team dropdown.

   `departedAfterWeek: N` — left PART WAY THROUGH a season they had
   already played in. Same disappearance from the roster grid and the
   dropdown, but weeks 0..N are history: those games happened, and
   they still belong to whoever played them. So this file keeps a
   third handle, ROSTER_HISTORY, which includes departed coaches, and
   the name/colour lookups read it — otherwise an opponent's Week 4
   row would lose the coach chip on a game that was really played.
   Whether a departed coach still counts as a league team is a
   per-week question, so isLeagueTeam takes a week; see week-core.js
   makeResolver, which owns the authoritative version of this rule.

   Every byte of their data stays in the file. Delete the flag to
   bring a coach back untouched.
   ------------------------------------------------------------ */
const isActiveCoach = (c) => c.active !== false;
const hasDeparted = (c) => c.departedAfterWeek != null;
const _inactiveNorm = (s) => String(s ?? "").trim().toLowerCase();
const _inactiveKey = (name) => {
  const aliased = ALIASES[name];
  return aliased ? _inactiveNorm(aliased) : _inactiveNorm(name);
};
const _teamKeys = (c) =>
  String(c.team).split("/").map((part) => _inactiveNorm(part));

// Gone entirely — no games to preserve, no schedule block to keep.
const INACTIVE_TEAM_KEYS = new Set(
  ROSTER_RAW.filter((c) => !isActiveCoach(c)).flatMap(_teamKeys)
);

/* Team key -> the windows in which that team is a league team, one
   per coach who has held it. `[from, until]` closed on both ends:
   `active: false` is [-Inf, -1] (no week qualifies), a mid-season
   departure ends at its `departedAfterWeek`, a mid-season arrival
   starts at its `joinedAtWeek`, and an ordinary coach is
   [-Inf, Inf] and needs no flag.

   A LIST, NOT A MERGED RANGE, because a team can change hands inside
   one season and the weeks in between belong to nobody: Woogity left
   Alabama after week 4 and Trick whitey took it over in week 11, so
   weeks 5-10 were CPU and Miles's Week 6 win over Alabama must stay a
   CPU win. A week counts if it falls inside ANY window. Windows that
   abut still leave no dead week.

   week-core.js makeResolver owns the authoritative version of this
   rule; this mirrors it. */
const TEAM_WINDOWS = new Map();
ROSTER_RAW.forEach((c) => {
  const until = !isActiveCoach(c) ? -1 : hasDeparted(c) ? Number(c.departedAfterWeek) : Infinity;
  const from = c.joinedAtWeek != null ? Number(c.joinedAtWeek) : -Infinity;
  _teamKeys(c).forEach((k) => {
    if (!k) return;
    if (!TEAM_WINDOWS.has(k)) TEAM_WINDOWS.set(k, []);
    TEAM_WINDOWS.get(k).push({ from, until, coach: c });
  });
});

/* Which coach held this team in this week, if any. `week` omitted
   means "today", which is what the roster grid and the dropdown ask.
   Undefined for a CPU school, for a week in a gap between holders,
   and for a departed team's later weeks. */
function _holderAt(teamKey, week) {
  const wins = TEAM_WINDOWS.get(teamKey);
  if (!wins) return undefined;
  const w = week === undefined ? Infinity : week;
  return wins.find((x) => w >= x.from && w <= x.until);
}

/* ROSTER         the league as it stands now — cards, dropdown, live row
   ROSTER_HISTORY everyone whose games still count — name/colour lookups
   SCHEDULES      blocks worth rendering; a departed coach's own block
                  goes, because their remaining weeks won't be played */
const ROSTER = ROSTER_RAW.filter((c) => isActiveCoach(c) && !hasDeparted(c));
const ROSTER_HISTORY = ROSTER_RAW.filter(isActiveCoach);
/* A schedule block is worth rendering when someone holds the team
   TODAY. That drops an `active: false` coach's block and a departed
   coach's block, whose remaining weeks won't be played — and keeps a
   block whose team has since been handed to somebody new, which is
   the case a plain "has this team ever been departed" test got
   wrong. A school no coach has ever held has no windows at all and
   was never in SCHEDULES_RAW's way to begin with. */
const SCHEDULES = SCHEDULES_RAW.filter((t) => {
  const key = _inactiveKey(t.team);
  return !TEAM_WINDOWS.has(key) || !!_holderAt(key);
});

/* ------------------------------------------------------------
   TEAM NAME RESOLUTION
   ------------------------------------------------------------
   Three different names can refer to the same program:
     in-game schedule name   "California"
     roster name             "Cal"
     undecided roster entry  "Wake Forest / Oklahoma State"

   normalize() collapses case and spacing. rosterKeyFor() maps a
   schedule name through the alias table. Both feed TEAM_WINDOWS
   above, which is keyed the same way and splits slash entries on both
   sides, so an undecided coach still gets league games tagged.
   ------------------------------------------------------------ */
const normalize = (s) => String(s ?? "").trim().toLowerCase();

// Schedule name -> roster name, via the alias table when needed.
function rosterKeyFor(scheduleName) {
  const direct = normalize(scheduleName);
  const aliased = ALIASES[scheduleName];
  return aliased ? normalize(aliased) : direct;
}

/* Is this opponent another coach in the league?
   Checked against the ROSTER (22 teams), not against who has
   turned in a schedule (15) — otherwise a game against a coach
   who hasn't sent a screenshot yet looks like a CPU game.

   `week` is optional and means "as of that week". A coach who left
   after week 4 was a league opponent in weeks 0-4 and is CPU from
   week 5; a coach who took a team over in week 11 is CPU in weeks
   0-10 and a league opponent from 11. Either way a caller rendering
   a specific row should pass its week. Omitting it asks about the
   league today, which is what the roster grid and the dropdown want.

   There is no ROSTER_KEYS short-circuit any more, deliberately. A
   coach who joined mid-season is a perfectly ordinary member of
   ROSTER, so an early `return true` on roster membership would hand
   them every one of their team's earlier CPU games as head-to-head —
   and a team held by a departed coach AND a current one would answer
   "yes" for the dead weeks in between. The window is the whole
   answer. */
function isLeagueTeam(scheduleName, week) {
  return !!_holderAt(rosterKeyFor(scheduleName), week);
}

// Teams that have actually submitted a schedule. Used only for
// deduping — a matchup can only appear twice if both sides are in.
const KNOWN_SCHEDULE_TEAMS = new Set(SCHEDULES.map((t) => t.team));

/* ROSTER_HISTORY, not ROSTER: a departed coach's played games still
   carry their name and colour.

   `week` matters for exactly one reason — a team that changed hands
   mid-season has two roster entries, and the week decides which
   coach's name goes on the row. Omitting it asks who holds the team
   today, which is what a roster card, a poll row and a By Team header
   want. When the week falls in a gap between holders the first entry
   is the fallback, so a played row never loses its chip; the row is
   tagged CPU by isLeagueTeam either way, which is the part that
   decides whether the name is shown at all. */
function rosterEntryFor(scheduleName, week) {
  const key = rosterKeyFor(scheduleName);
  const matches = ROSTER_HISTORY.filter((c) =>
    String(c.team).split("/").some((part) => normalize(part) === key)
  );
  if (matches.length < 2) return matches[0];
  const held = _holderAt(key, week);
  if (held && matches.includes(held.coach)) return held.coach;
  return matches[0];
}

function coachFor(scheduleName, week) {
  return rosterEntryFor(scheduleName, week)?.name || "";
}

// Falls back to gold for anyone without a color set.
function colorFor(scheduleName, week) {
  return safeHex(rosterEntryFor(scheduleName, week)?.color);
}

/* ------------------------------------------------------------
   TEAM FILL — the colour to paint a solid block of a school in
   ------------------------------------------------------------
   Distinct from colorFor() above, and deliberately so. A roster
   `color` is an ACCENT — a 3px bar against a dark panel — and
   several are brightened away from the school's real shade to stay
   visible at that size. Painting a whole box in one gives a box that
   glows. team-colors.js holds the true primary, chosen to be a
   background. Both exist because they're different jobs.

   Order: the shared table, then the table again under the league's
   own alias for the school ("California" -> "Cal"), then the roster
   accent as a last resort — which is what the 1-star dynasty's
   invented schools use, since they have no real primary.
   ------------------------------------------------------------ */
const TEAM_FILL_INDEX = new Map();
Object.entries(typeof TEAM_COLORS !== "undefined" ? TEAM_COLORS : {}).forEach(([name, hex]) => {
  const h = safeHex(hex);
  if (h) TEAM_FILL_INDEX.set(normalize(name), h);
});
Object.entries(typeof TEAM_COLOR_ALIASES !== "undefined" ? TEAM_COLOR_ALIASES : {}).forEach(
  ([from, to]) => {
    const h = TEAM_FILL_INDEX.get(normalize(to));
    if (h) TEAM_FILL_INDEX.set(normalize(from), h);
  }
);

function fillFor(scheduleName) {
  return (
    TEAM_FILL_INDEX.get(normalize(scheduleName)) ||
    TEAM_FILL_INDEX.get(rosterKeyFor(scheduleName)) ||
    safeHex(rosterEntryFor(scheduleName)?.color) ||
    ""
  );
}

/* Which of the site's two text tones to put on a given fill.

   COMPUTED, NOT STORED. A stored text colour is a second fact that
   can disagree with the first; this one can't be wrong, because it
   asks the only question that matters — which tone is actually more
   readable on this background — and answers it with the WCAG
   contrast ratio rather than a brightness threshold. A threshold has
   to be tuned, and gets Carolina blue wrong in one direction and
   Colorado gold wrong in the other. */
const RELATIVE_LUMINANCE = (hex) => {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const ch = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
};
const CONTRAST = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

const INK_LIGHT = "#f2f4f8"; // --chalk
const INK_DARK = "#0b1526"; // --navy-deep
const L_LIGHT = RELATIVE_LUMINANCE(INK_LIGHT);
const L_DARK = RELATIVE_LUMINANCE(INK_DARK);

function inkOn(hex) {
  const L = RELATIVE_LUMINANCE(hex);
  return CONTRAST(L, L_DARK) > CONTRAST(L, L_LIGHT) ? INK_DARK : INK_LIGHT;
}

/* ------------------------------------------------------------
   THE WEEKLY POLL (AP through week 9, CFP from week 10)
   ------------------------------------------------------------
   The transcribed in-game poll, one frozen entry per week. Two
   things read it: the Top 25 tab, and the "#N" badges on schedules.
   A game in week N always shows a team's rank from THAT week's poll,
   so a schedule reflects what a team was ranked when the game was
   actually played — never a later poll. Team names resolve through
   the same alias table as everything else, so "Cal"/"California" and
   friends line up.

   TWO SOURCES, ONE TIMELINE. The game runs the AP Top 25 through
   week 9 (top25-data.js) and then switches to the CFP Top 25 from
   week 10 (cfp-data.js). They are the same 25-row shape and they
   never cover the same week, so the site stitches them into a single
   week-keyed poll rather than carrying two parallel systems.

   That is the whole reason the switchover is nearly free: badges,
   movement arrows, strength-of-schedule and the Top 25 tab all keep
   asking "what was the poll in week N" and get the right answer on
   either side of the boundary. The ONLY thing that knows the
   difference is what we call it — see pollKindForWeek() — and the
   bracket, which has no AP-era equivalent.

   CFP wins any week the two somehow both claim. A week 10 AP block
   would mean a stale transcription; the CFP poll is what the game is
   actually showing by then.
   ------------------------------------------------------------ */
/* The week the season stops being ranked by the AP poll and starts
   being ranked by the CFP committee. One constant, referenced
   everywhere — if the game ever moves the boundary, move it here. */
const CFP_ERA_WEEK = 10;

/* The last week with a schedule behind it — the conference
   championships. After it come the game's four Bowl Weeks, one per
   playoff round, whose games live in postseason-data.js instead.
   Mirrors REGULAR_FINAL_WEEK in week-core.js; read from there when
   it loaded, so the two can't drift, with the literal as the
   fallback for a page where week-core failed to load. */
const REGULAR_FINAL_WEEK =
  (typeof WeekCore !== "undefined" && WeekCore.REGULAR_FINAL_WEEK) || 15;

/* The last week that can hold a game — Bowl Week 4, the national
   championship. Same mirror-with-a-fallback rule as the line above. */
const FINAL_WEEK = (typeof WeekCore !== "undefined" && WeekCore.FINAL_WEEK) || 19;

/* Which week a postseason round is played in. Mirrors roundWeek() in
   week-core.js, with the same literal fallback the two constants
   above use — the bracket is the headline of the Top 25 tab, and it
   shouldn't go blank because a script tag loaded out of order. */
const ROUND_WEEK_FALLBACK = {
  ccg: 15,
  "bowl-w1": 16,
  "cfp-r1": 16,
  "bowl-w2": 17,
  "cfp-qf": 17,
  "cfp-sf": 18,
  "cfp-nc": 19,
};
const roundWeekOf = (roundId) =>
  typeof WeekCore !== "undefined" && WeekCore.roundWeek
    ? WeekCore.roundWeek(roundId)
    : ROUND_WEEK_FALLBACK[roundId] || 16;

const TOP25_DATA = typeof TOP25 !== "undefined" ? TOP25 : [];
const CFP_POLL_DATA =
  typeof CFP_POLL !== "undefined" && Array.isArray(CFP_POLL) ? CFP_POLL : [];
const CFP_BRACKET_DATA =
  typeof CFP_BRACKET !== "undefined" && Array.isArray(CFP_BRACKET) ? CFP_BRACKET : [];

/* Every poll block on one timeline, AP first so CFP overwrites a
   collision. Each carries `kind` so the renderer can title it. */
const POLL_BLOCKS = new Map(); // week -> { week, teams, kind }
TOP25_DATA.forEach((p) => {
  if (p && p.week != null) POLL_BLOCKS.set(Number(p.week), { ...p, kind: "ap" });
});
CFP_POLL_DATA.forEach((p) => {
  if (p && p.week != null) POLL_BLOCKS.set(Number(p.week), { ...p, kind: "cfp" });
});

// week number -> Map(rosterKey -> { rank, record })
const POLL_BY_WEEK = new Map();
POLL_BLOCKS.forEach((p, week) => {
  const m = new Map();
  (p.teams || []).forEach((t) => {
    const k = rosterKeyFor(t.team);
    if (k) m.set(k, { rank: Number(t.rank), record: String(t.record ?? "") });
  });
  POLL_BY_WEEK.set(week, m);
});

/* "ap" | "cfp" — what the poll for a given week actually is. Reads
   the transcribed block rather than comparing the week to
   CFP_ERA_WEEK, so a league that hasn't uploaded its week-10 CFP
   poll yet still correctly describes week 9 as the AP poll instead
   of mislabelling whatever is on screen. */
const pollKindForWeek = (week) => POLL_BLOCKS.get(Number(week))?.kind || "ap";
const pollLabelForWeek = (week) =>
  pollKindForWeek(week) === "cfp" ? "CFP Top 25" : "Top 25";

/* Retitle the Top 25 tab wherever it appears. Split out of
   renderTop25 because the tab strip exists on pages that have no
   Top 25 panel to render — /3star/pickem/ — and a strip that says
   "TOP 25" on one page and "CFP TOP 25" on the next reads as a bug.

   Matches on either the panel button (data-tab) or a link to the
   tab (href ending #top25), so it works on both shapes without the
   caller knowing which it's looking at. */
function renderPollTabLabel() {
  const tabs = document.querySelectorAll(
    '.tab-btn[data-tab="top25"], .tab-btn[href$="#top25"]'
  );
  if (!tabs.length) return;

  /* No polls at all: the league page drops the tab entirely in
     pruneEmptyTabs(), so a shell page must drop its link too or it
     would offer a route to a tab that no longer exists. */
  if (!POLL_BLOCKS.size) {
    tabs.forEach((el) => el.remove());
    return;
  }

  const week = currentPollWeek();
  if (week == null) return;
  const name = pollLabelForWeek(week);
  tabs.forEach((el) => { el.textContent = name; });
}

const pollWeeksAvailable = () => [...POLL_BY_WEEK.keys()].sort((a, b) => a - b);
const latestPollWeek = () => {
  const ws = pollWeeksAvailable();
  return ws.length ? ws[ws.length - 1] : null;
};

/* The poll the site should actually SHOW. Not necessarily the newest
   one in the file — the newest poll whose week the season has actually
   reached (currentWeek). A poll can be committed for a week we haven't
   advanced to yet: the advance gate (tools/lib/league.js) requires
   week N's poll to be in the repo BEFORE an advance to week N is
   allowed, so the poll always lands first. Capping the display at
   currentWeek is what keeps that early-committed poll invisible until
   the advance flips the week — the poll and the new week reveal
   together, never before. Falls back to the latest poll at or before
   the current week, and to null (nothing published) if none qualifies. */
/* ------------------------------------------------------------
   THE TWO SENTINELS
   ------------------------------------------------------------
   `currentWeek` is a number 0-19, or one of two strings marking the
   gaps on either side of a season:

     "PRESEASON"  the roster is set, week 0 hasn't kicked off
     "OFFSEASON"  the title game is played; NIL, the portal, signing
                  day and the rest run in Discord until the rollover

   THEY DO NOT COERCE THE SAME WAY, AND THIS IS THE WHOLE POINT.

   Every one of these call sites used to write `Number(x) || 0`, which
   sends BOTH strings to 0 — correct for preseason, where nothing has
   happened, and badly wrong for the offseason, where everything has.
   A 0 there tells the poll cap, the schedule view and the rankings
   that the season hasn't started, one advance after the national
   championship: polls vanish, every result stops counting as recent,
   and the site reads as though it were August again.

   So the offseason maps to FINAL_WEEK — the season, complete. One
   helper, used everywhere, instead of the coercion repeated in seven
   places where six of them are right by luck.
   ------------------------------------------------------------ */
const seasonIndex = (value) => {
  if (value === "PRESEASON") return 0;
  if (value === "OFFSEASON") return FINAL_WEEK;
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

const currentSeasonWeek = () => seasonIndex(SEASON.currentWeek);
const currentPollWeek = () => {
  const cap = currentSeasonWeek();
  const reached = pollWeeksAvailable().filter((w) => w <= cap);
  return reached.length ? reached[reached.length - 1] : null;
};

/* A team's rank in a given week's poll, or null when it's unranked
   (or no poll exists for that week yet). */
function rankForWeek(teamName, week) {
  if (week == null || !Number.isFinite(Number(week))) return null;
  const m = POLL_BY_WEEK.get(Number(week));
  if (!m) return null;
  const e = m.get(rosterKeyFor(teamName));
  return e ? e.rank : null;
}

/* "#7" badge for a team ranked that week, empty string otherwise —
   unranked teams just show their name with no prefix. */
function rankBadgeHtml(teamName, week) {
  const r = rankForWeek(teamName, week);
  return r ? `<span class="rank-badge">#${r}</span>` : "";
}

/* The newest poll at or before `week`, never past the poll the site
   is currently showing. Null when no poll qualifies — the weeks
   before a league's first poll of the season.

   NOT EVERY WEEK HAS A POLL, AND THAT IS NORMAL.
   The in-game poll stops after the week-15 seeding rankings: the four
   Bowl Weeks that follow are played off a bracket, not a poll, and a
   league can also sit on a week whose poll hasn't been transcribed
   yet. A strict week-for-week lookup renders those games with no rank
   at all, which reads as "neither of these teams was ranked" when the
   truth is "no new poll came out." Falling back to the most recent
   poll that existed at the time keeps the badge honest — it is still
   the rank the team held when the game was played — and keeps the
   conference championships and the whole playoff from going blank.

   The cap at currentPollWeek() is the same no-leaking rule
   badgeWeekFor relies on: a poll committed ahead of the advance (the
   advance gate requires it) must stay invisible until the season
   reaches its week. */
function pollWeekAtOrBefore(week) {
  const cap = currentPollWeek();
  if (cap == null) return null;
  const target = Math.min(Number(week), cap);
  const reached = pollWeeksAvailable().filter((w) => w <= target);
  return reached.length ? reached[reached.length - 1] : null;
}

/* Which poll a schedule row should read for its opponent badge. A
   game that's been played is frozen: it shows the rank the opponent
   held in the week it was actually played — or, when that week has no
   poll of its own, the most recent one that had been released by
   then. An unplayed (future) game can't know that yet, so it tracks
   the opponent's CURRENT rank — the current week's poll — and keeps
   updating until the game happens. "Current" is the shown poll
   (currentPollWeek), so a poll uploaded for a week the site hasn't
   advanced to yet never leaks into a badge early. */
function badgeWeekFor(played, gameWeek) {
  return played ? pollWeekAtOrBefore(gameWeek) : currentPollWeek();
}

/* ------------------------------------------------------------
   TEAM MARKS (logo, with monogram fallback)
   ------------------------------------------------------------
   Logos are hotlinked from ESPN's CDN by numeric team id. Two
   things can go wrong and they fail very differently:

     - a MISSING id, or a dead URL, just 404s. The <img> removes
       itself on error and the monogram underneath shows through,
       so the layout never breaks.
     - a WRONG id silently renders another school's logo. Nothing
       errors, so no code can catch it. Open logo-check.html to
       eyeball all 22 at once — that's the only real check.

   Logos sit on a light plate because a good number of college
   marks are black or navy and would vanish on this background.
   ------------------------------------------------------------ */
const ESPN_LOGO = "https://a.espncdn.com/i/teamlogos/ncaa/500/";

// "Ohio State" -> OS, "UCLA" -> UCL, "Cal" -> CAL
function monogramFor(name) {
  const words = String(name).trim().split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words.slice(0, 3).map((w) => w[0]).join("").toUpperCase();
}

/* Two ways a team can have a logo, checked in this order:

     1. a local `logo` path on the roster entry — used by the 1-star
        league, whose teams are Team Builder originals with no
        real-world counterpart to hotlink
     2. an `espnId` — hotlinked from ESPN's CDN

   Local wins when both are set. Either way a failed load removes
   the <img> and the monogram underneath shows through, so a bad
   path degrades exactly like a bad id. */
function logoSrcFor(entry) {
  const local = String(entry?.logo ?? "").trim();
  if (local) return local;

  const id = String(entry?.espnId ?? "").trim();
  const useEspn = INFO.useEspnLogos !== false;
  return useEspn && /^\d+$/.test(id) ? `${ESPN_LOGO}${id}.png` : "";
}

/* ESPN ids for every team that appears as an opponent in any league.
   A team coached in one league is a CPU opponent in another (e.g.
   North Carolina is a coach's team in 3-star but a CPU opponent in
   main), so this map has to include coach teams too — teamLogoSrc
   checks the roster first, so a coach in their own league still uses
   their roster id and this is only the fallback. Keys match the
   schedule spelling exactly (both "Mississippi St" and "Mississippi
   State" appear, so both are listed). Built from the full ESPN team
   table; eyeball them all in logo-check.html. FCS placeholders
   ("FCS West", etc.) are intentionally absent and fall back to a
   monogram. */
const OPPONENT_ESPN_IDS = {
  "Akron": "2006",
  "Alabama": "333",
  "Appalachian State": "2026",
  "Arizona": "12",
  "Arizona State": "9",
  "Arkansas": "8",
  "Arkansas State": "2032",
  "Army": "349",
  "Auburn": "2",
  "Ball State": "2050",
  "Baylor": "239",
  "Boise State": "68",
  "Boston College": "103",
  "Bowling Green": "189",
  "Buffalo": "2084",
  "BYU": "252",
  "C. Michigan": "2117",
  "California": "25",
  "Central Michigan": "2117",
  "Charlotte": "2429",
  "Cincinnati": "2132",
  "Clemson": "228",
  "Coastal Carolina": "324",
  "Colorado": "38",
  "Colorado State": "36",
  "Delaware": "48",
  "Duke": "150",
  "East Carolina": "151",
  "Eastern Michigan": "2199",
  "FLA Atlantic": "2226",
  "Florida": "57",
  "Florida Atlantic": "2226",
  "Florida State": "52",
  "Fresno State": "278",
  "Ga Southern": "290",
  "Georgia": "61",
  "Georgia State": "2247",
  "Georgia Tech": "59",
  "Hawai'i": "62",
  "Houston": "248",
  "Illinois": "356",
  "Indiana": "84",
  "Iowa": "2294",
  "Iowa State": "66",
  "Jacksonville State": "55",
  "James Madison": "256",
  "Kansas": "2305",
  "Kansas State": "2306",
  "Kennesaw State": "338",
  "Kent State": "2309",
  "Kentucky": "96",
  "Liberty": "2335",
  "Louisiana": "309",
  "Louisiana Tech": "2348",
  "Louisville": "97",
  "LSU": "99",
  "Marshall": "276",
  "Maryland": "120",
  "Miami": "2390",
  "Miami University": "193",
  "Michigan": "130",
  "Michigan State": "127",
  "Middle Tennessee": "2393",
  "Minnesota": "135",
  "Mississippi St": "344",
  "Mississippi State": "344",
  "Missouri": "142",
  "Missouri State": "2623",
  "Navy": "2426",
  "NC State": "152",
  "Nebraska": "158",
  "Nevada": "2440",
  "New Mexico": "167",
  "New Mexico St.": "166",
  "New Mexico State": "166",
  "North Carolina": "153",
  "North Dakota State": "2449",
  "North Texas": "249",
  "Northern Illinois": "2459",
  "Northwestern": "77",
  "Notre Dame": "87",
  "Ohio": "195",
  "Ohio State": "194",
  "Oklahoma": "201",
  "Oklahoma State": "197",
  "Old Dominion": "295",
  "Ole Miss": "145",
  "Oregon": "2483",
  "Oregon State": "204",
  "Penn State": "213",
  "Pittsburgh": "221",
  "Purdue": "2509",
  "Rice": "242",
  "Rutgers": "164",
  "Sacramento State": "16",
  "Sam Houston": "2534",
  "San Diego St.": "21",
  "San Diego State": "21",
  "San Jose State": "23",
  "SMU": "2567",
  "South Carolina": "2579",
  "Southern Mississippi": "2572",
  "Stanford": "24",
  "Syracuse": "183",
  "TCU": "2628",
  "Tennessee": "2633",
  "Texas": "251",
  "Texas A&M": "245",
  "Texas State": "326",
  "Texas Tech": "2641",
  "Toledo": "2649",
  "Troy": "2653",
  "Tulane": "2655",
  "Tulsa": "202",
  "UAB": "5",
  "UCF": "2116",
  "UCLA": "26",
  "UConn": "41",
  "UL Monroe": "2433",
  "UMass": "113",
  "UNLV": "2439",
  "USC": "30",
  "USF": "58",
  "Utah": "254",
  "Utah State": "328",
  "UTEP": "2638",
  "UTSA": "2636",
  "Vanderbilt": "238",
  "Virginia": "258",
  "Virginia Tech": "259",
  "W. Kentucky": "98",
  "W. Michigan": "2711",
  "Wake Forest": "154",
  "Washington": "264",
  "Washington St.": "265",
  "Washington State": "265",
  "West Virginia": "277",
  "Western Michigan": "2711",
  "Wisconsin": "275",
};

/* Normalized index so a minor spelling drift still resolves. */
const OPPONENT_ID_INDEX = Object.fromEntries(
  Object.entries(OPPONENT_ESPN_IDS).map(([name, id]) => [normalize(name), id])
);

/* Logo src for any team by its schedule name — roster logo/espnId
   first (coach teams), then the CPU opponent map. Empty string when
   nothing matches, so the monogram shows through. */
function teamLogoSrc(scheduleName) {
  const entry = rosterEntryFor(scheduleName);
  const local = String(entry?.logo ?? "").trim();
  if (local) return local;
  if (INFO.useEspnLogos === false) return "";

  const rosterId = String(entry?.espnId ?? "").trim();
  const id = /^\d+$/.test(rosterId)
    ? rosterId
    : OPPONENT_ESPN_IDS[scheduleName] ||
      OPPONENT_ID_INDEX[normalize(scheduleName)] ||
      "";
  return /^\d+$/.test(id) ? `${ESPN_LOGO}${id}.png` : "";
}

function teamMarkHtml(scheduleName, size = "md") {
  const entry = rosterEntryFor(scheduleName);
  const color = safeHex(entry?.color);
  const src = logoSrcFor(entry);

  return `
    <span class="team-mark tm-${esc(size)}"${color ? ` style="--team:${color}"` : ""}>
      <span class="tm-fallback">${esc(monogramFor(entry?.team || scheduleName))}</span>
      ${
        src
          ? `<img class="tm-img" src="${esc(src)}" alt="" loading="lazy"
                  onerror="this.remove()">`
          : ""
      }
    </span>`;
}

/* ------------------------------------------------------------
   DATA SANITY CHECK
   Surfaces the most common editing mistake — a team name that
   doesn't line up between the two data files.
   ------------------------------------------------------------ */
function validateData() {
  const problems = [];

  SCHEDULES.forEach((t) => {
    if (!isLeagueTeam(t.team)) {
      problems.push(
        `schedule-data.js has "${t.team}" but no coach in league-data.js claims it ` +
        `(add an alias to SCHEDULE_TEAM_ALIASES if the in-game name differs)`
      );
    }
  });

  if (problems.length) console.warn("[data check]\n" + problems.join("\n"));
  return problems;
}

/* ------------------------------------------------------------
   WEEK HELPERS
   ------------------------------------------------------------ */
const isPreseason = () => SEASON.currentWeek === "PRESEASON";
const isOffseason = () => SEASON.currentWeek === "OFFSEASON";
/* Neither sentinel is a week that can hold a game, so anything asking
   "is there a matchup to show right now" asks this rather than testing
   the two strings separately and forgetting one. */
const isBetweenSeasons = () => isPreseason() || isOffseason();

/* Two ways to name a week, used in different places.

   weekNum()   always "Week 14" — for the narrow left-hand column of
               the By Team view, where the descriptive name both
               blew out the column width and duplicated the note
               sitting right beside it.
   weekLabel() the descriptive name, for dropdowns, tags and the
               ticker where there's room and the context helps. */
function weekNum(week) {
  return `Week ${week}`;
}

/* Weeks 16-19 are the game's Bowl Weeks 1-4, one per playoff round.
   Named for the round rather than the number here, because by then
   "Bowl Week 3" means nothing to a reader and "CFP Semifinals" means
   everything. The picker and Discord keep the numbered form — see
   weekLabel() in week-core.js. */
const CFP_ROUND_WEEK_NAME = {
  16: "CFP First Round",
  17: "CFP Quarterfinals",
  18: "CFP Semifinals",
  19: "National Championship",
};

function weekLabel(week) {
  if (week === 14) return "Army-Navy Week";
  if (week === 15) return "CCG Week";
  return CFP_ROUND_WEEK_NAME[week] || `Week ${week}`;
}

function gameRowKey(week, teamA, teamB) {
  return `${week}|${[teamA, teamB].sort().join("~")}`;
}

/* Resolve a week entry's teamScore/opponentScore (that team's own
   perspective) into absolute homeScore/awayScore based on whether
   that team was "vs" (home) or "at" (away) that week. */
function entryScores(entry) {
  const played = entry.teamScore != null && entry.opponentScore != null;
  if (!played) return { played: false };
  return entry.location === "vs"
    ? { played: true, homeScore: entry.teamScore, awayScore: entry.opponentScore }
    : { played: true, homeScore: entry.opponentScore, awayScore: entry.teamScore };
}

/* Shared by Schedule > Weekly and the Home tab preview.
   Returns deduped { rows, offRows } for a given week number. */
function buildWeekGames(week) {
  const rows = [];
  const offRows = [];
  const seen = new Set();

  SCHEDULES.forEach((team) => {
    const entry = team.weeks.find((w) => w.week === week);
    if (!entry) return;

    if (!entry.opponent) {
      offRows.push({ team: team.team, note: entry.note });
      return;
    }

    // Tagging and deduping are separate questions:
    // "is the opponent a league coach" vs "did they submit a schedule".
    const isLeague = isLeagueTeam(entry.opponent, week);
    const bothTracked = KNOWN_SCHEDULE_TEAMS.has(entry.opponent);

    if (bothTracked) {
      const key = gameRowKey(week, team.team, entry.opponent);
      if (seen.has(key)) return;
      seen.add(key);
    }

    const home = entry.location === "vs" ? team.team : entry.opponent;
    const away = entry.location === "vs" ? entry.opponent : team.team;

    rows.push({
      home,
      away,
      stadium: entry.stadium,
      league: isLeague,
      /* Postseason fields, absent on a regular-season row. `neutral`
         suppresses the home/away claim; `title` names the game where
         the week number would otherwise go. */
      neutral: entry.neutral === true,
      title: entry.title || "",
      round: entry.round || null,
      ...entryScores(entry),
    });
  });

  // League games first, then alphabetical — the matchups people care
  // about shouldn't be buried among CPU games.
  rows.sort((a, b) => (b.league - a.league) || a.home.localeCompare(b.home));
  return { rows, offRows };
}

/* ------------------------------------------------------------
   HOME TAB
   ------------------------------------------------------------ */
function renderLaunchStatus() {
  const el = document.getElementById("launch-status");
  if (el) el.textContent = SEASON.statusLine || "";
}

/* Advance deadline. Hidden entirely when nextAdvance is blank or
   missing, so an empty value degrades quietly instead of showing
   a dangling label. */
function renderNextAdvance() {
  const el = document.getElementById("next-advance");
  if (!el) return;

  const when = String(SEASON.nextAdvance ?? "").trim();
  if (!when) {
    el.hidden = true;
    return;
  }

  el.hidden = false;
  el.innerHTML =
    `<span class="advance-label">NEXT ADVANCE</span>` +
    `<span class="advance-when">${esc(when)}</span>`;
}

function renderJumbotron() {
  const frame = document.getElementById("jumbo-frame");
  const sub = document.getElementById("week-summary");
  if (!frame || !sub) return;

  if (isPreseason()) {
    frame.innerHTML = `
      <span class="jumbo-label">CURRENT STATUS</span>
      <span class="jumbo-preseason">PRESEASON</span>`;
    sub.textContent = "Kickoff starts once Week 0 goes live";
    return;
  }

  /* The offseason is the mirror of the preseason and gets the same
     treatment: no week to summarise, so say what phase it is instead
     of computing a jumbotron over an empty week.

     `statusLine` carries the detail. It's hand-edited free text, so
     the nine in-game offseason steps — NIL, players leaving, four
     weeks of portal, signing day, training, transfers — can each be
     named there without any of them existing as a week number. */
  if (isOffseason()) {
    frame.innerHTML = `
      <span class="jumbo-label">CURRENT STATUS</span>
      <span class="jumbo-preseason">OFFSEASON</span>`;
    sub.textContent = SEASON.statusLine || "The season is complete";
    return;
  }

  const week = SEASON.currentWeek;
  const { rows } = buildWeekGames(week);
  const leagueRows = rows.filter((g) => g.league);
  const played = rows.filter((g) => g.played).length;
  const upcoming = rows.length - played;

  frame.innerHTML = `
    <span class="jumbo-label">CURRENT</span>
    <span class="jumbo-word">WEEK</span>
    <span class="jumbo-number">${esc(week)}</span>`;

  sub.textContent =
    rows.length === 0
      ? "No tracked matchups this week."
      : `${rows.length} tracked game${rows.length === 1 ? "" : "s"} — ` +
        `${leagueRows.length} league, ${played} final, ${upcoming} upcoming`;
}

/* One team's row in the scorebug — logo, team, coach gamertag,
   score, and a winner arrow. The winning row reads green (is-win),
   the loser recedes to steel (is-loss). The gamertag sits in a pill
   so it reads as a handle, not stray metadata; a team with no coach
   is a CPU opponent. Team and coach both truncate with ellipsis, so
   any long name (e.g. "North Dakota State") stays boxed. Logo comes
   from ESPN's CDN with a monogram fallback — same as the roster. */
function gameRowHtml(team, played, win, score, week) {
  const entry = rosterEntryFor(team);
  const coach = entry?.name || "";
  const src = teamLogoSrc(team);
  const mono = monogramFor(entry?.team || team);
  const cls = win ? " is-win" : played ? " is-loss" : "";

  return `<div class="gc-row${cls}">
      <span class="gc-logo">
        <span class="gc-mono">${esc(mono)}</span>
        ${
          src
            ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">`
            : ""
        }
      </span>
      <span class="gc-who">
        <span class="gc-team" title="${esc(team)}">${rankBadgeHtml(team, badgeWeekFor(played, week))}${esc(team)}</span>
        ${
          coach
            ? `<span class="gc-coach">${esc(coach)}</span>`
            : '<span class="gc-cpu">CPU</span>'
        }
      </span>
      <span class="gc-pts${played ? "" : " gc-dash"}">${
    played ? esc(score) : "&ndash;"
  }</span>
      <span class="gc-arrow">${win ? "&#9664;" : ""}</span>
    </div>`;
}

function gameCardHtml(g, week) {
  const homeWon = g.played && g.homeScore > g.awayScore;
  const awayWon = g.played && g.awayScore > g.homeScore;

  /* A named postseason game keeps its name in the footer even after
     it's final — "Rose Bowl" is more use than "Final", and the score
     directly above already says the game is over. */
  const foot = g.title || (g.played ? "Final" : weekLabel(week));

  return `
    <article class="game-card${g.league ? " is-league" : ""}${
    g.played ? " is-final" : " is-upcoming"
  }${g.round ? " is-postseason" : ""}">
      ${gameRowHtml(g.away, g.played, awayWon, g.awayScore, week)}
      ${gameRowHtml(g.home, g.played, homeWon, g.homeScore, week)}
      <div class="gc-foot">
        <span>${esc(foot)}</span>
        ${g.league ? '<span class="wg-league-tag">League</span>' : ""}
      </div>
    </article>`;
}

function renderThisWeekGames() {
  const container = document.getElementById("this-week-games");
  const tag = document.getElementById("this-week-tag");
  if (!container || !tag) return;

  if (isPreseason()) {
    tag.textContent = "PRESEASON";
    container.innerHTML =
      '<p class="sched-empty">Matchups will show up here once Week 0 kicks off.</p>';
    return;
  }

  /* Offseason shows the season that just finished, not an empty week.
     The national championship is the last thing that happened and the
     most interesting thing the site has ever had on it; blanking the
     panel for however long the offseason runs would throw that away
     to say "nothing is scheduled". */
  if (isOffseason()) {
    const { rows } = buildWeekGames(FINAL_WEEK);
    tag.textContent = "OFFSEASON";
    container.innerHTML = rows.length
      ? `<div class="game-grid">${rows.map((g) => gameCardHtml(g, FINAL_WEEK)).join("")}</div>`
      : '<p class="sched-empty">The season is complete. Next season\'s schedule lands in the preseason.</p>';
    return;
  }

  const week = SEASON.currentWeek;
  const { rows } = buildWeekGames(week);
  tag.textContent = weekLabel(week).toUpperCase();

  container.innerHTML = rows.length
    ? `<div class="game-grid">${rows.map((g) => gameCardHtml(g, week)).join("")}</div>`
    : '<p class="sched-empty">No tracked matchups this week.</p>';
}

/* ------------------------------------------------------------
   RANKINGS  (live-computed)
   ------------------------------------------------------------
   The poll is no longer hand-entered in league-data.js. It's
   computed straight from the scores in schedule-data.js by
   WeekCore.computeRankings — coach-vs-coach games only, force-sims
   and forfeits excluded — so it updates itself the instant a
   result is recorded.

   The up/down arrows need no stored history: the poll as it stood
   a week earlier is just the same computation run with
   throughWeek - 1, and each team's movement is the difference in
   position between the two. RANKING_CONFIG (optional, in
   league-data.js) can retune the weights without touching this.
   ------------------------------------------------------------ */
/* RAW, deliberately — this hands week-core.js the unfiltered arrays and
   lets it apply its own `active: false` rules, which is what it was built
   to do (see the inactive-coach note in makeResolver).

   It used to pass the already-filtered ROSTER and SCHEDULES. That looked
   safer and was in fact weaker. makeResolver derives its inactiveKeys from
   COACHES.filter(c => c.active === false) — hand it a list with the
   inactive coaches already removed and that set is always empty, so
   isInactiveTeam() never fires and buildWeek's skip is dead code. The only
   thing still keeping Jake/Louisville's stale schedule block out was the
   SCHEDULES filter on line 71, i.e. the redundant guard was carrying the
   load while the real one was switched off.

   Proof it mattered: filtered COACHES + UNFILTERED TEAM_SCHEDULES puts
   Louisville back as a league opponent in weeks 1, 3, 4 and 6, generating
   four matchups with an empty coach name. Nothing on the site does that
   combination today, but the next caller would have had to know not to.

   Verified byte-identical across all three leagues before and after this
   change: every buildWeek result (league/cpu/notes/missing) for weeks
   0-15, latestH2HWeek, and the full computeRankings output.

   ROSTER and SCHEDULES are still the right handles for everything else in
   this file — this is the one place that needs the raw arrays, because
   it's the one place handing data to another module. */
const RANKING_DATA = {
  SEASON,
  COACHES: ROSTER_RAW,
  ALIASES,
  TEAM_SCHEDULES: SCHEDULES_RAW,
  TOP25: TOP25_DATA,
  POSTSEASON: typeof POSTSEASON !== "undefined" ? POSTSEASON : null,
  CFP_POLL: typeof CFP_POLL !== "undefined" ? CFP_POLL : null,
  /* The BRACKET, not only the poll. computeAchievements() credits a
     playoff appearance to every team in a settled bracket, which is
     the only thing that covers a first-round bye before its
     quarterfinal opponent is known. Omitting it here doesn't error —
     it silently drops the top four seeds' appearance, which is the
     hardest kind of bug to see. */
  CFP_BRACKET: typeof CFP_BRACKET !== "undefined" ? CFP_BRACKET : null,
};

/* THE CAREER — every season the page has loaded, oldest first.

   The power poll is a rolling window over a coach's last N head-to-head
   games REGARDLESS OF SEASON, so it needs the archive, not just the
   season being played. A per-season poll would reset every year and
   spend the first month of each one ranking nobody.

   Today this is a one-element list: no season has been archived yet,
   and index.html loads only the current season's data files. When
   seasons/<year>/ folders exist, each archived season gets a <script>
   tag ahead of the current one and pushes an entry here — see
   docs/seasons-and-postseason.md.

   Order matters: oldest first, current season LAST. computeRankings
   and computeH2H both apply `throughWeek` to the final entry only, so
   getting this backwards would cap the wrong season. */
const CAREER =
  typeof ARCHIVED_SEASONS !== "undefined" && Array.isArray(ARCHIVED_SEASONS)
    ? [...ARCHIVED_SEASONS, RANKING_DATA]
    : [RANKING_DATA];
const RANKING_OPTS = typeof RANKING_CONFIG !== "undefined" ? { config: RANKING_CONFIG } : {};

/* Movement of one team against a map of last week's ranks. A team
   that wasn't in last week's poll is new (star), not "up from
   nowhere", so its first appearance doesn't read as a giant climb. */
function trendFrom(prevRankByKey, r) {
  if (!prevRankByKey.has(r.key)) return { symbol: "&#9733;", cls: "same", label: "new to poll" };
  const diff = prevRankByKey.get(r.key) - r.rank;
  if (diff > 0) return { symbol: `&#9650;${diff}`, cls: "up", label: `up ${diff}` };
  if (diff < 0) return { symbol: `&#9660;${Math.abs(diff)}`, cls: "down", label: `down ${Math.abs(diff)}` };
  return { symbol: "&ndash;", cls: "same", label: "no change" };
}

/* A poll ROW opens the card showing the L5 window behind its score.

   Stretched button, exactly as the roster cards do it: the whole row
   is the target, but the row itself is not a <button>. Wrapping the
   row's contents in one would nest the team logo, records and trend
   arrows inside a control and hand a screen reader a single
   unreadable label; the invisible overlay leaves the row as ordinary
   markup and adds one control with one clear name.

   It is positioned absolutely, which also keeps it OUT of the row's
   grid: an absolutely-positioned child is not a grid item, so it
   claims no track and the four-column layout is untouched. Adding it
   as a normal element would have needed a fifth column.

   Only names resolving to a CURRENT roster entry get one.
   openCoachModal() looks the coach up in ROSTER and returns silently
   if they aren't there, so a departed coach would otherwise get a row
   that looks live and does nothing. The poll is already gated to the
   current roster, so in practice every row is clickable; this is the
   guard for when it isn't. */
function pollRowOpenerHtml(name) {
  const label = String(name || "");
  if (!label) return "";

  const key = personKey(label);
  if (!ROSTER.some((c) => personKey(c.name) === key)) return "";

  return `<button type="button" class="p-open" data-coach="${esc(key)}"
            aria-label="View ${esc(label)} last 5 games"></button>`;
}

/* The rank number is drawn by a CSS counter on the <li>, so this
   returns exactly 3 children to fill the remaining 3 grid columns.
   Adding an element here means adding a column in style.css — the
   .p-open overlay is the one exception, being out of flow. */
function rankingRowHtml(r, trend, showScore) {
  const score = r.powerScore != null ? r.powerScore.toFixed(1) : "";
  const opener = pollRowOpenerHtml(r.coach || coachFor(r.team));
  return `
    <li${opener ? ' class="is-clickable"' : ""}>
      ${opener}
      <span class="p-main">
        ${teamMarkHtml(r.team, "sm")}
        <span class="p-text">
          <span class="p-team">${esc(r.team)}</span>
          <span class="p-coach">${esc(r.coach || coachFor(r.team))}</span>
        </span>
      </span>
      <span class="p-record">${esc(r.l5 || r.record || "")}</span>
      <span class="p-trend ${trend.cls}" title="${esc(trend.label)}">${trend.symbol}</span>
      ${showScore ? `<span class="p-score">${esc(score)}</span>` : ""}
    </li>`;
}

const RANKINGS_EMPTY_MSG =
  '<li class="poll-empty-msg">No power rankings yet — check back once there are enough league (coach vs. coach) games on the board.</li>';

/* Column header for the full rankings tab. It's a non-counting row —
   the CSS suppresses its rank counter — so it lines up with the data
   rows below without taking a number. */
const RANKINGS_HEAD_HTML =
  '<li class="poll-head" aria-hidden="true">' +
  "<span></span><span>Team</span>" +
  '<span class="ph-l5">L5</span><span></span>' +
  '<span class="ph-score">Score</span></li>';

/* THE WINDOW SPANS SEASONS, SO THE POLL MUST OUTLIVE ONE.

   The poll is a coach's last N head-to-head games regardless of the
   year they were played in — that is the whole point of computing it
   over CAREER rather than over the current season. But both callers
   used to key off latestH2HWeek(RANKING_DATA), which reads the CURRENT
   season only, and bail when it came back null. That is exactly what a
   rollover produces: fresh, empty schedules. The rankings vanished on
   the day the archive existed to hold them up, and came back at week 0
   as if the coaches had no history.

   -1 is the answer, and not a new idea: it is the same value the trend
   arrows already pass to reach "every archived season whole, nothing
   from the current one". Null still means null when there is no archive
   either — a brand-new league genuinely has no poll to show. */
function pollThroughWeek() {
  const week = WeekCore.latestH2HWeek(RANKING_DATA);
  if (week != null) return week;
  return CAREER.length > 1 ? -1 : null;
}

/* The year the newest games in the window come from, for the caption
   in a season that hasn't kicked off. Reads the last CAREER entry that
   isn't the empty current season. */
function lastPlayedYear() {
  for (let i = CAREER.length - 2; i >= 0; i--) {
    const y = (CAREER[i].SEASON || {}).year;
    if (y != null) return y;
  }
  return null;
}

function renderRankings() {
  const fullList = document.getElementById("full-rankings");
  const previewList = document.getElementById("rankings-preview");
  const label = document.getElementById("rankings-week-label");

  /* WeekCore carries the shared ranking math. If the script failed
     to load, degrade to the empty state rather than throwing. */
  const engineReady = typeof WeekCore !== "undefined" && WeekCore.computeRankings;
  /* The week label still comes from the CURRENT season — it's a "where
     are we now" caption. The poll itself is computed over CAREER, so a
     coach's window can reach back into archived seasons. */
  const week = engineReady ? pollThroughWeek() : null;
  const rows =
    engineReady && week != null
      ? WeekCore.computeRankings(CAREER, { ...RANKING_OPTS, throughWeek: week })
      : [];

  if (!rows.length) {
    if (label) label.textContent = "NOT ENOUGH GAMES YET";
    [fullList, previewList].forEach((el) => {
      if (!el) return;
      el.classList.add("is-empty");
      el.innerHTML = RANKINGS_EMPTY_MSG;
    });
    return;
  }

  /* The up/down arrows compare against the poll as it stood one week
     earlier. Stepping back within the current season is enough even
     once the archive exists: at week 0 the previous state is every
     archived season complete, which `throughWeek: -1` produces (no
     regular-season games from the current season, all earlier seasons
     whole). Before there was an archive, week 0 had no previous poll
     at all, which is why this used to bail out at week > 0. */
  const prev =
    week > 0 || CAREER.length > 1
      ? WeekCore.computeRankings(CAREER, { ...RANKING_OPTS, throughWeek: week - 1 })
      : [];
  const prevRankByKey = new Map(prev.map((r) => [r.key, r.rank]));

  /* A negative week is the carry-over: the season has no games yet, so
     "WEEK -1 POLL" would be nonsense and "WEEK 0 POLL" would be a claim
     about games nobody has played. Name the year the window's newest
     games came from instead. */
  if (label) {
    const carried = week < 0 ? lastPlayedYear() : null;
    label.textContent = carried != null ? `THROUGH ${carried}` : `WEEK ${week} POLL`;
  }
  if (fullList) {
    fullList.classList.remove("is-empty");
    fullList.innerHTML =
      RANKINGS_HEAD_HTML +
      rows.map((r) => rankingRowHtml(r, trendFrom(prevRankByKey, r), true)).join("");
  }
  if (previewList) {
    previewList.classList.remove("is-empty");
    previewList.innerHTML = rows
      .slice(0, 5)
      .map((r) => rankingRowHtml(r, trendFrom(prevRankByKey, r), false))
      .join("");
  }
}

/* ------------------------------------------------------------
   TOP 25 TAB
   ------------------------------------------------------------
   Renders one week's transcribed in-game poll, styled like the
   game's own screen: rank, logo, team (with coach handle if it's
   one of ours), and the poll record. A week picker appears once
   more than one week has been entered.
   ------------------------------------------------------------ */
/* Week-over-week movement for one team, versus the most recent
   EARLIER week that has a poll (so a skipped week doesn't blank every
   arrow). Green ▲N for climbing N spots, red ▼N for falling, a dash
   for no change, and a plain green ▲ (no number) for a team new to
   the poll. Empty string when there's no earlier poll at all — the
   first week has nothing to move against. */
function top25TrendHtml(teamName, week) {
  const priorWeeks = pollWeeksAvailable().filter((w) => w < Number(week));
  if (!priorWeeks.length) return "";

  const prevMap = POLL_BY_WEEK.get(priorWeeks[priorWeeks.length - 1]);
  const prev = prevMap && prevMap.get(rosterKeyFor(teamName));
  if (!prev) {
    return `<span class="t25-move up" title="New to the poll">&#9650;</span>`;
  }

  const diff = prev.rank - rankForWeek(teamName, week);
  if (diff > 0) return `<span class="t25-move up" title="Up ${diff}">&#9650;${diff}</span>`;
  if (diff < 0)
    return `<span class="t25-move down" title="Down ${Math.abs(diff)}">&#9660;${Math.abs(diff)}</span>`;
  return `<span class="t25-move same" title="No change">&ndash;</span>`;
}

function top25RowHtml(t, week) {
  const name = t.team;
  const src = teamLogoSrc(name);
  const mono = monogramFor(rosterEntryFor(name)?.team || name);
  /* Non-empty only when a coach owns this team RIGHT NOW. A departed
     coach's old school is just another ranked CPU program, so it gets
     no accent — no week passed, so this asks about today. */
  const coach = isLeagueTeam(name) ? coachFor(name) : "";
  const color = coach ? colorFor(name) : "";

  /* League teams get a coloured accent bar + tint so a coach's team
     jumps out of a poll that's mostly CPU schools — the same --team
     accent used on roster cards and schedule headers. */
  return `
    <li class="t25-row${coach ? " is-coach" : ""}"${color ? ` style="--team:${color}"` : ""}>
      <span class="t25-rank">${esc(t.rank)}</span>
      <span class="t25-logo">
        <span class="t25-mono">${esc(mono)}</span>
        ${src ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">` : ""}
      </span>
      <span class="t25-who">
        <span class="t25-team" title="${esc(name)}">${esc(name)}</span>
        ${coach ? `<span class="t25-coach">${esc(coach)}</span>` : ""}
      </span>
      <span class="t25-record">${esc(t.record || "")}</span>
      <span class="t25-trend">${top25TrendHtml(name, week)}</span>
    </li>`;
}

/* Shows the current week's poll with movement against the previous
   week. "Current" is the newest poll the season has advanced to
   (currentPollWeek), NOT simply the newest poll in the file — a poll
   uploaded for a week we haven't advanced to yet stays hidden until
   the advance flips currentWeek. Earlier weeks stay in top25-data.js —
   they're needed to compute the arrows — but aren't browsable. */
function renderTop25() {
  const host = document.getElementById("top25-list");
  const label = document.getElementById("top25-week-label");
  if (!host) return;

  /* The BRACKET tracks the season's week, not the poll's.

     They move together in practice — the advance gate wants both —
     but tying the bracket to currentPollWeek() would mean a missing
     poll silently blanks the playoff panel, which is the wrong
     failure: the bracket is its own record and there is no reason a
     week 14 bracket should disappear because week 14's 25 rows
     haven't been typed yet. Rendered outside the early return below
     for the same reason. */
  renderCfpBracket(currentSeasonWeek());

  const week = currentPollWeek();
  if (week == null) {
    if (label) label.textContent = "NOT PUBLISHED YET";
    host.classList.add("is-empty");
    host.innerHTML =
      '<li class="poll-empty-msg">No Top 25 has been posted yet — check back after the first poll drops.</li>';
    return;
  }

  const poll = POLL_BLOCKS.get(week);
  const teams = poll ? [...poll.teams].sort((a, b) => Number(a.rank) - Number(b.rank)) : [];

  /* From week 10 this is the committee's poll, not the AP's, and
     saying so is the entire user-facing difference between the two
     eras. The tab button retitles with it so the change is visible
     without opening the tab. */
  const name = pollLabelForWeek(week);
  setText(document.getElementById("top25-title"), name);
  renderPollTabLabel();

  /* THE LAST POLL OF THE SEASON IS THE WEEK-15 SEEDING POLL, AND IT
     COVERS THREE DIFFERENT-LOOKING SITUATIONS.

     Week 14 is Army-Navy, and the rankings don't move off that game.
     So week 15 never gets a block of its own \u2014 it reads week 14's,
     through the same at-or-before fallback the schedule badges use \u2014
     and the game publishes nothing further once the playoff starts.
     One poll, captioned by where the SEASON is:

       week 15        "WEEK 15"                  these are the
                                                 championship-week
                                                 rankings
       weeks 16-19    "FINAL SEEDING \u00b7 WEEK 15"  the poll the bracket
                                                 was built from; the
                                                 prefix is what stops
                                                 it reading as stale
                                                 during Bowl Week 3

     Both say 15, not the 14 the block is filed under. Numbering them
     by the file would make the caption count BACKWARDS as the season
     moves from championship week into the playoff, and would imply
     the site was a week behind on an upload that is never coming.

     Before week 15 the label is the poll's own week, deliberately.
     3-star and 1-star don't gate their advances on the poll (see
     top25GateError), so they really can sit on week 13 with week 12's
     rankings up \u2014 and there the older number is the honest one. The
     season's end is the single case where the gap is by design. */
  const atSeasonEnd = currentSeasonWeek() >= REGULAR_FINAL_WEEK;
  if (label) {
    label.textContent =
      currentSeasonWeek() > REGULAR_FINAL_WEEK
        ? `FINAL SEEDING \u00b7 WEEK ${REGULAR_FINAL_WEEK}`
        : `WEEK ${atSeasonEnd ? REGULAR_FINAL_WEEK : week}`;
  }
  host.classList.remove("is-empty");
  host.innerHTML = teams.map((t) => top25RowHtml(t, week)).join("");
}

const setText = (el, s) => {
  if (el) el.textContent = s;
};

/* ============================================================
   HEISMAN WATCH
   ------------------------------------------------------------
   The in-game watch list, four players a week (heisman-data.js).
   Shown under the poll on the Top 25 tab, newest week the season
   has reached by default, with a button per earlier week. Each
   player's history is every week he appears in — there is no
   per-player record beyond the weekly snapshots, so a player who
   drops off simply has a gap.

   Same reveal rule as the poll: a week added for a week the season
   hasn't reached stays hidden until the advance.
   ============================================================ */
const HEISMAN_DATA =
  typeof HEISMAN !== "undefined" && Array.isArray(HEISMAN) ? HEISMAN : [];
const HEISMAN_BY_WEEK = new Map();
HEISMAN_DATA.forEach((w) => {
  if (w && w.week != null && Array.isArray(w.players)) HEISMAN_BY_WEEK.set(Number(w.week), w);
});
const heismanKey = (name) => String(name ?? "").trim().toLowerCase();
const heismanWeeksShown = () =>
  [...HEISMAN_BY_WEEK.keys()].filter((w) => w <= currentSeasonWeek()).sort((a, b) => a - b);
let HEISMAN_WEEK = null; // the week the reader picked; null = newest

/* THE WINNER
   The game announces the Heisman in Bowl Week 1, and you can tell
   from the screen itself: its title changes from "Heisman Watchlist"
   to "Heisman Winner". A snapshot captured off that screen carries
   `winner: true` (tools/heisman.js --winner), and its rank-1 player
   is the winner. The flag is the only trigger — never the week
   number — so a list captured before the announcement can't crown
   anyone. The first flagged week the season has reached wins.
   Returns { player, week } or null. */
function heismanWinner() {
  const week = heismanWeeksShown().find((w) => HEISMAN_BY_WEEK.get(w).winner === true);
  if (week == null) return null;
  const player = (HEISMAN_BY_WEEK.get(week).players || []).find((x) => Number(x.rank) === 1);
  return player ? { player, week } : null;
}
const isHeismanWinner = (p, week, win = heismanWinner()) =>
  !!win && week >= win.week && heismanKey(p.name) === heismanKey(win.player.name);

function heismanPrevWeek(week) {
  const earlier = heismanWeeksShown().filter((w) => w < week);
  return earlier.length ? earlier[earlier.length - 1] : null;
}

function heismanMoveHtml(p, week) {
  const prevWeek = heismanPrevWeek(week);
  if (prevWeek == null) return "";
  const prev = HEISMAN_BY_WEEK.get(prevWeek).players.find((x) => heismanKey(x.name) === heismanKey(p.name));
  if (!prev) return `<span class="t25-move up" title="New to the list">NEW</span>`;
  const diff = Number(prev.rank) - Number(p.rank);
  if (diff > 0) return `<span class="t25-move up" title="Up ${diff}">&#9650;${diff}</span>`;
  if (diff < 0) return `<span class="t25-move down" title="Down ${-diff}">&#9660;${-diff}</span>`;
  return `<span class="t25-move same" title="No change">&ndash;</span>`;
}

function heismanStatsHtml(stats) {
  if (!Array.isArray(stats) || !stats.length) {
    return `<p class="hw-nostats">No stats this week.</p>`;
  }
  return `<dl class="hw-stats">${stats
    .map((s) => `<div class="hw-stat"><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`)
    .join("")}</dl>`;
}

function heismanTeamHtml(team, week) {
  const src = teamLogoSrc(team);
  const mono = monogramFor(rosterEntryFor(team)?.team || team);
  const coach = isLeagueTeam(team, week) ? coachFor(team, week) : "";
  return `
    <span class="t25-logo hw-logo">
      <span class="t25-mono">${esc(mono)}</span>
      ${src ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">` : ""}
    </span>
    <span class="hw-team">${rankBadgeHtml(team, week)}${esc(team)}</span>
    ${coach ? `<span class="t25-coach">${esc(coach)}</span>` : ""}`;
}

function heismanRowHtml(p, week, win) {
  const coach = isLeagueTeam(p.team, week) ? coachFor(p.team, week) : "";
  const color = coach ? colorFor(p.team, week) : "";
  const won = isHeismanWinner(p, week, win);
  return `
    <li class="hw-card${coach ? " is-coach" : ""}${won ? " is-winner" : ""}"${color ? ` style="--team:${esc(color)}"` : ""}>
      <div class="hw-top">
        <span class="hw-rank">${esc(p.rank)}</span>
        <div class="hw-who">
          <div class="hw-line">
            <span class="hw-pos">${esc(p.pos)}</span>
            ${coach
              ? `<button type="button" class="hw-name hw-open" data-player="${esc(heismanKey(p.name))}">${esc(p.name)}</button>`
              : `<span class="hw-name">${esc(p.name)}</span>`}
            <span class="hw-year">${esc(p.year)}</span>
          </div>
          <div class="hw-line hw-teamline">${heismanTeamHtml(p.team, week)}</div>
        </div>
        <span class="hw-trend">${won ? `<span class="hw-win-chip">Heisman winner</span>` : heismanMoveHtml(p, week)}</span>
      </div>
      ${heismanStatsHtml(p.stats)}
    </li>`;
}

function renderHeisman() {
  const wrap = document.getElementById("heisman");
  const list = document.getElementById("heisman-list");
  if (!wrap || !list) return;

  const weeks = heismanWeeksShown();
  if (!weeks.length) {
    wrap.hidden = true;
    return;
  }
  const week = weeks.includes(HEISMAN_WEEK) ? HEISMAN_WEEK : weeks[weeks.length - 1];
  const players = [...HEISMAN_BY_WEEK.get(week).players].sort((a, b) => Number(a.rank) - Number(b.rank));

  /* From the announcement on, the section stops being a watch list:
     the title says so and the winner's card is lifted. Picking an
     earlier week puts the watch list back exactly as it was. */
  const win = heismanWinner();
  const decided = !!win && week >= win.week;
  setText(document.getElementById("heisman-title"), decided ? "Heisman Winner" : "Heisman Watch");
  setText(
    document.getElementById("heisman-week-label"),
    week > REGULAR_FINAL_WEEK ? `BOWL WEEK ${week - REGULAR_FINAL_WEEK}` : `WEEK ${week}`
  );
  wrap.classList.toggle("is-decided", decided);
  const picker = document.getElementById("heisman-weeks");
  if (picker) {
    picker.innerHTML =
      weeks.length > 1
        ? weeks
            .map(
              (w) =>
                `<button type="button" class="hw-week" data-hw-week="${w}" aria-pressed="${w === week}">Wk ${w}</button>`
            )
            .join("")
        : "";
  }
  list.innerHTML = players.map((p) => heismanRowHtml(p, week, win)).join("");
  wrap.hidden = false;
}

function heismanHistoryHtml(key) {
  const weeks = heismanWeeksShown();
  const seen = weeks
    .map((w) => ({ week: w, p: HEISMAN_BY_WEEK.get(w).players.find((x) => heismanKey(x.name) === key) }))
    .filter((r) => r.p);
  if (!seen.length) return "";

  const latest = seen[seen.length - 1].p;
  const card = (k) => {
    for (let i = seen.length - 1; i >= 0; i--) {
      const v = seen[i].p[k];
      if (v !== undefined && v !== null && v !== "") return v;
    }
    return null;
  };
  const shownWeek = weeks.includes(HEISMAN_WEEK) ? HEISMAN_WEEK : weeks[weeks.length - 1];
  const onNow = HEISMAN_BY_WEEK.get(shownWeek).players.find((x) => heismanKey(x.name) === key);
  const coach = isLeagueTeam(latest.team) ? coachFor(latest.team) : "";

  const meta = [
    latest.year,
    card("number") != null ? `#${card("number")}` : null,
    card("archetype"),
    card("ovr") != null ? `${card("ovr")} OVR` : null,
  ].filter(Boolean);
  const body = [
    card("height") && card("weight") ? `${card("height")} · ${card("weight")} lbs` : card("height") || (card("weight") ? `${card("weight")} lbs` : null),
    card("hometown"),
  ].filter(Boolean);

  const strip = weeks
    .map((w) => {
      const hit = seen.find((r) => r.week === w);
      return `<li class="hm-wk${hit ? "" : " is-off"}${w === shownWeek ? " is-now" : ""}">
        <span class="hm-wk-n">Wk ${w}</span>
        <span class="hm-wk-r">${hit ? esc(hit.p.rank) : "&ndash;"}</span>
      </li>`;
    })
    .join("");

  const labels = [];
  seen.forEach((r) =>
    (r.p.stats || []).forEach((s) => {
      if (!labels.includes(s[0])) labels.push(s[0]);
    })
  );
  const table = labels.length
    ? `<div class="hm-table-wrap"><table class="hm-table">
        <thead><tr><th scope="col">Week</th><th scope="col">Rank</th>${labels
          .map((l) => `<th scope="col">${esc(l)}</th>`)
          .join("")}</tr></thead>
        <tbody>${[...seen]
          .reverse()
          .map((r) => {
            const m = new Map((r.p.stats || []).map((s) => [s[0], s[1]]));
            return `<tr><th scope="row">Wk ${r.week}</th><td class="hm-rank">${esc(r.p.rank)}</td>${labels
              .map((l) => `<td>${m.has(l) ? esc(m.get(l)) : "&ndash;"}</td>`)
              .join("")}</tr>`;
          })
          .join("")}</tbody>
      </table></div>`
    : `<p class="hw-nostats">No stats captured yet.</p>`;

  /* Game by game: the newest snapshot that carries a game log is
     the most complete one, since the log only ever grows. */
  let logRows = null;
  for (let i = seen.length - 1; i >= 0 && !logRows; i--) {
    if (Array.isArray(seen[i].p.gameLog) && seen[i].p.gameLog.length) logRows = seen[i].p.gameLog;
  }
  let gameLog = "";
  if (logRows) {
    const gl = [];
    logRows.forEach((g) => (g.stats || []).forEach((st) => { if (!gl.includes(st[0])) gl.push(st[0]); }));
    const hasOpp = logRows.some((g) => g.opponent);
    const hasRes = logRows.some((g) => g.result);
    gameLog = `<h3 class="hm-sub">Game log</h3>
      <div class="hm-table-wrap"><table class="hm-table">
        <thead><tr><th scope="col">Week</th>${hasOpp ? `<th scope="col" class="hm-l">Opponent</th>` : ""}${hasRes ? `<th scope="col" class="hm-l">Result</th>` : ""}${gl
          .map((l) => `<th scope="col">${esc(l)}</th>`)
          .join("")}</tr></thead>
        <tbody>${[...logRows]
          .sort((x, y) => Number(x.week) - Number(y.week))
          .map((g) => {
            const m = new Map((g.stats || []).map((st) => [st[0], st[1]]));
            return `<tr><th scope="row">Wk ${esc(g.week)}</th>${hasOpp ? `<td class="hm-l">${esc(g.opponent || "")}</td>` : ""}${hasRes ? `<td class="hm-l">${esc(g.result || "")}</td>` : ""}${gl
              .map((l) => `<td>${m.has(l) ? esc(m.get(l)) : "&ndash;"}</td>`)
              .join("")}</tr>`;
          })
          .join("")}</tbody>
      </table></div>`;
  }

  return `
    <div class="cm-head">
      <span class="t25-logo hw-logo">
        <span class="t25-mono">${esc(monogramFor(rosterEntryFor(latest.team)?.team || latest.team))}</span>
        ${teamLogoSrc(latest.team) ? `<img src="${esc(teamLogoSrc(latest.team))}" alt="" loading="lazy" onerror="this.remove()">` : ""}
      </span>
      <div class="cm-id">
        <p class="hm-meta"><span class="hw-pos">${esc(latest.pos)}</span> ${esc(meta.join(" · "))}${
          heismanWinner() && heismanKey(heismanWinner().player.name) === key ? ` <span class="hw-win-chip">Heisman winner</span>` : ""
        }</p>
        <h2 class="cm-team" id="hm-title">${esc(latest.name)}</h2>
        <p class="cm-coach">${esc(latest.team)}${coach ? ` · ${esc(coach)}` : ""}${body.length ? ` · ${esc(body.join(" · "))}` : ""}</p>
      </div>
      <div class="hm-now">
        <span class="hm-now-k">Watch rank</span>
        <span class="hm-now-v">${onNow ? esc(onNow.rank) : "&ndash;"}</span>
        <span class="hm-now-w">${onNow ? `Week ${shownWeek}` : `Off the list in week ${shownWeek}`}</span>
      </div>
      <button type="button" class="cm-close" aria-label="Close">&times;</button>
    </div>
    <h3 class="hm-sub">Rank by week</h3>
    <ol class="hm-strip">${strip}</ol>
    ${gameLog}
    <h3 class="hm-sub">Weekly snapshots</h3>
    ${table}
    <p class="hm-note">Season totals as the Heisman Watch screen showed them each week he was on it.</p>`;
}

function openHeismanModal(key) {
  const dlg = document.getElementById("heisman-modal");
  const body = document.getElementById("heisman-modal-body");
  if (!dlg || !body) return;
  /* Users' players only. A CPU player has a card on the list but no
     history pop-up — the daily task doesn't collect his game log. */
  const latestOf = heismanWeeksShown()
    .map((w) => HEISMAN_BY_WEEK.get(w).players.find((x) => heismanKey(x.name) === key))
    .filter(Boolean)
    .pop();
  if (!latestOf || !isLeagueTeam(latestOf.team)) return;
  const html = heismanHistoryHtml(key);
  if (!html) return;
  const anyWeek = heismanWeeksShown()
    .map((w) => HEISMAN_BY_WEEK.get(w).players.find((x) => heismanKey(x.name) === key))
    .filter(Boolean)
    .pop();
  const coach = anyWeek && isLeagueTeam(anyWeek.team) ? colorFor(anyWeek.team) : "";
  dlg.style.setProperty("--team", coach || "var(--gold)");
  body.innerHTML = html;
  if (!dlg.open) dlg.showModal();
}

function setupHeisman() {
  const dlg = document.getElementById("heisman-modal");
  document.addEventListener("click", (e) => {
    if (!e.target.closest) return;
    const wk = e.target.closest(".hw-week");
    if (wk) {
      HEISMAN_WEEK = Number(wk.dataset.hwWeek);
      renderHeisman();
      document.querySelector(`.hw-week[data-hw-week="${HEISMAN_WEEK}"]`)?.focus();
      return;
    }
    const open = e.target.closest(".hw-open");
    if (open) openHeismanModal(open.dataset.player);
  });
  if (!dlg) return;
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
    if (e.target.closest && e.target.closest(".cm-close")) dlg.close();
  });
}


/* ------------------------------------------------------------
   CFP BRACKET
   ------------------------------------------------------------
   The projected 12-team field, drawn above the poll from week 10.

   THE DATA IS TWELVE SEEDS. Nothing else is transcribed, because
   nothing else is a fact about this season — the 12-team bracket's
   shape is fixed, so the matchups are arithmetic on the seed list:

     seeds 1-4    first-round bye, straight into a quarterfinal
     first round  5v12, 6v11, 7v10, 8v9
     each winner  meets the bye seed that completes 13 (12/5 -> 4,
                  9/8 -> 1, 11/6 -> 3, 10/7 -> 2)

   Deriving it means there is no second copy of the pairings that can
   disagree with the seeds, which is the failure mode a hand-drawn
   bracket actually has.

   Slots fill in from postseason-data.js as the games get played, so
   the same renderer draws the week-10 projection and the finished
   bracket — no separate "results" mode to keep in sync. Until those
   games exist every downstream box is simply blank, which is exactly
   what the game shows too.

   ------------------------------------------------------------
   HOW IT'S LAID OUT
   ------------------------------------------------------------
   A real tree: every box is placed on a shared row grid, and each
   box sits exactly halfway between the two boxes that feed it. That
   half-step offset is the whole point — it's what lets you follow a
   team rightward without tracing which of four same-height rows it
   came from.

   The grid is measured in HALF-SLOTS. A box is two rows tall, so
   "centred between two boxes" is a whole number of rows rather than
   a fraction, and the entire layout is integers:

     first round   game i: rows 4i+1 and 4i+3        (i = 0..3)
     quarterfinal  winner  4i+2  (centred on game i), bye 4i+4
     semifinal     box     4i+3  (centred on qf group i)
     final         rows 5 and 13
     champion      row 9

   Each rule is "centre of the pair below-left", applied again. 17
   rows total, and nothing is positioned by hand or by eye.

   THE CONNECTOR LINES are two pseudo-elements per box, not an SVG
   overlay and not measured in JS. A box that receives draws the
   elbow bracket in the gutter to its left (::before); a box that
   feeds draws a short stub to its right (::after). The bracket's
   height is `--drop`: the row distance to each of its two feeders,
   which doubles each round (1, 1, 2, 4 row-pitches). Because every
   box is exactly midway between its feeders, one symmetric bracket
   centred on the box lands on both of them — no per-line maths.

   Nothing here is measured after layout, so a long team name or a
   late-loading font can't knock the lines out of alignment.
   ------------------------------------------------------------ */
/* [lower seed, higher seed] per first-round game, top to bottom, and
   the bye seed each winner advances to meet. Index-aligned. */
const CFP_R1_PAIRS = [[12, 5], [9, 8], [11, 6], [10, 7]];
const CFP_BYE_FOR_R1 = [4, 1, 3, 2];

const cfpBracketForWeek = (week) => {
  const reached = CFP_BRACKET_DATA.filter((b) => Number(b.week) <= Number(week));
  return reached.length ? reached[reached.length - 1] : null;
};

/* Bowl names, MERGED FORWARD KEY BY KEY rather than taken from the
   newest bracket whole.

   The assignments arrive at different times: the quarterfinal bowls
   are named on the week-10 bracket, the semifinal bowls only show up
   once the game is ready to name them. Taking the newest bracket's
   `bowls` wholesale would mean the week the semifinals appear is the
   week the quarterfinals go blank. Merging per key means each name
   is entered once, on the first bracket that knows it, and stays. */
const cfpBowlsFor = (week) => {
  const out = {};
  CFP_BRACKET_DATA.filter((b) => Number(b.week) <= Number(week))
    .sort((a, b) => Number(a.week) - Number(b.week))
    .forEach((b) => Object.assign(out, b.bowls || {}));
  return out;
};

/* The winner of a postseason game between two known teams, or null if
   that game hasn't been played (or isn't recorded yet). Round ids are
   the ones documented in docs/seasons-and-postseason.md.

   TWO SOURCES, AND A GAME IS ONLY EVER IN ONE OF THEM.

   A playoff game involving a coached team is a row on that coach's
   own schedule, entered through the ordinary score path like every
   other game they play. A game between two teams nobody coaches —
   most of the bracket, most seasons — has no schedule to live on and
   sits in postseason-data.js.

   So this is a union of disjoint sets, not a reconciliation between
   two copies: there is no precedence rule to get wrong, because the
   two places can never both hold the same game. Schedules are asked
   first only because that's where a coach's own result lands, and a
   coached game is the one someone is most likely to be watching for.

   The payoff is that entering a quarterfinal score on the admin page
   advances the bracket, with no second entry step. */
function cfpGameWinner(roundId, a, b) {
  if (!a || !b) return null;
  const ka = rosterKeyFor(a);
  const kb = rosterKeyFor(b);

  const decide = (homeName, awayName, homeScore, awayScore) => {
    if (homeScore == null || awayScore == null) return null;
    if (Number(homeScore) === Number(awayScore)) return null; // no ties in the CFP
    return Number(homeScore) > Number(awayScore) ? homeName : awayName;
  };

  /* 1. The schedules, at the week this round is played. A row only
        counts if it names the round — two teams can meet twice in a
        season, and "they played in week 17" is not the same claim as
        "they played the quarterfinal". */
  const week = roundWeekOf(roundId);
  for (const team of SCHEDULES_RAW) {
    const kt = rosterKeyFor(team.team);
    if (kt !== ka && kt !== kb) continue;

    for (const w of team.weeks || []) {
      if (Number(w.week) !== week || w.round !== roundId || !w.opponent) continue;
      const ko = rosterKeyFor(w.opponent);
      if (!((kt === ka && ko === kb) || (kt === kb && ko === ka))) continue;

      /* Scores are stored from this team's perspective regardless of
         who is home, which is the one thing to get right here. */
      const home = w.location === "at" ? w.opponent : team.team;
      const homeScore = w.location === "at" ? w.opponentScore : w.teamScore;
      const awayScore = w.location === "at" ? w.teamScore : w.opponentScore;
      const won = decide(home, w.location === "at" ? team.team : w.opponent, homeScore, awayScore);
      if (won) return won;
    }
  }

  /* 2. postseason-data.js — the CPU-only games. */
  const post = typeof POSTSEASON !== "undefined" ? POSTSEASON : null;
  const round = post?.rounds?.find((r) => r.id === roundId);
  if (!round) return null;

  const g = (round.games || []).find((x) => {
    const kh = rosterKeyFor(x.home);
    const kw = rosterKeyFor(x.away);
    return (kh === ka && kw === kb) || (kh === kb && kw === ka);
  });
  if (!g) return null;
  return decide(g.home, g.away, g.homeScore, g.awayScore);
}

/* One box on the tree.

   PAINTED IN THE TEAM'S COLOUR, like the game's own bracket. The
   fill comes from team-colors.js (see fillFor) and the text tone is
   computed from it rather than stored, so a light fill can't end up
   with light text. The logo sits on a pale chip because an ESPN mark
   is drawn to sit on white and half of them vanish against their own
   school's primary.

   `entry` is the box where a team ENTERS the bracket — its first
   round in the field. Only there does the automatic-qualifier star
   appear: the star is a fact about how a team got in, so repeating it
   on every subsequent box is noise that grows exactly as the bracket
   narrows and the boxes matter more.

   `col` / `row` place it; `drop` is the row distance to each feeder
   and is what makes the incoming elbow appear at the right size.
   Everything is inline custom properties, so the CSS stays free of
   per-box rules. */
function cfpNodeHtml(t, opts) {
  const { col, row, drop = 0, entry = false, blank = "", cls = "" } = opts;

  const place = `grid-column:${col};grid-row:${row + 1}/span 2;`;
  const flags = drop ? " has-in" : "";
  const dropVar = drop ? `--drop:${drop};` : "";

  if (!t) {
    return `<div class="cfp-node is-tbd${flags} ${cls}" style="${place}${dropVar}"><span class="cfp-tbd">${esc(
      blank
    )}</span></div>`;
  }

  const name = t.team;
  const src = teamLogoSrc(name);
  const mono = monogramFor(rosterEntryFor(name)?.team || name);
  /* Non-empty only when a coach owns this team RIGHT NOW — a departed
     coach's old school is just another ranked CPU program. */
  const coach = isLeagueTeam(name) ? coachFor(name) : "";
  const fill = fillFor(name);
  /* The fill is the school's colour; the left bar stays the coach's
     roster accent. Two different colours on one box, on purpose: one
     says which school, the other says one of ours. */
  const accent = coach ? colorFor(name) : "";

  const vars =
    place +
    dropVar +
    (fill ? `--fill:${fill};--ink:${inkOn(fill)};` : "") +
    (accent ? `--team:${accent};` : "");

  return `
    <div class="cfp-node${fill ? " has-fill" : ""}${coach ? " is-coach" : ""}${flags} ${cls}" style="${vars}">
      ${t.seed ? `<span class="cfp-seed">${esc(t.seed)}</span>` : ""}
      <span class="cfp-logo">
        <span class="cfp-mono">${esc(mono)}</span>
        ${src ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">` : ""}
      </span>
      <span class="cfp-who">
        <span class="cfp-team" title="${esc(name)}">${esc(name)}</span>
        ${coach ? `<span class="cfp-coach">${esc(coach)}</span>` : ""}
      </span>
      ${t.record ? `<span class="cfp-record">${esc(t.record)}</span>` : ""}
      ${
        entry && t.auto
          ? `<span class="cfp-auto" title="Conference champion — automatic qualifier">&#9733;</span>`
          : ""
      }
    </div>`;
}

/* The name of a GAME, sat between the two boxes that play it.

   Between rather than beside: a bowl name floating next to the box a
   winner advances into reads as the name of the NEXT round, which is
   the one thing it isn't. Placed at the same grid row as that
   destination box but one column to its left, which — because every
   box is centred between its feeders — is exactly the midpoint of
   the two boxes playing the game. The same one-line rule places all
   seven labels. */
const cfpBowlHtml = (col, row, text) =>
  text
    ? `<div class="cfp-bowl" style="grid-column:${col};grid-row:${row + 1}/span 2">${esc(text)}</div>`
    : "";

function renderCfpBracket(week) {
  const host = document.getElementById("cfp-bracket");
  if (!host) return;

  const data = week == null ? null : cfpBracketForWeek(week);
  const seeds = data && Array.isArray(data.seeds) ? data.seeds : null;
  if (!seeds || seeds.length !== 12) {
    host.hidden = true;
    host.innerHTML = "";
    return;
  }

  const bySeed = new Map(seeds.map((s) => [Number(s.seed), s]));
  /* A winner advances as its own seed entry — seed and record travel
     with it — so a team reads the same in the title game as it did in
     the first round. Falls back to a bare name if a postseason file
     somehow advances a team that isn't in the field. */
  const named = (n) => {
    if (!n) return null;
    const k = rosterKeyFor(n);
    return seeds.find((s) => rosterKeyFor(s.team) === k) || { team: n };
  };

  const r1 = CFP_R1_PAIRS.map(([lo, hi]) => [bySeed.get(lo), bySeed.get(hi)]);
  const byes = CFP_BYE_FOR_R1.map((s) => bySeed.get(s));
  const r1Winners = r1.map(([a, b]) => named(cfpGameWinner("cfp-r1", a?.team, b?.team)));
  const qfWinners = r1Winners.map((w, i) =>
    named(cfpGameWinner("cfp-qf", w?.team, byes[i]?.team))
  );
  const sf = [[qfWinners[0], qfWinners[1]], [qfWinners[2], qfWinners[3]]];
  const sfWinners = sf.map(([a, b]) => named(cfpGameWinner("cfp-sf", a?.team, b?.team)));
  const champ = named(cfpGameWinner("cfp-nc", sfWinners[0]?.team, sfWinners[1]?.team));

  /* Bowl names come from every bracket up to this week, merged, not
     from this one alone — the quarterfinal bowls are named in week 10
     and the semifinal bowls only later. */
  const bowls = cfpBowlsFor(week);
  const at = (list, i) => (Array.isArray(list) && list[i]) || "";

  const nodes = [];
  const labels = [];

  // First round — eight boxes, nothing feeds them.
  r1.forEach(([a, b], i) => {
    nodes.push(cfpNodeHtml(a, { col: 1, row: 4 * i + 1, entry: true }));
    nodes.push(cfpNodeHtml(b, { col: 1, row: 4 * i + 3, entry: true }));
  });

  // Quarterfinal — the first-round winner, centred on its game, and the bye seed.
  r1Winners.forEach((w, i) => {
    nodes.push(cfpNodeHtml(w, { col: 2, row: 4 * i + 2, drop: 1, blank: "First-round winner" }));
    nodes.push(cfpNodeHtml(byes[i], { col: 2, row: 4 * i + 4, entry: true }));
  });

  // Semifinal — one box per quarterfinal, centred on that pair.
  qfWinners.forEach((w, i) => {
    nodes.push(cfpNodeHtml(w, { col: 3, row: 4 * i + 3, drop: 1, blank: "Quarterfinal winner" }));
  });

  // Final — one box per semifinal.
  sfWinners.forEach((w, j) => {
    nodes.push(
      cfpNodeHtml(w, {
        col: 4,
        row: j === 0 ? 5 : 13,
        drop: 2,
        blank: "Semifinal winner",
      })
    );
  });

  /* Game names, each between the two boxes that play it. One rule,
     seven labels: a game's label sits at its destination box's row,
     one column left — which is the midpoint of its two feeders. */
  CFP_R1_PAIRS.forEach((_, i) => labels.push(cfpBowlHtml(1, 4 * i + 2, at(bowls.r1, i))));
  r1Winners.forEach((_, i) => labels.push(cfpBowlHtml(2, 4 * i + 3, at(bowls.qf, i))));
  labels.push(cfpBowlHtml(3, 5, at(bowls.sf, 0)));
  labels.push(cfpBowlHtml(3, 13, at(bowls.sf, 1)));
  labels.push(cfpBowlHtml(4, 9, bowls.nc || ""));

  /* The champion gets its own column, and only once there is one.
     An empty fifth column for most of the season would read as a
     round nobody has played rather than a trophy nobody has won. */
  if (champ) {
    nodes.push(cfpNodeHtml(champ, { col: 5, row: 9, drop: 4, cls: "is-champ" }));
  }

  const heads = ["First Round", "Quarterfinal", "Semifinal", "National Championship"]
    .concat(champ ? ["Champion"] : [])
    .map((h, i) => `<div class="cfp-col-head" style="grid-column:${i + 1}">${esc(h)}</div>`)
    .join("");

  /* `projected` is the honest label for weeks 10 through the
     conference championships: this is the field IF the season ended
     today. tools/cfp.js --final clears it once the CCGs have
     settled the bracket. */
  const isProjected = data.projected !== false;

  host.hidden = false;
  host.innerHTML = `
    <div class="section-head cfp-head">
      <h2 class="section-title">College Football Playoff</h2>
      <span class="section-tag${isProjected ? " is-projected" : ""}">${
        isProjected ? `PROJECTED &middot; WEEK ${esc(data.week)}` : "FINAL FIELD"
      }</span>
    </div>
    <p class="cfp-note">
      Seeds 1&ndash;4 receive a first-round bye.
      <span class="cfp-auto">&#9733;</span> marks a conference champion&rsquo;s automatic bid.
      ${isProjected ? "The field is a projection and moves every week." : ""}
    </p>
    <div class="cfp-bracket-scroll">
      <div class="cfp-bracket-grid${champ ? " has-champ" : ""}">
        ${heads}
        ${nodes.join("")}
        ${labels.join("")}
      </div>
    </div>
    ${bowls.site ? `<div class="cfp-site">${esc(bowls.site)}</div>` : ""}`;
}

/* ------------------------------------------------------------
   ROSTER
   ------------------------------------------------------------ */
/* ------------------------------------------------------------
   LIVE STATUS
   ------------------------------------------------------------
   Filled in by a background fetch after first paint. The roster
   renders immediately without it, then re-renders once the answer
   arrives — so a slow or dead Worker costs nothing but the badges.
   ------------------------------------------------------------ */
const LIVE_NOW = new Set();

const LIVE_CFG =
  typeof LIVE_STATUS !== "undefined"
    ? LIVE_STATUS
    : { endpoint: "", refreshSeconds: 120 };

/* The channel name out of a Twitch URL — the last path segment.
   This has to come from the URL rather than the coach name: plenty
   of handles don't match (Miles streams as kyrvach, Woody as
   mldwoody), so deriving from the name would silently mark the
   wrong people live. */
function twitchLogin(url) {
  const u = safeUrl(url);
  if (!u) return "";
  try {
    const seg = new URL(u).pathname.split("/").filter(Boolean)[0] ?? "";
    return /^[a-z0-9_]{3,25}$/i.test(seg) ? seg.toLowerCase() : "";
  } catch {
    return "";
  }
}

const isLive = (coach) => {
  const login = twitchLogin(coach.twitch);
  return login !== "" && LIVE_NOW.has(login);
};

async function refreshLiveStatus() {
  const endpoint = safeUrl(LIVE_CFG.endpoint);
  if (!endpoint) return;

  const logins = [
    ...new Set(ROSTER.map((c) => twitchLogin(c.twitch)).filter(Boolean)),
  ].sort();
  if (logins.length === 0) return;

  try {
    const res = await fetch(`${endpoint}?logins=${logins.join(",")}`);
    if (!res.ok) return;

    const data = await res.json();
    if (!Array.isArray(data.live)) return;

    LIVE_NOW.clear();
    data.live.forEach((l) => LIVE_NOW.add(String(l).toLowerCase()));
    renderRoster();
    renderLiveNow();
  } catch {
    /* Offline, blocked, Worker down — leave the last known state
       alone and try again on the next tick. Never surface this to
       the page; a missing badge is not worth an error message. */
  }
}

function initLiveStatus() {
  if (!safeUrl(LIVE_CFG.endpoint)) return;

  refreshLiveStatus();

  const secs = Number(LIVE_CFG.refreshSeconds) || 120;
  setInterval(() => {
    // Don't poll a tab nobody is looking at.
    if (document.visibilityState === "visible") refreshLiveStatus();
  }, Math.max(30, secs) * 1000);

  // Coming back to a backgrounded tab should show current reality.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") refreshLiveStatus();
  });
}

/* ------------------------------------------------------------
   CURRENTLY LIVE — Home tab
   ------------------------------------------------------------
   A band at the top of Home listing this league's coaches who are
   streaming right now. It only exists when someone is live: no
   live coaches means the container is emptied, so there's no
   header, no border, no gap — Home looks exactly as it did before
   the feature. Same LIVE_NOW set that drives the roster badges, so
   the two can never disagree.
   ------------------------------------------------------------ */
function renderLiveNow() {
  const box = document.getElementById("live-now");
  if (!box) return;

  // ROSTER holds each coach once per league, so no cross-league
  // dedupe is needed here — that's only a concern on the landing
  // page, which spans all three.
  const live = ROSTER.filter(isLive).sort((a, b) => a.team.localeCompare(b.team));

  if (live.length === 0) {
    box.innerHTML = "";
    return;
  }

  const cards = live
    .map((c) => {
      const url = safeUrl(c.twitch);
      const color = safeHex(c.color);
      return `
      <article class="live-card"${color ? ` style="--team:${color}"` : ""}>
        ${teamMarkHtml(c.team, "md")}
        <div class="live-card-text">
          <div class="live-card-coach">${esc(c.name)}</div>
          <div class="live-card-team">${esc(c.team)}</div>
        </div>
        ${
          url
            ? `<a class="live-card-btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Watch &rarr;</a>`
            : ""
        }
      </article>`;
    })
    .join("");

  box.innerHTML = `
    <div class="live-now-head">
      <span class="live-now-dot"></span>
      <h2 class="live-now-title">Currently Live on Twitch</h2>
    </div>
    <div class="live-now-grid">${cards}</div>`;
}

function renderRoster() {
  const grid = document.getElementById("roster-grid");
  if (!grid) return;

  const sorted = [...ROSTER].sort((a, b) => a.team.localeCompare(b.team));
  /* The Heisman badge goes on the card of the coached team whose
     player won it — a CPU winner gets the list highlight only. */
  const win = heismanWinner();
  const heismanEntry = win && isLeagueTeam(win.player.team) ? rosterEntryFor(win.player.team) : null;

  grid.innerHTML = sorted
    .map((c) => {
      const url = safeUrl(c.twitch);
      const color = safeHex(c.color);
      const live = isLive(c);
      return `
      <article class="roster-card${live ? " is-live" : ""}"${color ? ` style="--team:${color}"` : ""}>
        ${/* THE WHOLE CARD OPENS THE MODAL, but the card can't BE a
             button: it contains the Twitch anchor, and a link inside a
             button is invalid HTML that browsers resolve
             unpredictably. So the card stays an <article> and gets a
             full-bleed button stretched behind its contents. The
             Twitch link is raised above it in style.css, so clicking
             "Watch" still goes to Twitch and clicking anywhere else
             opens the card.

             A real <button> rather than a click handler on the
             <article>: it is focusable, it is announced, and Enter and
             Space work, all without a keydown handler. */ ""}
        <button type="button" class="r-open" data-coach="${esc(personKey(c.name))}"
                aria-label="View ${esc(c.name)} career details"></button>
        ${teamMarkHtml(c.team, "lg")}
        <div class="r-team">${esc(c.team)}</div>
        <div class="r-coach">${esc(c.name)}</div>
        ${/* Conference sits in a quiet meta line rather than
             competing with the logo up top. The LIVE badge joins it
             there so it can't shift the card's height when it
             appears mid-session. */ ""}
        <div class="r-meta">
          ${c.conference ? `<span class="r-conf">${esc(c.conference)}</span>` : ""}
          ${live ? `<span class="live-badge"><span class="live-dot"></span>LIVE</span>` : ""}
          ${heismanEntry === c
            ? `<span class="heisman-badge" title="${esc(`${win.player.name}, ${win.player.pos} — Heisman Trophy winner`)}">HEISMAN<span class="hb-name">${esc(win.player.name)}</span></span>`
            : ""}
        </div>
        ${
          url
            ? `<a class="twitch-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Watch on Twitch &rarr;</a>`
            /* No placeholder while links are still coming in — a card
               with no twitch value simply ends here. To bring the
               placeholder back, swap in:
               `<span class="no-stream">No stream linked</span>`
               (the .no-stream style is still in style.css). */
            : ""
        }
      </article>`;
    })
    .join("");
}

/* ============================================================
   COACH MODAL — the career card
   ------------------------------------------------------------
   Clicking a roster card opens a popup showing that coach's career
   against every other coach in the league: total record, points for
   and against, average margin, streak, trophies, and a row per
   opponent.

   CAREER, NOT SEASON. Every figure here spans every season the page
   has loaded (see CAREER above). That is the point of the card — a
   season card would be thin forever, and the dynasty is expected to
   run 8-10 years.

   ONLY H2H COUNTS. Points for/against, records, margins: all
   coach-vs-coach. CPU games never appear, which is consistent with
   the rest of the site but IS worth knowing before someone wonders
   why their 63-0 win over an FCS team isn't in the total.
   ============================================================ */

/* Two games is the floor for an AVERAGE. "Avg margin +13.0" off a
   single result states a typical performance inferred from a sample
   of one — true arithmetic, misleading claim.

   Counts get no floor, because they make no such claim. A record of
   1-0, a points total of 22, and a streak of W1 are each just a fact
   about what happened. Streak in particular was gated here at first
   and shouldn't have been: "W1" means "won their last game", which is
   exactly as sound after one game as after ten. */
const MIN_GAMES_FOR_AVERAGES = 2;

/* Computed on first open and kept. The whole career is derived from
   files already in memory, so this is fast, but it runs once per
   coach rather than once per render. */
let CAREER_CACHE = null;

function careerData() {
  if (CAREER_CACHE) return CAREER_CACHE;
  const ready = typeof WeekCore !== "undefined" && WeekCore.computeH2H;
  CAREER_CACHE = {
    h2h: ready ? WeekCore.computeH2H(CAREER, { coachAliases: PEOPLE_ALIASES }) : new Map(),
    achievements: ready
      ? WeekCore.computeAchievements(CAREER, { coachAliases: PEOPLE_ALIASES })
      : new Map(),
    ranks: new Map(),
  };
  if (ready) {
    /* Same carry-over as the rankings tab — a coach card in the
       preseason should still show the rank they finished on, not a
       blank where their number was. */
    const week = pollThroughWeek();
    const rows =
      week != null
        ? WeekCore.computeRankings(CAREER, { ...RANKING_OPTS, throughWeek: week })
        : [];
    rows.forEach((r) => CAREER_CACHE.ranks.set(r.key, r));
  }
  return CAREER_CACHE;
}

/* Everything the card needs for one coach, or null if the handle
   doesn't resolve. */
function coachCareerFor(name) {
  const data = careerData();
  const key = personKey(name);
  const h2h = data.h2h.get(key);
  const rank = data.ranks.get(key) || null;
  const ach = data.achievements.get(key) || null;

  const meetings = h2h
    ? h2h.opponents.reduce((all, o) => all.concat(o.meetings), [])
    : [];
  /* A sim is decided (m.played) but was never actually played coach
     vs coach, so it stays out of every stat below — PF, PA, average
     margin, streak — same as it's already kept out of h2h.wins /
     h2h.losses in computeH2H. It still shows up in the log via
     h2hRowHtml, tagged SIM; it's just not counted here. */
  const counted = meetings.filter((m) => m.played && !m.sim);

  const pf = counted.reduce((s, m) => s + m.pf, 0);
  const pa = counted.reduce((s, m) => s + m.pa, 0);
  const enoughForAverages = counted.length >= MIN_GAMES_FOR_AVERAGES;

  /* Streak walks the timeline newest-first and stops at the first
     result that breaks it. Meetings inside an opponent are already
     sorted newest-first, but ACROSS opponents they are not, so this
     re-sorts the flat list rather than trusting the grouping. */
  const chron = counted
    .slice()
    .sort((a, b) => b.year - a.year || b.sortKey - a.sortKey);
  let streak = null;
  if (chron.length) {
    const win = chron[0].win;
    let n = 0;
    for (const m of chron) {
      if (m.win !== win) break;
      n++;
    }
    streak = { win, n, label: `${win ? "W" : "L"}${n}` };
  }

  const seasons = new Set(meetings.map((m) => m.year).filter((y) => y != null));

  return {
    key,
    name: h2h ? h2h.name : String(name),
    wins: h2h ? h2h.wins : 0,
    losses: h2h ? h2h.losses : 0,
    playedGames: counted.length,
    pf,
    pa,
    avgMargin: enoughForAverages ? (pf - pa) / counted.length : null,
    streak, // a count, shown from the first game — see the note above
    seasons: seasons.size || (CAREER.length ? 1 : 0),
    opponents: h2h ? h2h.opponents : [],
    rank,
    achievements: ach && ach.any ? ach : null,
  };
}

/* Next fixture for a coach — league or CPU, whichever comes first.
   Reads the schedule directly rather than the H2H data, because the
   next game is very often against a CPU team and H2H can't see
   those. */
function nextGameFor(coach) {
  const team = SCHEDULES.find((t) => rosterKeyFor(t.team) === rosterKeyFor(coach.team));
  if (!team) return null;
  const from = currentSeasonWeek();
  const upcoming = (team.weeks || [])
    .filter((w) => Number(w.week) >= from && w.opponent && w.teamScore == null)
    .sort((a, b) => Number(a.week) - Number(b.week))[0];
  if (!upcoming) return null;
  return {
    week: Number(upcoming.week),
    opponent: upcoming.opponent,
    at: upcoming.location === "at",
    /* A departed coach's school is a CPU opponent by the time anyone
       is looking at an upcoming week, so it gets no coach name. */
    coach: isLeagueTeam(upcoming.opponent, Number(upcoming.week))
      ? coachFor(upcoming.opponent, Number(upcoming.week))
      : "",
  };
}

/* The years behind a chip. A dynasty runs 8-10 seasons, so "2
   CONFERENCE" eventually stops being the interesting half — WHEN is
   what a roster card is for. Rendered as a separate span so the count
   stays legible at a glance and the years read as the footnote they
   are.

   Empty when no year is known, rather than printing a stray
   separator — see the null note in computeAchievements. */
function achYears(list) {
  if (!list || !list.length) return "";
  return `<span class="cm-ach-yrs">${esc(list.join(", "))}</span>`;
}

function achievementsHtml(a) {
  if (!a) return ""; // no trophies -> no row at all, not an empty one
  const chips = [];
  if (a.natTitles)
    chips.push(
      `<span class="cm-ach cm-ach-nat">${"&#9733;".repeat(Math.min(a.natTitles, 5))} ${
        a.natTitles
      } NATTY${achYears(a.titleYears)}</span>`
    );
  if (a.confTitles)
    chips.push(
      `<span class="cm-ach cm-ach-conf">${"&#9733;".repeat(Math.min(a.confTitles, 5))} ${
        a.confTitles
      } CONFERENCE${achYears(a.confYears)}</span>`
    );
  if (a.cfpAppearances)
    chips.push(
      `<span class="cm-ach cm-ach-cfp">${a.cfpAppearances} CFP APPS${achYears(a.cfpYears)}</span>`
    );
  return `<div class="cm-achievements">${chips.join("")}</div>`;
}

/* A stat tile. `tone` colours the figure; null values render an em
   dash in muted text and the tile keeps its slot, so the grid never
   reflows between one coach and the next. */
function statTile(label, value, tone) {
  const empty = value == null || value === "";
  return `
    <div class="cm-stat">
      <span class="cm-stat-label">${esc(label)}</span>
      <span class="cm-stat-value${empty ? " is-empty" : tone ? " " + tone : ""}">${
        empty ? "&ndash;" : esc(value)
      }</span>
    </div>`;
}

/* PF / PA read as either season-long totals or per-game averages.
   One mode drives both tiles — comparing a total against an average
   is meaningless, so they are never split. The choice is remembered
   for the session so a reader who thinks in averages doesn't have to
   re-set it on every card they open. */
let PF_PA_MODE = "total"; // "total" | "avg"

/* Each tile is its own button so either one flips the pair, and both
   carry aria-pressed for the same reason: to a screen reader they are
   two controls reporting one state. */
function pfPaTileHtml(which, c) {
  const avg = PF_PA_MODE === "avg";
  const raw = which === "pf" ? c.pf : c.pa;
  /* Same floor as avg margin: one game is a result, not an average.
     Totals have no such threshold — a single game's points ARE the
     total. */
  const enough = c.playedGames >= MIN_GAMES_FOR_AVERAGES;
  let value = null;
  if (c.playedGames && (!avg || enough)) {
    value = avg ? (raw / c.playedGames).toFixed(1) : raw.toLocaleString();
  }
  const empty = value == null;
  const label = `${avg ? "Avg" : "Total"} ${which.toUpperCase()}`;
  return `
    <button type="button" class="cm-stat cm-stat-toggle" data-stat-toggle="${which}"
            aria-pressed="${avg}"
            title="Show ${avg ? "totals" : "per-game averages"}">
      <span class="cm-stat-label">${esc(label)}<span class="cm-stat-swap" aria-hidden="true">&#8646;</span></span>
      <span class="cm-stat-value${empty ? " is-empty" : ""}">${
        empty ? "&ndash;" : esc(value)
      }</span>
    </button>`;
}

/* Swaps the two tiles in place rather than re-rendering the card:
   the modal scroll position and any open focus stay exactly where
   the reader left them. */
function refreshPfPaTiles() {
  const body = document.getElementById("coach-modal-body");
  if (!body || !MODAL_OPENER_KEY) return;
  const coach = ROSTER.find((r) => personKey(r.name) === MODAL_OPENER_KEY);
  if (!coach) return;
  const c = coachCareerFor(coach.name);
  ["pf", "pa"].forEach((which) => {
    const el = body.querySelector(`[data-stat-toggle="${which}"]`);
    if (el) el.outerHTML = pfPaTileHtml(which, c);
  });
}

function h2hRowHtml(o) {
  const last = o.meetings.find((m) => m.played);
  const next = o.meetings.filter((m) => !m.played).sort((a, b) => a.sortKey - b.sortKey)[0];

  /* A year is shown on anything that ISN'T from the season being
     played. "Wk 5" on its own reads as this season, so an old result
     without a year is actively misleading — and on a career card most
     rows eventually are old. Tying it to the current season rather
     than to "does this pairing have more than one meeting" keeps a
     single historic meeting labelled correctly too. */
  const thisYear = SEASON.year ?? null;
  const stamp = (m) =>
    m.year != null && thisYear != null && m.year !== thisYear
      ? ` &rsquo;${String(m.year).slice(-2)}`
      : "";

  let right = "";
  if (last) {
    const cls = last.win ? "win" : "loss";
    const when =
      last.phase === "postseason"
        ? `${esc(last.label)}${stamp(last)}`
        : `Wk ${last.week}${stamp(last)}`;
    right = `<span class="cm-res ${cls}">${last.win ? "W" : "L"} ${last.pf}&ndash;${
      last.pa
    }</span> <span class="cm-when">${when}</span>${
      last.sim ? ' <span class="cm-sim">SIM</span>' : ""
    }`;
  } else if (next) {
    right = `<span class="cm-when">Wk ${next.week}${stamp(next)} &middot; ${
      next.home ? "vs" : "at"
    }</span>`;
  }

  return `
    <li class="cm-row">
      ${teamMarkHtml(o.meetings[0] ? o.meetings[0].oppTeam : o.name, "sm")}
      <span class="cm-row-text">
        <span class="cm-row-team">${esc(o.meetings[0] ? o.meetings[0].oppTeam : "")}</span>
        <span class="cm-row-coach">${esc(o.name)}</span>
      </span>
      <span class="cm-rec${o.played ? "" : " is-empty"}">${o.wins}&ndash;${o.losses}</span>
      <span class="cm-row-right">${right}</span>
    </li>`;
}

/* ------------------------------------------------------------
   THE L5 SECTION — the same card, opened from the poll
   ------------------------------------------------------------
   The roster card answers "who is this coach". The poll card answers
   "why is this coach ranked here", and those want different lower
   halves: a career H2H list says nothing about a number computed
   from five games, and "next game" is not evidence.

   So the top half — identity, trophies, stat tiles — is shared
   verbatim, and only the list below it swaps. One card, two
   sections; not two cards that have to be kept in sync.

   Rows are newest first, which is the order computeRankings already
   returns the window in. Do not re-sort here: the engine's ordering
   (year, then sortKey) is what puts a title game after week 15, and
   a naive sort on week would undo that. */
function powerGameRowHtml(g) {
  /* A year is shown on anything that isn't from the season being
     played. The window spans seasons by design, so an unstamped
     "Wk 5" from two years ago is exactly the misreading this
     prevents — and in a preseason the whole window is last year's,
     which is when an unstamped row is most misleading of all.

     THE FULL YEAR, LEADING. This used to trail as "Wk 5 '26", which
     reads as part of the week at a glance and asks the eye to expand
     an apostrophe into a season. "2026 Wk 5" sorts the way it reads
     and can't be mistaken for a 2027 game. The H2H rows on the other
     half of this card still use the short trailing form; they are a
     career list where every row is a different year, not a window
     that straddles one boundary. */
  const thisYear = SEASON.year ?? null;
  const stamp =
    g.year != null && thisYear != null && g.year !== thisYear ? `${g.year} ` : "";
  const when =
    g.phase === "postseason" ? `${stamp}${esc(g.label)}` : `${stamp}Wk ${g.week}`;

  /* Neutral sites are neither home nor away, and calling a title game
     "at" its opponent would misdescribe it — the same distinction the
     road-win bonus makes, so the label and the scoring agree. */
  const site = g.neutral ? "vs" : g.home ? "vs" : "at";

  const pts = `${g.contribution > 0 ? "+" : ""}${g.contribution.toFixed(1)}`;

  return `
    <li class="cm-row">
      ${teamMarkHtml(g.oppTeam, "sm")}
      <span class="cm-row-text">
        <span class="cm-row-team">${site} ${esc(g.oppTeam)}</span>
        <span class="cm-row-coach">${esc(g.oppCoach || "CPU")}${
          g.oppRanked ? ` <span class="cm-opprank">#${g.oppRank}</span>` : ""
        }</span>
      </span>
      <span class="cm-row-right">
        <span class="cm-res ${g.win ? "win" : "loss"}">${g.win ? "W" : "L"} ${g.pf}&ndash;${g.pa}</span>
        <span class="cm-when">${when}</span>
      </span>
      <span class="cm-pts ${g.contribution >= 0 ? "win" : "loss"}">${pts}</span>
    </li>`;
}

function powerWindowHtml(c) {
  const games = c.rank && Array.isArray(c.rank.windowGames) ? c.rank.windowGames : [];
  if (!games.length) {
    return `<li class="cm-empty">No scoring games yet &mdash; this coach isn&rsquo;t in the poll.</li>`;
  }

  /* The total is printed rather than implied. Every row's number is
     that game's exact share of the score (see windowGames in
     week-core.js), so the column adds up to this figure — showing it
     is what makes the column checkable instead of decorative. */
  const total = c.rank.powerScore;
  return (
    games.map(powerGameRowHtml).join("") +
    `<li class="cm-row cm-total">
      <span class="cm-row-text"><span class="cm-row-team">Power score</span></span>
      <span class="cm-pts">${total.toFixed(1)}</span>
    </li>`
  );
}

/* `view` picks the lower half: "roster" (career head-to-head, the
   card as opened from a roster tile) or "power" (the L5 window, as
   opened from a name in the poll). Anything else falls back to
   roster, so a bad handle degrades to the original card. */
function coachModalHtml(coach, view) {
  const c = coachCareerFor(coach.name);
  const url = safeUrl(coach.twitch);
  const live = isLive(coach);
  const next = nextGameFor(coach);
  const margin =
    c.avgMargin == null
      ? null
      : `${c.avgMargin > 0 ? "+" : ""}${c.avgMargin.toFixed(1)}`;

  const rows = c.opponents.length
    ? c.opponents.map(h2hRowHtml).join("")
    : `<li class="cm-empty">No head-to-head matchups, played or scheduled &mdash; ${esc(
        coach.team
      )} plays a full CPU slate.</li>`;

  return `
    <div class="cm-head">
      ${teamMarkHtml(coach.team, "lg")}
      <div class="cm-id">
        <h2 class="cm-team" id="cm-title">${esc(coach.team)}</h2>
        <p class="cm-coach">${esc(coach.name)}</p>
      </div>
      <div class="cm-head-meta">
        ${coach.conference ? `<span class="r-conf">${esc(coach.conference)}</span>` : ""}
        ${live ? `<span class="live-badge"><span class="live-dot"></span>LIVE</span>` : ""}
        <button type="button" class="cm-close" aria-label="Close">&times;</button>
      </div>
    </div>
    ${achievementsHtml(c.achievements)}
    <div class="cm-stats">
      ${statTile("Career H2H", `${c.wins}-${c.losses}`)}
      ${statTile("Power rank", c.rank ? `#${c.rank.rank}` : null, "gold")}
      ${statTile("Avg margin", margin, c.avgMargin > 0 ? "win" : c.avgMargin < 0 ? "loss" : "")}
      ${statTile("Streak", c.streak ? c.streak.label : null, c.streak && c.streak.win ? "win" : "loss")}
      ${pfPaTileHtml("pf", c)}
      ${pfPaTileHtml("pa", c)}
      ${statTile("L5", c.rank ? c.rank.l5 : null)}
      ${statTile("Seasons", c.seasons || null)}
    </div>
    ${
      view === "power"
        ? `<h3 class="cm-section">Last 5 &mdash; games scoring the poll</h3>
           <ul class="cm-list">${powerWindowHtml(c)}</ul>`
        : `<h3 class="cm-section">Head-to-head</h3>
           <ul class="cm-list">${rows}</ul>`
    }
    <div class="cm-foot">
      <span class="cm-next">${
        next
          ? `Next: ${next.at ? "at" : "vs"} ${esc(next.opponent)}${
              next.coach ? ` (${esc(next.coach)})` : " (CPU)"
            } &mdash; Week ${next.week}`
          : "No games remaining"
      }</span>
      ${
        url
          ? /* Same .twitch-link the roster cards use — one button, one
               rule. It briefly had its own .cm-twitch style here, which
               was a quieter text link; two treatments of the same
               action is exactly the drift worth avoiding. The card-only
               layout bits live under `.roster-card .twitch-link`, so
               nothing leaks in the other direction. */
            `<a class="twitch-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Watch on Twitch &rarr;</a>`
          : ""
      }
      <a class="link-btn cm-history" href="#history?coach=${esc(encodeURIComponent(personKey(coach.name)))}">Full game log &rarr;</a>
    </div>`;
}

/* The element that had focus when the modal opened, so it can be
   given back on close. <dialog> restores focus itself, but the roster
   re-renders on every live-status refresh, so the original node may
   no longer be in the document by then — this re-finds it by key. */
let MODAL_OPENER_KEY = null;
/* Which control class to hand focus back to. The poll and the roster
   both carry a button per coach, so the key alone is ambiguous —
   restoring focus to the roster's copy after opening from the poll
   would scroll the reader into a tab they never left. */
let MODAL_OPENER_CLASS = "r-open";

function openCoachModal(key, { updateHash = true, view = "roster" } = {}) {
  const dlg = document.getElementById("coach-modal");
  const body = document.getElementById("coach-modal-body");
  if (!dlg || !body) return;

  const coach = ROSTER.find((c) => personKey(c.name) === key);
  if (!coach) return;

  const color = safeHex(coach.color);
  dlg.style.setProperty("--team", color || "var(--gold)");
  body.innerHTML = coachModalHtml(coach, view);
  MODAL_OPENER_KEY = key;
  MODAL_OPENER_CLASS = view === "power" ? "p-open" : "r-open";

  if (!dlg.open) dlg.showModal();
  if (updateHash) history.replaceState(null, "", `#roster/coach/${key}`);
}

function closeCoachModal() {
  const dlg = document.getElementById("coach-modal");
  if (dlg && dlg.open) dlg.close();
}

function setupCoachModal() {
  const dlg = document.getElementById("coach-modal");
  if (!dlg) return;

  /* Delegated, because renderRoster() replaces every card whenever
     live status refreshes — a listener bound to a card would be
     thrown away with it. */
  document.addEventListener("click", (e) => {
    if (!e.target.closest) return;

    const btn = e.target.closest(".r-open");
    if (btn) {
      openCoachModal(btn.dataset.coach);
      return;
    }

    /* The poll opens the same card with the L5 window instead of the
       H2H list, and deliberately does NOT write a hash. The roster
       card's `#roster/coach/<key>` is a deep link INTO the roster
       tab; writing it from the poll would rewrite the hash to
       "#roster" on close and bounce the reader out of the tab they
       were reading. The poll card is a detail view, not a location. */
    const nameBtn = e.target.closest(".p-open");
    if (nameBtn) {
      openCoachModal(nameBtn.dataset.coach, { updateHash: false, view: "power" });
    }
  });

  dlg.addEventListener("click", (e) => {
    /* A click on the backdrop registers as a click on the dialog
       itself, never on its contents — which is why the body sits in a
       wrapper div. Without the wrapper every click would close it. */
    if (e.target === dlg) closeCoachModal();
    if (!e.target.closest) return;
    if (e.target.closest(".cm-close")) closeCoachModal();

    /* PF/PA total <-> average. The tiles are swapped out by the
       refresh, so focus is put back on the equivalent control by
       name — otherwise a keyboard reader is dropped to the top of
       the dialog every time they flip it. */
    const swap = e.target.closest("[data-stat-toggle]");
    if (swap) {
      const which = swap.dataset.statToggle;
      PF_PA_MODE = PF_PA_MODE === "avg" ? "total" : "avg";
      refreshPfPaTiles();
      const back = dlg.querySelector(`[data-stat-toggle="${which}"]`);
      if (back) back.focus();
    }
  });

  dlg.addEventListener("close", () => {
    if (location.hash.indexOf("#roster/coach/") === 0) {
      history.replaceState(null, "", "#roster");
    }
    /* Found by scanning rather than by building a selector: a coach
       handle is arbitrary text, and interpolating it into a selector
       would need CSS.escape — which throws if the key contains a
       quote and doesn't exist at all in some environments. A failure
       here would abort the rest of this handler and strand the hash,
       so it uses no selector parsing. */
    let back = null;
    if (MODAL_OPENER_KEY) {
      document.querySelectorAll("." + MODAL_OPENER_CLASS).forEach((b) => {
        if (b.dataset.coach === MODAL_OPENER_KEY) back = b;
      });
    }
    if (back) back.focus();
    MODAL_OPENER_KEY = null;
  });
}

/* ------------------------------------------------------------
   SCHEDULE TAB — Weekly / By Team
   ------------------------------------------------------------ */
function setupScheduleToggle() {
  document.querySelectorAll(".sched-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.schedView;
      document.querySelectorAll(".sched-toggle-btn")
        .forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".sched-view")
        .forEach((v) => v.classList.toggle("active", v.id === `sched-${target}`));
    });
  });
}

function populateWeekSelect() {
  const sel = document.getElementById("week-select");
  if (!sel) return;

  /* 0-19. The four bowl weeks are pickable because coached teams now
     have schedule rows in them — a playoff or bowl game is on the
     coach's own schedule, so the week has something to show. */
  sel.innerHTML = Array.from(
    { length: FINAL_WEEK + 1 },
    (_, w) => `<option value="${w}">${esc(weekLabel(w))}</option>`
  ).join("");

  // Open on the week the league is actually playing, not a fixed week 1.
  /* Opens on the week the league is playing. Preseason opens on week
     0 (nothing has happened) and the offseason on the last bowl week
     (everything has) — which is exactly what seasonIndex() encodes,
     so the picker doesn't restate the rule. */
  sel.value = String(currentSeasonWeek());
  sel.addEventListener("change", renderWeeklyGames);
}

function populateTeamSelect() {
  const sel = document.getElementById("team-select");
  if (!sel) return;
  const sorted = [...SCHEDULES].sort((a, b) => a.team.localeCompare(b.team));
  sel.innerHTML = sorted
    .map((t) => `<option value="${esc(t.team)}">${esc(t.team)}</option>`)
    .join("");
  sel.addEventListener("change", renderTeamSchedule);
}

function renderWeeklyGames() {
  const container = document.getElementById("weekly-games");
  const weekSel = document.getElementById("week-select");
  if (!container || !weekSel) return;

  const week = Number(weekSel.value);
  const { rows, offRows } = buildWeekGames(week);

  const gamesHtml =
    rows
      .map((g) => {
        const awayWon = g.played && g.awayScore > g.homeScore;
        const homeWon = g.played && g.homeScore > g.awayScore;
        return `
    <div class="week-game-row ${g.league ? "is-league" : ""}">
      <div class="wg-teams">
        <span class="wg-team${awayWon ? " won" : g.played ? " lost" : ""}">${rankBadgeHtml(g.away, badgeWeekFor(g.played, week))}${esc(g.away)}</span>
        ${g.played ? `<span class="wg-score${awayWon ? " won" : " lost"}">${esc(g.awayScore)}</span>` : ""}
        <span class="wg-at">&#64;</span>
        <span class="wg-team${homeWon ? " won" : g.played ? " lost" : ""}">${rankBadgeHtml(g.home, badgeWeekFor(g.played, week))}${esc(g.home)}</span>
        ${g.played ? `<span class="wg-score${homeWon ? " won" : " lost"}">${esc(g.homeScore)}</span>` : ""}
      </div>
      <div class="wg-meta">
        ${g.played ? '<span class="wg-final-tag">Final</span>' : ""}
        ${g.league ? '<span class="wg-league-tag">League Game</span>' : ""}
        <span class="wg-stadium">${esc(g.stadium || "")}</span>
      </div>
    </div>`;
      })
      .join("") || '<p class="sched-empty">No games recorded for this week yet.</p>';

  const offHtml = offRows.length
    ? `
    <div class="sched-off-block">
      <span class="sched-off-label">Off this week</span>
      <div class="sched-off-list">
        ${offRows
          .map((o) => `<span class="sched-off-chip">${esc(o.team)} <i>${esc(o.note)}</i></span>`)
          .join("")}
      </div>
    </div>`
    : "";

  container.innerHTML = gamesHtml + offHtml;
}

function renderTeamSchedule() {
  const container = document.getElementById("team-schedule");
  const teamSel = document.getElementById("team-select");
  if (!container || !teamSel) return;

  const team = SCHEDULES.find((t) => t.team === teamSel.value);
  if (!team) {
    container.innerHTML = '<p class="sched-empty">Schedule not yet available for this team.</p>';
    return;
  }

  const coach = coachFor(team.team);
  let wins = 0;
  let losses = 0;

  const rowsHtml = team.weeks
    .map((w) => {
      if (!w.opponent) {
        return `
        <div class="team-sched-row is-note">
          <span class="tsr-week">${esc(weekNum(w.week))}</span>
          <span class="tsr-note">${esc(w.note)}</span>
        </div>`;
      }

      /* As of THIS week — a coach who left after week 4 was a real
         opponent in weeks 0-4 and is CPU from week 5 on, so the rows
         above and below the departure read differently on purpose. */
      const isLeague = isLeagueTeam(w.opponent, Number(w.week));
      const oppCoach = isLeague ? coachFor(w.opponent, Number(w.week)) : "";
      const played = w.teamScore != null && w.opponentScore != null;

      let resultCls = "";
      let resultLetter = "";
      if (played) {
        if (w.teamScore > w.opponentScore) { resultCls = "win"; resultLetter = "W"; wins++; }
        else if (w.teamScore < w.opponentScore) { resultCls = "loss"; resultLetter = "L"; losses++; }
        else { resultCls = "tie"; resultLetter = "T"; }
      }

      /* No week is "current" between seasons — highlighting the last
         bowl week all offseason would read as a game about to be
         played rather than one long finished. */
      const isCurrent = !isBetweenSeasons() && w.week === SEASON.currentWeek;

      /* A neutral-site game has no home team, so "AT" would be a
         claim about a stadium neither side owns. The score still
         reads from this team's perspective either way — only the
         two letters change. */
      const loc = w.neutral ? "VS" : w.location === "vs" ? "VS" : "AT";

      return `
        <div class="team-sched-row${isCurrent ? " is-current" : ""}${w.round ? " is-postseason" : ""}">
          <span class="tsr-week">${esc(w.title || weekNum(w.week))}</span>
          <span class="tsr-loc">${loc}</span>
          <span class="tsr-opp">
            <span class="tsr-opp-name">${rankBadgeHtml(w.opponent, badgeWeekFor(played, w.week))}${esc(w.opponent)}</span>
            ${
              isLeague
                ? `<span class="wg-league-tag">League${
                    oppCoach
                      /* Coach name is split out so narrow screens can drop
                         just that part and keep the League tag itself. */
                      ? `<span class="lt-coach"> &middot; ${esc(oppCoach)}</span>`
                      : ""
                  }</span>`
                : ""
            }
          </span>
          <span class="tsr-stadium">${esc(w.stadium || "")}</span>
          ${
            played
              /* The W/L sits INSIDE .tsr-score rather than in its own
                 grid cell — the row is a fixed 5-column grid, so a
                 sixth child would wrap onto a new line. Nesting it
                 also means it inherits the win/loss colour from the
                 parent automatically, so the letter and the score can
                 never end up different colours. */
              ? `<span class="tsr-score ${resultCls}">` +
                `<span class="tsr-wl">${resultLetter}</span>` +
                `${esc(w.teamScore)}&ndash;${esc(w.opponentScore)}</span>`
              : `<span class="tsr-score pending">&mdash;</span>`
          }
        </div>`;
    })
    .join("");

  const recordText = wins + losses > 0 ? `${wins}-${losses}` : "";

  const teamColor = colorFor(team.team);

  container.innerHTML = `
    ${/* Grouped into mark / text / record so the header can reflow to a
         two-line stack on narrow screens instead of wrapping raggedly.
         Only the selected team gets a mark — opponents stay text, since
         covering every CPU school would mean sourcing 90+ logos
         including EA's fictional FCS teams. */ ""}
    <div class="team-sched-head"${teamColor ? ` style="--team:${teamColor}"` : ""}>
      ${teamMarkHtml(team.team, "xl")}
      <div class="tsh-text">
        <span class="team-sched-name">${rankBadgeHtml(team.team, currentPollWeek())}${esc(team.team)}</span>
        <span class="tsh-meta">
          <span class="team-sched-conf">${esc(team.conference)}</span>
          ${coach ? `<span class="team-sched-coach">${esc(coach)}</span>` : ""}
        </span>
      </div>
      ${recordText ? `<span class="team-sched-record">${esc(recordText)}</span>` : ""}
    </div>
    <div class="team-sched-rows">${rowsHtml}</div>`;
}

function initSchedule() {
  /* A league with no schedule at all is a different situation from a
     week with no games in it. Without this, both the Weekly and By
     Team views would render an empty dropdown next to a vague "no
     games" line, which reads like a bug rather than "we haven't
     transcribed the screenshots yet". */
  if (!SCHEDULES.length) {
    const panel = document.getElementById("schedule");
    if (panel) {
      const toggle = panel.querySelector(".sched-toggle");
      const weekly = document.getElementById("sched-weekly");
      const byTeam = document.getElementById("sched-team");
      if (toggle) toggle.hidden = true;
      if (byTeam) byTeam.hidden = true;
      if (weekly) {
        weekly.innerHTML =
          '<p class="sched-empty">No schedule posted yet. Once coaches share their ' +
          'in-game schedule screenshots, every week and matchup shows up here.</p>';
      }
    }
    return;
  }

  setupScheduleToggle();
  populateWeekSelect();
  populateTeamSelect();
  renderWeeklyGames();
  renderTeamSchedule();
}

/* ------------------------------------------------------------
   TICKER — live content, not decoration
   Builds its segments from the data files so it always says
   something true. Preseason it chases missing schedules; in
   season it carries the latest finals and what's up next.
   The list is emitted twice because the scroll animation
   translates by -50% for a seamless loop.
   ------------------------------------------------------------ */
/* Each segment is { html } (already escaped) plus an optional `lead`
   flag for the gold league name. Building html here — rather than
   plain strings escaped in renderTicker — lets a current-week result
   wrap its winning team in <span class="ts-win"> for the green
   highlight. */
function tickerSegments() {
  const seg = (text) => ({ html: esc(String(text).toUpperCase()) });
  const segs = [
    { html: esc(`${INFO.name} · ${INFO.tag}`.toUpperCase()), lead: true },
  ];

  if (isPreseason()) {
    const missing = ROSTER.filter(
      (c) => !SCHEDULES.some((t) => rosterKeyFor(t.team) === rosterKeyFor(c.team))
    );

    segs.push(seg(`${SCHEDULES.length} of ${ROSTER.length} schedules in`));

    if (missing.length) {
      segs.push(seg(`Still needed: ${missing.map((c) => c.team).join(", ")}`));
    } else {
      segs.push(seg("ALL SCHEDULES IN — READY FOR WEEK 0"));
    }
    segs.push(seg(`${ROSTER.length} coaches signed up`));
    return segs;
  }

  /* seasonIndex(), not SEASON.currentWeek — in the offseason this has
     to be a number for the loop below, and it has to be FINAL_WEEK so
     the ticker carries the bowl results rather than stopping at the
     regular season. */
  const week = currentSeasonWeek();
  segs.push(seg(isOffseason() ? SEASON.statusLine || "OFFSEASON" : weekLabel(week)));

  // Latest finals, league games first.
  const finals = [];
  for (let w = 0; w <= week; w++) {
    buildWeekGames(w).rows.forEach((g) => { if (g.played) finals.push({ ...g, week: w }); });
  }
  finals.sort((a, b) => (b.week - a.week) || (b.league - a.league));
  finals.slice(0, 4).forEach((g) => {
    const awayWon = g.awayScore > g.homeScore;
    const [wT, wS, lT, lS] = awayWon
      ? [g.away, g.awayScore, g.home, g.homeScore]
      : [g.home, g.homeScore, g.away, g.awayScore];

    // Highlight the winning team, but only for the current week.
    if (g.week === week) {
      segs.push({
        html:
          `<span class="ts-win">${esc(`${wT} ${wS}`.toUpperCase())}</span>` +
          esc(`, ${lT} ${lS}`.toUpperCase()),
      });
    } else {
      segs.push(seg(`${wT} ${wS}, ${lT} ${lS}`));
    }
  });

  // Still to play this week, league games only.
  const upcoming = buildWeekGames(week).rows.filter((g) => !g.played && g.league);
  upcoming.slice(0, 3).forEach((g) => {
    segs.push(seg(`Up next: ${g.away} at ${g.home}`));
  });

  if (finals.length === 0 && upcoming.length === 0) {
    segs.push(seg("NO TRACKED GAMES THIS WEEK"));
  }
  return segs;
}

/* The loop animates the track by -50%, so the track must be exactly
   two identical halves and each half must be at least as wide as the
   viewport — otherwise the content runs out mid-scroll and you see a
   gap before it wraps. Short segment lists get repeated until one
   half fills the screen. */
function renderTicker() {
  const track = document.getElementById("ticker-track");
  if (!track) return;

  const segs = tickerSegments();
  if (!segs.length) return;

  // The league name leads every repetition and is the only gold
  // segment. Keyed by class, not :first-child, or the gold would
  // appear once across the whole track and visibly jump on wrap.
  // Each segment carries its own pre-escaped html (see tickerSegments).
  const oneCopy = segs
    .map((s) => `<span${s.lead ? ' class="ts-lead"' : ""}>${s.html}</span>`)
    .join("");

  track.innerHTML = oneCopy;

  /* Under prefers-reduced-motion the CSS turns the band into a real
     horizontal scroll container instead of a loop. A scroll container
     showing the two identical halves the -50% animation needs would
     read as the news repeating itself, so in that mode we render one
     copy, skip the fill-the-viewport padding, and leave the duration
     alone — there's no animation to time. */
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    /* A scroll container with no focusable children isn't reachable
       by keyboard in every engine, so the band itself becomes a stop.

       The markup carries aria-hidden because the looping track is the
       same content twice and every fact in it is already on the page
       below. Neither is true here — this is a single copy and it is
       the only way a keyboard user reaches it — and a focusable
       descendant of an aria-hidden node is a violation besides. So
       the hint comes off in exactly this mode. */
    const band = track.parentElement;
    if (band) {
      band.removeAttribute("aria-hidden");
      band.tabIndex = 0;
      band.setAttribute("role", "region");
      band.setAttribute("aria-label", "League ticker");
    }
    return;
  }

  const viewport = track.parentElement?.clientWidth || 0;
  let half = oneCopy;
  let guard = 0;
  // Grow one half until it covers the viewport (cap the loop so a
  // zero-width measurement can't spin forever).
  while (track.scrollWidth < viewport && guard < 12) {
    half += oneCopy;
    track.innerHTML = half;
    guard++;
  }

  const halfWidth = track.scrollWidth;
  track.innerHTML = half + half; // two identical halves -> seamless -50%

  // Constant speed regardless of how much content there is.
  const PX_PER_SEC = 55;
  track.style.animationDuration = `${Math.max(12, halfWidth / PX_PER_SEC)}s`;
}

/* ------------------------------------------------------------
   FOOTER — live status bar
   Every segment is computed from the data files, so it stays
   accurate on its own as schedules come in and weeks advance.
   ------------------------------------------------------------ */
function renderFooter() {
  const statusEl = document.getElementById("footer-status");
  const linksEl = document.getElementById("footer-links");

  if (statusEl) {
    // Just the dynasty you're in and the current week.
    const phase = isPreseason()
      ? "PRESEASON"
      : isOffseason()
      ? "OFFSEASON"
      : weekLabel(SEASON.currentWeek).toUpperCase();

    const segs = [INFO.name.toUpperCase()];
    if (INFO.tag) segs.push(INFO.tag.toUpperCase());
    segs.push(phase);

    statusEl.innerHTML = segs
      .map((seg) => `<span class="fs-seg">${esc(seg)}</span>`)
      .join('<span class="fs-sep">&middot;</span>');
  }

  if (linksEl) {
    // Only links with a real URL render — empty slots stay invisible.
    const links = (INFO.links || {});
    const items = [
      { label: "Discord", url: safeUrl(links.discord) },
      { label: "Rules", url: safeUrl(links.rules) },
      /* Vacation Tracker. Same on every league, so it's a literal
         here rather than per-league data — and now that it lives on
         the site rather than in a Google Form, it's an internal link
         resolved from the site root the same way the admin link
         below is. One page serves all three dynasties on purpose: a
         vacation is a fact about a person, not about a league. */
      { label: "Vacation Tracker", url: `${siteRoot()}vacation/`, internal: true },
      /* Commissioner sign-in. Always shown, on every league — it's a
         login wall, not a back door, so a coach clicking it just
         finds a box they have no code for. Not run through safeUrl()
         because that only accepts absolute http(s) URLs and this is
         a relative path within the site, written here as a literal
         rather than taken from data.

         Root-relative, not "../admin/" — a literal "../" only reaches
         /admin/ from a page one level deep (/3star/). From a page two
         levels deep (/3star/pickem/) it resolves to /3star/admin/ and
         404s. siteRoot() finds the actual site root at any depth, the
         same way renderLeagueSwitch() locates the sibling leagues. */
      { label: "Commissioner tools", url: `${siteRoot()}admin/`, internal: true },
    ].filter((l) => l.url);

    linksEl.innerHTML = items
      .map((l) =>
        l.internal
          ? `<a href="${esc(l.url)}">${esc(l.label)}</a>`
          : `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`
      )
      .join('<span class="fs-sep">&middot;</span>');
  }
}

/* ============================================================
   HISTORY TAB — search every game and every poll, all seasons
   ------------------------------------------------------------
   The data comes from history-core.js, which flattens CAREER (the
   archives plus the live season) into one list of played games and
   one list of poll rows. Everything below is display and filtering.

   Built lazily, the first time the tab is opened: nothing on the
   other tabs depends on it, and it would otherwise walk every week of
   every season on every page load.

   FILTER STATE LIVES IN THE HASH — "#history?coach=alex&opp=wade" —
   so a search can be dropped into Discord and opens to the same
   results. Written with history.replaceState, which doesn't fire
   hashchange, so typing in the search box doesn't re-route the page.
   ------------------------------------------------------------ */
let HISTORY_DATA = null;

const HIST_DEFAULTS = {
  view: "games",
  // games
  season: "", coach: "", team: "", opp: "", type: "", result: "", ranked: "", q: "", sort: "new",
  // polls
  pseason: "", pweek: "", pteam: "", pcoach: "", pcoached: "",
};
let HIST_STATE = { ...HIST_DEFAULTS };
let HIST_READY = false;
const HIST_PAGE = 100;
let HIST_LIMIT = HIST_PAGE;

function historyData() {
  if (HISTORY_DATA) return HISTORY_DATA;
  HISTORY_DATA =
    typeof HistoryCore !== "undefined" && typeof WeekCore !== "undefined"
      ? HistoryCore.buildHistory(CAREER, {
          coachKey: typeof personKey === "function" ? personKey : undefined,
        })
      : { games: [], polls: [], seasons: [], coaches: [], teams: [] };
  return HISTORY_DATA;
}

const HIST_TYPES = [
  ["", "All games"],
  ["regular", "Regular season"],
  ["post", "Postseason (all)"],
  ["ccg", "Conference championships"],
  ["cfp", "College Football Playoff"],
  ["bowl", "Bowl games"],
];

function histPollWeekLabel(w, kind) {
  const base = w > REGULAR_FINAL_WEEK ? `Bowl Week ${w - REGULAR_FINAL_WEEK}` : `Week ${w}`;
  return kind === "cfp" ? `${base} · CFP` : base;
}

function histOptions(list, selected) {
  return list
    .map(([v, label]) => `<option value="${esc(v)}"${String(v) === String(selected) ? " selected" : ""}>${esc(label)}</option>`)
    .join("");
}

function histTeamOptions(h, selected, anyLabel) {
  const coached = h.teams.filter((t) => t.coached);
  const other = h.teams.filter((t) => !t.coached);
  const opt = (t) => `<option value="${esc(t.key)}"${t.key === selected ? " selected" : ""}>${esc(t.name)}</option>`;
  return `<option value="">${esc(anyLabel)}</option>
    ${coached.length ? `<optgroup label="Coached teams">${coached.map(opt).join("")}</optgroup>` : ""}
    ${other.length ? `<optgroup label="CPU teams">${other.map(opt).join("")}</optgroup>` : ""}`;
}

function histCoachOptions(h, selected, anyLabel) {
  return histOptions([["", anyLabel], ...h.coaches.map((c) => [c.key, c.name])], selected);
}

/* ---------- shell: toggle + both control sets, built once ---------- */
function renderHistoryShell() {
  const root = document.getElementById("history-root");
  if (!root) return;
  const h = historyData();

  if (!h.games.length && !h.polls.length) {
    root.innerHTML = `<p class="sched-empty">No results recorded yet &mdash; history fills in as games are played.</p>`;
    return;
  }

  const seasonsDesc = [...h.seasons].reverse();
  const seasonOpts = [["", "All seasons"], ...seasonsDesc.map((y) => [y, String(y)])];

  root.innerHTML = `
    <div class="sched-toggle hist-toggle" role="tablist" aria-label="History view">
      <button type="button" class="sched-toggle-btn" data-hist-view="games">Games</button>
      <button type="button" class="sched-toggle-btn" data-hist-view="polls">Polls</button>
    </div>

    <form class="hist-controls" id="hist-games-controls" data-hist-panel="games" autocomplete="off">
      <label class="hist-field hist-search">
        <span>Search</span>
        <input type="search" name="q" placeholder="Team, coach, bowl&hellip;" enterkeyhint="search">
      </label>
      <label class="hist-field"><span>Season</span>
        <select name="season">${histOptions(seasonOpts, "")}</select></label>
      <label class="hist-field"><span>Coach</span>
        <select name="coach">${histCoachOptions(h, "", "Any coach")}</select></label>
      <label class="hist-field"><span>Opponent</span>
        <select name="opp">
          <option value="">Anyone</option>
          <option value="coach">Any coach (H2H)</option>
          <option value="cpu">CPU teams</option>
          <optgroup label="Specific coach">${h.coaches
            .map((c) => `<option value="${esc(c.key)}">${esc(c.name)}</option>`)
            .join("")}</optgroup>
        </select></label>
      <label class="hist-field"><span>Team</span>
        <select name="team">${histTeamOptions(h, "", "Any team")}</select></label>
      <label class="hist-field"><span>Game type</span>
        <select name="type">${histOptions(HIST_TYPES, "")}</select></label>
      <label class="hist-field"><span>Result</span>
        <select name="result">${histOptions([["", "Any"], ["w", "Wins"], ["l", "Losses"]], "")}</select></label>
      <label class="hist-field"><span>Sort</span>
        <select name="sort">${histOptions(
          [["new", "Newest first"], ["old", "Oldest first"], ["margin", "Biggest margin"], ["points", "Most points"]],
          "new"
        )}</select></label>
      <label class="hist-check"><input type="checkbox" name="ranked" value="1"> <span>Ranked opponent</span></label>
      <button type="button" class="link-btn hist-reset" data-hist-reset>Reset</button>
    </form>

    <form class="hist-controls" id="hist-polls-controls" data-hist-panel="polls" autocomplete="off">
      <label class="hist-field"><span>Season</span>
        <select name="pseason">${histOptions(
          [["all", "All seasons"], ...seasonsDesc.map((y) => [y, String(y)])],
          ""
        )}</select></label>
      <label class="hist-field"><span>Week</span>
        <select name="pweek"></select></label>
      <label class="hist-field"><span>Team</span>
        <select name="pteam">${histTeamOptions(h, "", "Any team")}</select></label>
      <label class="hist-field"><span>Coach</span>
        <select name="pcoach">${histCoachOptions(h, "", "Any coach")}</select></label>
      <label class="hist-check"><input type="checkbox" name="pcoached" value="1"> <span>Coached teams only</span></label>
      <button type="button" class="link-btn hist-reset" data-hist-reset>Reset</button>
    </form>

    <div class="hist-summary" id="hist-summary" aria-live="polite"></div>
    <div id="hist-results"></div>`;

  root.querySelectorAll("[data-hist-view]").forEach((b) =>
    b.addEventListener("click", () => {
      HIST_STATE.view = b.dataset.histView;
      HIST_LIMIT = HIST_PAGE;
      renderHistoryResults();
    })
  );

  root.querySelectorAll(".hist-controls").forEach((form) => {
    form.addEventListener("submit", (e) => e.preventDefault());
    const onChange = (e) => {
      readHistoryControls();
      /* A new season invalidates the chosen poll week. */
      /* So does singling out a team or coach: that reads best as a
         timeline across every week, not one week's row. */
      if (e && e.target && ["pseason", "pteam", "pcoach"].includes(e.target.name)) HIST_STATE.pweek = "";
      /* ...and across every season, unless one is picked after. */
      if (e && e.target && ["pteam", "pcoach"].includes(e.target.name)) HIST_STATE.pseason = "";
      HIST_LIMIT = HIST_PAGE;
      renderHistoryResults();
    };
    form.addEventListener("change", onChange);
    form.addEventListener("input", (e) => {
      if (e.target.name === "q") onChange(e);
    });
  });

  root.querySelectorAll("[data-hist-reset]").forEach((b) =>
    b.addEventListener("click", () => {
      const view = HIST_STATE.view;
      HIST_STATE = { ...HIST_DEFAULTS, view };
      HIST_LIMIT = HIST_PAGE;
      renderHistoryResults();
    })
  );

  /* Load more — delegated, the button is re-rendered with the list. */
  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-hist-more]")) {
      HIST_LIMIT += HIST_PAGE;
      renderHistoryResults();
    }
  });
}

function readHistoryControls() {
  const games = document.getElementById("hist-games-controls");
  const polls = document.getElementById("hist-polls-controls");
  const val = (form, name) => {
    const el = form && form.elements[name];
    if (!el) return "";
    return el.type === "checkbox" ? (el.checked ? "1" : "") : el.value;
  };
  ["season", "coach", "team", "opp", "type", "result", "ranked", "q", "sort"].forEach(
    (k) => (HIST_STATE[k] = val(games, k))
  );
  ["pseason", "pweek", "pteam", "pcoach", "pcoached"].forEach((k) => (HIST_STATE[k] = val(polls, k)));
}

/* Push state back into the controls (after a reset or a deep link). */
function writeHistoryControls() {
  const games = document.getElementById("hist-games-controls");
  const polls = document.getElementById("hist-polls-controls");
  const set = (form, name, v) => {
    const el = form && form.elements[name];
    if (!el) return;
    if (el.type === "checkbox") el.checked = !!v;
    else {
      el.value = v;
      /* A value that isn't an option (stale link) falls back to the first. */
      if (el.tagName === "SELECT" && el.value !== String(v)) el.selectedIndex = 0;
    }
  };
  ["season", "coach", "team", "opp", "type", "result", "ranked", "q", "sort"].forEach((k) =>
    set(games, k, HIST_STATE[k])
  );
  ["pseason", "pteam", "pcoach", "pcoached"].forEach((k) => set(polls, k, HIST_STATE[k]));

  const hasSubject = !!(HIST_STATE.coach || HIST_STATE.team);
  if (games) {
    games.elements.result.disabled = !hasSubject;
    games.elements.result.closest(".hist-field").title = hasSubject ? "" : "Pick a coach or team first";
  }

  document.querySelectorAll("[data-hist-view]").forEach((b) => {
    const on = b.dataset.histView === HIST_STATE.view;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  document.querySelectorAll("[data-hist-panel]").forEach((p) => {
    p.hidden = p.dataset.histPanel !== HIST_STATE.view;
  });
}

function historyQueryString() {
  const p = new URLSearchParams();
  Object.keys(HIST_DEFAULTS).forEach((k) => {
    if (HIST_STATE[k] !== HIST_DEFAULTS[k] && HIST_STATE[k] !== "") p.set(k, HIST_STATE[k]);
  });
  return p.toString();
}

function syncHistoryHash() {
  if (location.hash.slice(1).split(/[/?]/)[0] !== "history") return;
  const qs = historyQueryString();
  const next = `#history${qs ? "?" + qs : ""}`;
  if (location.hash !== next) window.history.replaceState(null, "", next);
}

/* Called by the router whenever #history is the tab. An empty query
   on a tab already in use keeps the current filters — clicking the
   History tab shouldn't wipe a search you were in the middle of. */
function showHistory(query) {
  const fresh = !HIST_READY;
  if (fresh) {
    renderHistoryShell();
    HIST_READY = true;
  }
  if (query || fresh) {
    const p = new URLSearchParams(query || "");
    HIST_STATE = { ...HIST_DEFAULTS };
    Object.keys(HIST_DEFAULTS).forEach((k) => {
      if (p.has(k)) HIST_STATE[k] = p.get(k);
    });
    HIST_LIMIT = HIST_PAGE;
  }
  renderHistoryResults();
}

/* ---------- results ---------- */
function histLogoHtml(name) {
  const src = teamLogoSrc(name);
  const mono = monogramFor(rosterEntryFor(name)?.team || name);
  return `<span class="t25-logo hist-logo"><span class="t25-mono">${esc(mono)}</span>${
    src ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">` : ""
  }</span>`;
}

function histLineHtml(s, other, prefix) {
  const won = s.score > other.score;
  return `
    <div class="hg-line${won ? " won" : ""}">
      <span class="hg-loc">${prefix || ""}</span>
      ${histLogoHtml(s.team)}
      <span class="hg-who">
        ${s.rank != null ? `<span class="hg-rank">#${esc(s.rank)}</span>` : ""}
        <span class="hg-team">${esc(s.team)}</span>
        ${s.coach ? `<span class="t25-coach">${esc(s.coach)}</span>` : ""}
      </span>
      <span class="hg-score">${esc(s.score)}</span>
    </div>`;
}

function histGameHtml(r) {
  const g = r.game;
  const { me, them } = r;
  /* "vs" / "at" from the first-listed team's side; a neutral site is
     "vs" with the N marker, never "at". */
  const meHome = me === g.home;
  const loc = g.neutral ? "vs" : meHome ? "vs" : "at";
  const d = me.score - them.score;
  const res = r.subject ? (d > 0 ? "W" : d < 0 ? "L" : "T") : "";
  const resCls = res === "W" ? "win" : res === "L" ? "loss" : res === "T" ? "tie" : "";

  return `
    <li class="hist-game${g.postseason ? " is-post" : ""}${resCls ? " " + resCls : ""}">
      <div class="hg-when">
        <span class="hg-year">${esc(g.year ?? "")}</span>
        <span class="hg-label">${esc(g.label)}</span>
        <span class="hg-tags">${g.h2h ? `<span class="hg-tag">H2H</span>` : ""}${
          g.neutral ? `<span class="hg-tag is-quiet" title="Neutral site">N</span>` : ""
        }${g.sim ? `<span class="hg-tag is-quiet" title="Force-sim / forfeit">Sim</span>` : ""}</span>
      </div>
      <div class="hg-lines">
        ${histLineHtml(me, them, "")}
        ${histLineHtml(them, me, loc)}
      </div>
      ${r.subject ? `<div class="hg-result ${resCls}">${res}</div>` : ""}
    </li>`;
}

function histRecord(o) {
  return `${o.w}-${o.l}${o.t ? `-${o.t}` : ""}`;
}

function histSubjectName() {
  const h = historyData();
  const coach = h.coaches.find((c) => c.key === HIST_STATE.coach);
  const team = h.teams.find((t) => t.key === HIST_STATE.team);
  const opp =
    HIST_STATE.opp === "coach" ? "coaches" :
    HIST_STATE.opp === "cpu" ? "CPU teams" :
    (h.coaches.find((c) => c.key === HIST_STATE.opp) || {}).name || "";
  const who = [coach && coach.name, team && team.name].filter(Boolean).join(" · ");
  return opp ? `${who} vs ${opp}` : who;
}

function renderGamesResults(h) {
  const S = HIST_STATE;
  const rows = HistoryCore.filterGames(h, {
    season: S.season, coach: S.coach, team: S.team, opp: S.opp,
    type: S.type, result: S.result, ranked: S.ranked === "1", q: S.q,
  });

  const key = (r) => r.game.year * 100 + r.game.week;
  if (S.sort === "old") rows.sort((a, b) => key(a) - key(b));
  else if (S.sort === "margin")
    rows.sort((a, b) => Math.abs(b.me.score - b.them.score) - Math.abs(a.me.score - a.them.score) || key(b) - key(a));
  else if (S.sort === "points")
    rows.sort((a, b) => b.me.score + b.them.score - (a.me.score + a.them.score) || key(b) - key(a));
  else rows.sort((a, b) => key(b) - key(a));

  const summary = document.getElementById("hist-summary");
  const subject = !!(S.coach || S.team);

  if (subject && rows.length) {
    const s = HistoryCore.summarize(rows);
    const pct = s.games ? ((s.w + s.t / 2) / s.games).toFixed(3).replace(/^0/, "") : null;
    summary.innerHTML = `
      <p class="hist-summary-line"><strong>${esc(histSubjectName())}</strong> &middot; ${rows.length} game${rows.length === 1 ? "" : "s"}</p>
      <div class="cm-stats hist-stats">
        ${statTile("Record", histRecord(s), s.w > s.l ? "win" : s.l > s.w ? "loss" : "")}
        ${statTile("Win %", pct, "gold")}
        ${statTile("Pts / game", (s.pf / s.games).toFixed(1))}
        ${statTile("Opp / game", (s.pa / s.games).toFixed(1))}
        ${statTile("vs Coaches", s.h2h.w + s.h2h.l + s.h2h.t ? histRecord(s.h2h) : null)}
        ${statTile("vs CPU", s.cpu.w + s.cpu.l + s.cpu.t ? histRecord(s.cpu) : null)}
        ${statTile("Postseason", s.post.w + s.post.l + s.post.t ? histRecord(s.post) : null)}
        ${statTile("Avg margin", `${s.pf - s.pa >= 0 ? "+" : ""}${((s.pf - s.pa) / s.games).toFixed(1)}`,
          s.pf > s.pa ? "win" : s.pf < s.pa ? "loss" : "")}
      </div>`;
  } else {
    const h2h = rows.filter((r) => r.game.h2h).length;
    summary.innerHTML = rows.length
      ? `<p class="hist-summary-line">${rows.length} game${rows.length === 1 ? "" : "s"}${
          h2h && h2h !== rows.length ? ` &middot; ${h2h} head-to-head` : ""
        }${subject ? "" : ` &middot; <span class="hist-hint">pick a coach or team for records</span>`}</p>`
      : "";
  }

  const out = document.getElementById("hist-results");
  if (!rows.length) {
    out.innerHTML = `<p class="sched-empty">No games match those filters.</p>`;
    return;
  }
  const shown = rows.slice(0, HIST_LIMIT);
  out.innerHTML = `
    <ol class="hist-list${subject ? " has-result" : ""}">${shown.map(histGameHtml).join("")}</ol>
    ${
      rows.length > shown.length
        ? `<button type="button" class="hist-more" data-hist-more>Show more (${rows.length - shown.length} left)</button>`
        : ""
    }`;
}

function renderPollsResults(h) {
  const S = HIST_STATE;
  const form = document.getElementById("hist-polls-controls");

  /* Season defaults to the newest one with a poll; week to that
     season's last poll. "All seasons" only makes sense across all
     weeks, so the week picker locks to that. */
  /* Blank means "the default" and is resolved here rather than written
     back, so an untouched view keeps a clean URL and keeps following
     the newest poll as the season moves on. */
  const pollYears = [...new Set(h.polls.map((p) => p.year))].sort((a, b) => a - b);
  const latestYear = pollYears.length ? String(pollYears[pollYears.length - 1]) : "";
  const year = S.pseason === "all" ? "" : S.pseason || (S.pteam || S.pcoach ? "" : latestYear);

  const weeks = new Map();
  h.polls.filter((p) => String(p.year) === year).forEach((p) => weeks.set(p.week, p.kind));
  const weekList = [...weeks.keys()].sort((a, b) => a - b);

  let week = S.pweek;
  if (!year) week = "all";
  else if (week === "" || (week !== "all" && !weeks.has(Number(week))))
    week = S.pteam || S.pcoach || !weekList.length ? "all" : String(weekList[weekList.length - 1]);

  if (form) {
    form.elements.pseason.value = year || "all";
    form.elements.pweek.innerHTML = histOptions(
      [["all", "All weeks"], ...[...weekList].reverse().map((w) => [w, histPollWeekLabel(w, weeks.get(w))])],
      week
    );
    form.elements.pweek.disabled = !year;
  }

  const rows = h.polls.filter(
    (p) =>
      (!year || String(p.year) === year) &&
      (week === "all" || String(p.week) === week) &&
      (!S.pteam || normalize(p.team) === S.pteam) &&
      (!S.pcoach || p.coachKey === S.pcoach) &&
      (!S.pcoached || p.coach)
  );

  const summary = document.getElementById("hist-summary");
  const out = document.getElementById("hist-results");

  if (!rows.length) {
    summary.innerHTML = "";
    out.innerHTML = `<p class="sched-empty">No poll entries match those filters.</p>`;
    return;
  }

  /* One week, nobody singled out: draw it like the Top 25 tab. */
  if (week !== "all" && !S.pteam && !S.pcoach) {
    const kind = rows[0].kind;
    summary.innerHTML = `<p class="hist-summary-line"><strong>${esc(year)} &middot; ${esc(
      histPollWeekLabel(Number(week), "")
    )}</strong> &middot; ${kind === "cfp" ? "CFP rankings" : "AP Top 25"}</p>`;
    const list = [...rows].sort((a, b) => a.rank - b.rank);
    out.innerHTML = `<ol class="top25-list hist-poll">${list
      .map((p) => {
        const color = p.coach ? colorFor(p.team) : "";
        return `
        <li class="t25-row${p.coach ? " is-coach" : ""}"${color ? ` style="--team:${esc(color)}"` : ""}>
          <span class="t25-rank">${esc(p.rank)}</span>
          ${histLogoHtml(p.team)}
          <span class="t25-who">
            <span class="t25-team" title="${esc(p.team)}">${esc(p.team)}</span>
            ${p.coach ? `<span class="t25-coach">${esc(p.coach)}</span>` : ""}
          </span>
          <span class="t25-record">${esc(p.record)}</span>
          <span class="t25-trend"></span>
        </li>`;
      })
      .join("")}</ol>`;
    return;
  }

  /* Otherwise a timeline: newest first. */
  rows.sort((a, b) => b.year - a.year || b.week - a.week || a.rank - b.rank);
  const best = rows.reduce((m, p) => (p.rank < m.rank ? p : m), rows[0]);
  const weeksRanked = new Set(rows.map((p) => `${p.year}-${p.week}`)).size;
  const subject = S.pteam || S.pcoach;
  summary.innerHTML = subject
    ? `<div class="cm-stats hist-stats hist-stats-3">
        ${statTile("Weeks ranked", weeksRanked)}
        ${statTile("Peak", `#${best.rank}`, "gold")}
        ${statTile("Peak came", `${best.year} · ${histPollWeekLabel(best.week, best.kind)}`)}
      </div>`
    : `<p class="hist-summary-line">${rows.length} poll entr${rows.length === 1 ? "y" : "ies"}</p>`;

  const shown = rows.slice(0, HIST_LIMIT);
  out.innerHTML = `
    <ol class="hist-poll-rows">${shown
      .map(
        (p) => `
      <li class="hpr${p.coach ? " is-coach" : ""}">
        <span class="hpr-when"><span class="hg-year">${esc(p.year)}</span> ${esc(histPollWeekLabel(p.week, p.kind))}</span>
        <span class="hpr-rank">#${esc(p.rank)}</span>
        ${histLogoHtml(p.team)}
        <span class="t25-who">
          <span class="t25-team">${esc(p.team)}</span>
          ${p.coach ? `<span class="t25-coach">${esc(p.coach)}</span>` : ""}
        </span>
        <span class="t25-record">${esc(p.record)}</span>
      </li>`
      )
      .join("")}</ol>
    ${
      rows.length > shown.length
        ? `<button type="button" class="hist-more" data-hist-more>Show more (${rows.length - shown.length} left)</button>`
        : ""
    }`;
}

function renderHistoryResults() {
  if (!HIST_READY || !document.getElementById("hist-results")) return;
  const h = historyData();
  writeHistoryControls();
  if (HIST_STATE.view === "polls") renderPollsResults(h);
  else renderGamesResults(h);
  syncHistoryHash();

  const tag = document.getElementById("history-tag");
  if (tag && h.seasons.length) {
    const a = h.seasons[0], b = h.seasons[h.seasons.length - 1];
    tag.textContent = a === b ? String(a) : `${a}–${b}`;
  }
}

/* ------------------------------------------------------------
   TABS
   Tab state lives in the URL hash, so a refresh keeps your place
   and you can drop someone straight into #rankings in Discord.
   ------------------------------------------------------------ */
const TABS = ["home", "schedule", "rankings", "top25", "roster", "history"];

/* ------------------------------------------------------------
   TABS THAT ONLY EXIST FOR SOME LEAGUES
   ------------------------------------------------------------
   All three leagues share this file and ship the same index.html
   skeleton, so the Top 25 tab is present in the markup everywhere —
   including in leagues that have never transcribed a poll. Rather
   than maintain a fourth variant of the page, the tab removes itself
   when there's nothing behind it.

   Removed, not disabled or emptied. A visible tab that says "nothing
   here yet" reads as a broken feature; an absent one reads as a
   feature this league doesn't run, which is the truth. The moment a
   first week is added to that league's top25-data.js the tab comes
   back on its own, with no markup change.

   Pruning TABS as well as the DOM matters: it's what makes a stale
   "#top25" link fall back to Home instead of selecting a tab that
   isn't there.
   ------------------------------------------------------------ */
function pruneEmptyTabs() {
  if (POLL_BLOCKS.size) return;

  document.querySelector('.tab-btn[data-tab="top25"]')?.remove();
  document.getElementById("top25")?.remove();

  const i = TABS.indexOf("top25");
  if (i !== -1) TABS.splice(i, 1);
}

function showTab(name, { scroll = true } = {}) {
  const target = TABS.includes(name) ? name : "home";

  document.querySelectorAll(".tab-panel")
    .forEach((p) => p.classList.toggle("active", p.id === target));

  document.querySelectorAll(".tab-btn").forEach((b) => {
    const on = b.dataset.tab === target;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });

  if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupTabs() {
  /* Before anything binds a listener or reads the hash — otherwise a
     "#top25" arrival would select a tab we're about to delete. */
  pruneEmptyTabs();

  document.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      if (location.hash.slice(1) === target) showTab(target);
      else location.hash = target; // hashchange listener finishes the job
    });
  });

  /* The hash carries two things now: the tab, and optionally a coach
     to open the modal on — "#roster/coach/projekt". showTab only ever
     sees the first segment, so a deep link still selects the right tab
     and an ordinary "#roster" is unaffected.

     Splitting here rather than teaching showTab about coaches keeps
     the tab system ignorant of the modal, which is the only reason
     both can be read at a glance. */
  const routeFromHash = (opts) => {
    /* "#history?coach=alex" — the History tab keeps its filters in a
       query after the tab name. Split off first so the tab name
       stays clean for showTab. */
    const [path, query = ""] = location.hash.slice(1).split("?");
    const [tab, kind, key] = path.split("/");
    showTab(tab, opts);
    if (tab === "history" && TABS.includes("history")) showHistory(query);
    if (kind === "coach" && key) openCoachModal(decodeURIComponent(key), { updateHash: false });
    else closeCoachModal();
  };

  window.addEventListener("hashchange", () => routeFromHash());
  routeFromHash({ scroll: false });
}

/* ------------------------------------------------------------
   LEAGUE SWITCHER
   ------------------------------------------------------------
   The header badge opens into the other dynasties. Built from
   SITE_LEAGUES in people.js so adding a league doesn't mean editing
   three near-identical index.html files.

   Which league we're on comes from <body data-league>, the same
   attribute that drives the accent palette — one source of truth
   rather than parsing the URL, which would break on local preview
   and on any future custom domain.

   <details> handles open/close and keyboard access for free. The
   only things it doesn't do are close on outside click and close on
   Escape, both added below.
   ------------------------------------------------------------ */
/* WHERE THE SITE ROOT IS.

   Used for any link that has to reach a top-level folder (another
   league, /admin/) from a page whose own depth varies — /3star/ is
   one level down, /3star/pickem/ is two. A hard-coded "../" is only
   ever right for the shallowest case: from /3star/pickem/ it
   resolves to /3star/admin/ and 404s.

   So find the current league's own segment in the path and rebuild
   from in front of it — correct at any depth, and under any base
   path, which also keeps local preview working when the site isn't
   served from the root.

   Falls back to "../" when the league dir isn't in the path at all,
   which is the right guess for a page that isn't inside a league
   folder. */
function siteRoot() {
  const current = document.body.dataset.league || "";
  const path = location.pathname;
  const at = current ? path.lastIndexOf(`/${current}/`) : -1;
  return at === -1 ? "../" : path.slice(0, at + 1);
}

function renderLeagueSwitch() {
  const wrap = document.getElementById("league-switch");
  const menu = document.getElementById("league-menu");
  const leagues = typeof SITE_LEAGUES !== "undefined" ? SITE_LEAGUES : [];

  // Degrade to a plain, non-interactive badge if anything's missing.
  if (!wrap || !menu || leagues.length < 2) {
    if (wrap) wrap.classList.add("no-switch");
    return;
  }

  const current = document.body.dataset.league || "";
  const base = siteRoot();

  menu.innerHTML = leagues
    .map((l) => {
      const here = l.dir === current;
      return `
        <a class="league-menu-item${here ? " is-current" : ""}"
           href="${esc(base)}${esc(l.dir)}/"
           style="--team:${esc(l.accent)}"
           ${here ? 'aria-current="page"' : ""}>
          <span class="lm-dot"></span>
          <span class="lm-label">${esc(l.label)}</span>
          ${here ? '<span class="lm-here">You are here</span>' : ""}
        </a>`;
    })
    .join("");

  document.addEventListener("click", (e) => {
    if (wrap.open && !wrap.contains(e.target)) wrap.open = false;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && wrap.open) {
      wrap.open = false;
      wrap.querySelector("summary")?.focus();
    }
  });
}

/* ------------------------------------------------------------
   MOBILE TAB MENU
   ------------------------------------------------------------
   A plain button + .open class, not a <details> — see the note in
   style.css on why: recent Chrome hides details content through an
   internal ::details-content pseudo-element that a CSS override
   can't force open, which made the tab strip disappear on DESKTOP
   too, not just fail to collapse on mobile. A button has no such
   internal state, so open/close is entirely ours to drive: click to
   toggle, click a tab or click outside or press Escape to close.
   Runs on every page — league pages and shell pages like
   /3star/pickem/ alike — so it has to be independent of
   setupTabs(), which shell pages skip. */
function setupTabsMenu() {
  const menu = document.getElementById("tabs-menu");
  const toggle = document.getElementById("tabs-toggle");
  if (!menu || !toggle) return;

  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };

  toggle.addEventListener("click", () => {
    setOpen(!menu.classList.contains("open"));
  });

  menu.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("click", (e) => {
    if (menu.classList.contains("open") && !menu.contains(e.target)) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ------------------------------------------------------------
   INIT
   ------------------------------------------------------------ */
function init() {
  /* Everything league-specific in the page shell is filled from
     LEAGUE_INFO, so the three index.html files stay byte-identical
     apart from their <meta> tags — which have to be static because
     crawlers and link-preview bots don't run JavaScript. */
  const nameEl = document.getElementById("league-name");
  if (nameEl) nameEl.textContent = INFO.name.toUpperCase();

  const badgeEl = document.getElementById("league-badge");
  if (badgeEl) badgeEl.textContent = (INFO.tag || "").toUpperCase();

  renderLeagueSwitch();
  setupTabsMenu();

  const heroSubEl = document.getElementById("hero-sub");
  if (heroSubEl) heroSubEl.textContent = (INFO.tag || "").toUpperCase();

  /* SHELL-ONLY PAGES.
     ------------------------------------------------------------
     /3star/pickem/ wears the same chrome as a league page — ticker,
     header, league switcher, footer — but has no tab panels, because
     it isn't a tab. It renders its own content from the pick'em
     Worker.

     Detected by the absence of .tab-panel rather than by a flag on
     the page, so a new shell page gets this for free and can't
     forget to declare itself. Everything above this line is chrome
     and has already run; everything below assumes panels exist.

     Two things are deliberately skipped rather than merely allowed
     to no-op:

       document.title  — the renderers below tolerate missing
         elements, but this one would overwrite a title the page set
         for itself, and a pick'em page called "3-Star Dynasty" is
         wrong in the tab bar, in bookmarks and in link previews.

       setupTabs()  — it reads the hash on load and calls showTab(),
         which clears .active from every .tab-btn it finds. On a page
         whose current tab is a link rather than a button, that would
         quietly un-highlight the tab you're standing on. */
  if (!document.querySelector(".tab-panel")) {
    renderTicker();
    renderFooter();
    /* The Top 25 tab retitles itself to "CFP Top 25" from week 10 —
       that rename is the whole user-facing difference between the AP
       era and the committee's, and it normally happens inside
       renderTop25(), which a shell page never reaches. Without this
       the tab strip would disagree with itself depending on which
       page you were standing on. */
    renderPollTabLabel();
    return;
  }

  document.title = INFO.tag ? `${INFO.name} — ${INFO.tag}` : INFO.name;

  validateData();

  renderLaunchStatus();
  renderJumbotron();
  renderNextAdvance();
  renderThisWeekGames();
  renderRankings();
  renderTop25();
  renderHeisman();
  renderRoster();
  renderLiveNow();
  initLiveStatus();
  initSchedule();
  renderTicker();
  renderFooter();
  /* Before setupTabs — it reads the hash on load and may need to open
     the modal, which requires the listeners to already be attached. */
  setupCoachModal();
  setupHeisman();
  setupTabs();
}

init();
