# User-Requested Games — Future Season Schedules

Running log of games league members have asked to have built into future
schedules. Consult this file whenever building a new season's schedule.

Status key: **Pending** = not yet placed on a schedule · **Scheduled** = built
into the season file · **Deferred** = requested, couldn't fit, pushed to a later
season · **Dropped** = withdrawn/superseded · **Complete** = series finished.

**Standing rule:** requested matchups are home-and-home series across two
consecutive seasons unless Josh says otherwise. If only one season's host is
given, the return leg the following season goes to the other team.

---

## Build rules (applied from 2027 onward)

These were settled while building the 2027 slate. They constrain every future
season, not just that one.

1. **Twelve games exactly** for every coached team, weeks 0–13. Two byes.
2. **No FCS opponents** on any user's schedule.
3. **Users in the same conference cannot schedule a non-conference head-to-head.**
   Their meetings have to come from the locked conference slate. This is the rule
   that kills most otherwise-attractive user matchups — check it first.
4. **Locked (greyed-out) games can't move.** Conference games and fixed rivalry
   games are fixed; open weeks and non-greyed games are the only editable slots.
   **An `OPEN` week is always schedulable, even when it shows a padlock.** The
   padlock on an `OPEN` row only means the team is at its 12-game capacity — to
   use that week, drop one of the team's non-greyed games. So a team's usable
   weeks are its `OPEN` weeks plus its non-greyed games, and the number of new
   games it can take is its count of non-greyed games. The one exception is
   **week 14 (Army-Navy Week)** — never schedule over it.
5. **Every user gets at least three head-to-head games.** Users short of that get
   paired with opponents of similar strength, matched on the site's computed
   **power ranking score** (not raw H2H win-loss record).
6. **Prefer 6–7 home games** per team; 6 is acceptable. Avoid long homestands.
7. **Neutral-site traditions stay neutral:** SMU–South Carolina at Mercedes-Benz
   Stadium, Red River (Texas–Oklahoma) at the Cotton Bowl, Florida–Georgia at
   Raymond James Stadium.
8. Non-requested open weeks get **historically accurate** opponents — real,
   plausible series for that program.
9. Week 14 is **Army-Navy Week** and week 15 is the **conference championship**
   for every team; both are marked as note rows in the season file. Notre Dame's
   week 15 reads "No conference championship (Independent)".

---

## 2027 Season — BUILT

Written to `main/schedule-data.js` on 2026-09-09. All 21 coached teams, 252 game
rows, byes and week 14/15 notes included. Member preview page lives at
`main/2027-preview.html` (temporary — remove from the repo once the season starts).

| Matchup | Requested site | Built as | Status |
|---|---|---|---|
| TCU (oldarmy) at Michigan (projekt) | Michigan | Week 2, at Michigan | **Scheduled** |
| Colorado (turt17) at Oregon (Davey) | Oregon | Week 2, at Oregon | **Scheduled** |
| Washington (texan_hog) at Clemson (temptiger) | Clemson | Week 0, at Clemson | **Scheduled** |
| Georgia (Miles) at Clemson (temptiger) | Clemson | Week 3, **at Georgia — legs flipped** | **Scheduled** |
| Notre Dame (brian) at TCU (oldarmy) | TCU | Week 3, at TCU | **Scheduled** |
| Ohio State (RekenCrew) at Notre Dame (brian) | Notre Dame | Week 2, at Notre Dame | **Scheduled** |
| Oregon (Davey) at Notre Dame (brian) | Notre Dame | Week 5, at Notre Dame | **Scheduled** |
| Oklahoma (Pointdexter) at WVU (diabeticsnail22) | WVU | Week 1, at WVU | **Scheduled** |
| WVU (diabeticsnail22) at LSU (chompdaddy) | LSU | Week 2, at LSU | **Scheduled** |
| Cal (BlueMiniMeaniee) at UCLA (Dway) | UCLA | Week 1, at UCLA | **Scheduled** — leg 2 of the 2026–27 series |
| Oregon (Davey) at WVU (diabeticsnail22) | WVU | — not placed — | **Deferred to 2028** |

### Why the Clemson–Georgia legs flipped

Clemson's editable weeks left him hosting a seven-game homestand, and Georgia
came out at six home games. Flipping the series fixed both: Clemson's home run
dropped from seven straight to three, and Georgia got to seven. **2027 is at
Georgia; the 2028 return leg is at Clemson.** This was the option the old
version of this file had already flagged as the fix.

### Why Oregon–WVU was deferred

Oregon had three requested games (Colorado, Notre Dame, WVU) against only two
editable slots — ten of his twelve games were locked conference games. WVU also
carried three requests. Dropping the Oregon–WVU leg relieved both teams at once.
Josh approved. **The series restarts in 2028 at WVU, with the return in 2029 at
Oregon.**

### Additional head-to-head games added in 2027

Not requested — added to get every user to three-plus H2H games and to fill open
weeks. Listed so 2028 can vary opponents rather than repeat these.

| Week | Game |
|---|---|
| 2 | Oklahoma at SMU |
| 4 | Notre Dame at Washington |
| 4 | Oregon at Michigan |
| 6 | SMU at California |
| 7 | Ohio State at Oregon |
| 7 | Oklahoma at Georgia |
| 8 | Florida at Oklahoma |
| 8 | SMU at Colorado |
| 9 | West Virginia at Colorado |
| 10 | SMU at Miami |
| 12 | TCU at Colorado |

Everything else on the 2027 H2H board is a locked conference or fixed rivalry
game (Texas–Michigan, the ACC slate, the SEC slate, Ohio State–Michigan, etc.).

### Coach-specific requests honored in 2027

- **Florida State (undefined):** wanted ranked CPU opponents where the open weeks
  allowed. Filled against the preseason top 25 Josh supplied.
- **South Carolina (Bl00dVayN3):** asked for App State week 0 before SMU, then
  changed it to **North Carolina week 0** as a rivalry game. UNC is what shipped.
- **Ohio State (RekenCrew):** Alabama week 1 restored (a real scheduled series)
  in place of Bowling Green.
- **West Virginia (diabeticsnail22):** Marshall at home week 7 as a rivalry game,
  replacing Ohio.
- **Colorado (turt17):** Colorado State week 1 instead of Central Michigan.
- **Texas (Big_Ry):** Texas Tech week 11; New Mexico State moved off to a bye.
- **Oklahoma (Pointdexter):** Nebraska and Oklahoma State penciled in over UTEP
  and San Diego State; week 10 is a bye.
- **TCU (oldarmy):** Arkansas week 4 (Stanford wasn't available that week).
- **Wake Forest (brewma):** Tulane removed, Kentucky added week 8.
- **Notre Dame (brian):** Boston College wasn't available week 11 — Army at
  Michie Stadium week 12 instead.
- **Florida (Alex):** USF wasn't available — North Carolina instead.
- **SMU / Colorado:** Colorado home vs SMU week 8; Western Kentucky dropped from
  SMU and Northern Illinois from Colorado.

---

## 2028 Season — BUILT

Written to `main/schedule-data.js` on 2026-10-28 after an in-game check of all 20
coached slates. 20 coached teams, 240 game rows, byes and week 14/15 notes
included. Member preview at `main/2028-preview.html` (temporary — remove once
the season starts). Every request below was placed.

| Matchup | Requested site | Notes | Status |
|---|---|---|---|
| Michigan (projekt) at TCU (oldarmy) | TCU | Leg 2 of the 2027–2028 home-and-home | **Scheduled** — Week 3, at TCU |
| Oregon (Davey) at Colorado (turt17) | Colorado | Leg 2 of the 2027–2028 home-and-home | **Scheduled** — Week 1, at Colorado |
| Clemson (temptiger) at TCU (oldarmy) | TCU | **Replaces the Clemson–Washington return leg.** One-off, not a home-and-home — the 2027 leg was blocked. | **Scheduled** — Week 7, at TCU |
| Georgia (Miles) at Clemson (temptiger) | Clemson | Leg 2 — **reversed from the old plan** because the 2027 leg flipped | **Scheduled** — Week 3, at Clemson |
| TCU (oldarmy) at Notre Dame (brian) | Notre Dame | Leg 2 of the 2027–2028 home-and-home | **Scheduled** — Week 0, at Notre Dame |
| Notre Dame (brian) at Ohio State (RekenCrew) | Ohio State | Leg 2 of the 2027–2028 home-and-home | **Scheduled** — Week 3, at Ohio State |
| Notre Dame (brian) at Oregon (Davey) | Oregon | Leg 2 of the 2027–2028 home-and-home | **Scheduled** — Week 4, at Oregon |
| WVU (diabeticsnail22) at Oklahoma (Pointdexter) | Oklahoma | Leg 2 of the 2027–2028 home-and-home | **Scheduled** — Week 1, at Oklahoma |
| LSU (chompdaddy) at WVU (diabeticsnail22) | WVU | Leg 2 of the 2027–2028 home-and-home | **Scheduled** — Week 3, at WVU |
| Cal (BlueMiniMeaniee) at WVU (diabeticsnail22) | WVU | Leg 1 of a 2028–2029 home-and-home | **Scheduled** — Week 0, at WVU |
| UCLA (Dway) at Cal (BlueMiniMeaniee) | Cal | **Leg 1 of a new 2028–2029 home-and-home.** Alternates from 2027, which was at UCLA. | **Scheduled** — Week 3, at Cal |
| Ohio State (RekenCrew) at LSU (chompdaddy) | LSU | Leg 1 of a 2028–2029 home-and-home | **Scheduled** — Week 1, at LSU |
| Clemson (temptiger) at Ohio State (RekenCrew) | Ohio State | Leg 1 — **moved up from 2029** on 2026-10-28. Replaces the in-game default Clemson at Notre Dame (100.7 vs 59.7 power score); Ohio State drops at Alabama to fit it. | **Scheduled** — Week 0, at Ohio State |
| USC (Bl00dVayN3) at Arkansas (texan_hog) | Arkansas | Leg 1 of a 2028–2029 home-and-home. Added 2026-10-28 to work texan_hog's return and Bl00dVayN3's first full USC season in. | **Scheduled** — Week 2, at Arkansas |

The 2026–2027 Cal–UCLA home-and-home closed out in 2027; a **new** Cal–UCLA
series runs 2028–2029, continuing the alternation (2027 at UCLA → 2028 at Cal).

### Additional head-to-head games in 2028

Not requested. Listed so 2029 can vary opponents.

| Week | Game | How it got there |
|---|---|---|
| 0 | Colorado at Oklahoma | Replaced Colorado at Florida (26.0 vs 62.9 power score) |
| 1 | Arkansas vs Wake Forest, Mercedes-Benz Stadium (neutral) | In-game default, kept |
| 2 | Oklahoma at Notre Dame | Power-score fill for Notre Dame |
| 3 | Colorado at Miami | In-game default; site flipped to Miami for home balance |

Removed from the in-game defaults: Clemson at Notre Dame (100.7 vs 59.7),
Miami / Arkansas / Texas at Notre Dame, FSU at Georgia (restricted).

### Home/away notes for 2028

Georgia (Miles) finished at **5 true home games** (plus Florida at EverBank and
Indiana at Mercedes-Benz, both neutral) — accepted. Every other coach is at 6 or 7.

## 2029 Season

> **Notre Dame (brian) has left the league (noted 2026-12-22).** No 2029 requests
> involved him, so the 2029 board is unaffected. Knock-on effects: his three 2028
> games (TCU at ND wk 0, ND at Ohio State wk 3, ND at Oregon wk 4) are now
> CPU games, the coached-team count drops to **19**, and TCU, Ohio State and
> Oregon each lose one H2H game toward build rule 5 — recheck their counts.
> Notre Dame is a CPU opponent from here on, so it no longer needs the week 15
> "No conference championship (Independent)" note treatment as a coached team.

> **Home/away priority for 2029 (Josh, 2026-10-28):** these coaches were 6H/6A
> in both 2027 and 2028 — give them **7 home / 5 away** in 2029 where the slots
> allow: **Clemson (temptiger), Colorado (turt17), Michigan (projekt), Oregon
> (Davey)**. Check their 2029 requested legs first: Clemson already hosts both
> of his (Oregon, Ohio State), which helps. Oregon has two road legs (at
> Clemson, at WVU), so his open slots need to go to home CPU games. Colorado
> now hosts Arkansas, which helps him; Michigan still has no 2029 request.
>
> **⚠ Oregon is now 0 home / 3 away on requested 2029 games** (at Clemson, at
> WVU, at TCU) and 3 home / 0 away in 2030. That fights the 7-home priority
> above: every remaining open 2029 slot has to be a home CPU game, and even
> then 7 may not be reachable. Josh asked for TCU to host first; flipping that
> leg (Oregon home 2029, TCU home 2030) fixes it in one move if the home count
> doesn't work out at build time.

| Matchup | Requested site | Notes | Status |
|---|---|---|---|
| Oregon (Davey) at Clemson (temptiger) | Clemson | Leg 1 of a 2029–2030 home-and-home | Pending |
| Ohio State (RekenCrew) at Clemson (temptiger) | Clemson | Leg 2 — series **moved up a year** on 2026-10-28 (was 2029 at OSU / 2030 at Clemson) | Pending |
| Oregon (Davey) at WVU (diabeticsnail22) | WVU | **Leg 1** — deferred twice (out of 2027, then out of 2028). Return leg 2030 at Oregon. | Pending |
| WVU (diabeticsnail22) at Cal (BlueMiniMeaniee) | Cal | Leg 2 of the 2028–2029 home-and-home. **Confirmed in Discord 2026-12-22** — diabeticsnail22: "Gladly will keep cal since we played last year, that's BlueMiniMeaniee's call." No objection raised. | Pending |
| Cal (BlueMiniMeaniee) at UCLA (Dway) | UCLA | **Standing annual series** — rolls over every year, sites alternating. No renewal needed. | Pending |
| LSU (chompdaddy) at Ohio State (RekenCrew) | Ohio State | Leg 2 of the 2028–2029 home-and-home | Pending |
| Arkansas (texan_hog) at USC (Bl00dVayN3) | USC | Leg 2 of the 2028–2029 home-and-home | Pending |
| TCU (oldarmy) at LSU (chompdaddy) | LSU | Leg 1 of a 2029–2030 home-and-home. **Confirmed in Discord 2026-12-22** — chompdaddy asked, oldarmy accepted ("You can book this"). oldarmy ranks this a top priority. Host order Claude's call — LSU's only other 2029 leg is a road game at Ohio State. | Pending |
| Arkansas (texan_hog) at Colorado (turt17) | Colorado | Leg 1 of a 2029–2030 home-and-home. Host order Claude's call — Colorado is on the 7-home priority list and had no 2029 request. | Pending |
| Oregon (Davey) at TCU (oldarmy) | TCU | Leg 1 of a 2029–2030 home-and-home. TCU hosts first per Josh. **Conflicts with Oregon's 7-home priority — see note below.** | Pending |
| Ohio State (RekenCrew) at Texas (Big_Ry) | Texas | **Leg 1 of a new 2029–2030 home-and-home. Agreed in Discord 2026-12-22** — Josh offered, Big_Ry is "open to anything". Host order Claude's call: Ohio State already hosts LSU in 2029, and Big_Ry had no 2029 request at all. | Pending |

## 2030 Season

| Matchup | Requested site | Notes | Status |
|---|---|---|---|
| Clemson (temptiger) at Oregon (Davey) | Oregon | Leg 2 of the 2029–2030 home-and-home | Pending |
| WVU (diabeticsnail22) at Oregon (Davey) | Oregon | Leg 2 of the twice-deferred Oregon–WVU series | Pending |
| UCLA (Dway) at Cal (BlueMiniMeaniee) | Cal | Standing annual series, sites alternating (2029 at UCLA → 2030 at Cal) | Pending |
| LSU (chompdaddy) at TCU (oldarmy) | TCU | Leg 2 of the 2029–2030 home-and-home | Pending |
| Texas (Big_Ry) at Ohio State (RekenCrew) | Ohio State | Leg 2 of the 2029–2030 home-and-home | Pending |
| TCU (oldarmy) at Oregon (Davey) | Oregon | Leg 2 of the 2029–2030 home-and-home | Pending |
| Colorado (turt17) at Arkansas (texan_hog) | Arkansas | Leg 2 of the 2029–2030 home-and-home | Pending |

---

> **Note — heavy loads in 2028:** Notre Dame (brian) carries **three** requested
> non-conference games (TCU, Ohio State, Oregon), TCU (oldarmy) **three**
> (Michigan, Notre Dame, Clemson), WVU (diabeticsnail22) **three** (Oklahoma,
> LSU, Cal), and LSU (chompdaddy) **two** (WVU, Ohio State) after LSU–Texas was
> withdrawn. Oregon
> (Davey) is down to **two** (Colorado, Notre Dame) after the WVU deferral.
> Clemson (temptiger) carries two. Check editable-slot counts before promising
> anything new to Oregon or WVU — both have already lost a leg once.
>
> **Oregon–WVU has now slipped twice** (2027 → 2028 → 2029). If it slips a third
> time, consider dropping it rather than deferring again.
>
> **Home/away in 2028:** Clemson hosts Georgia and travels to TCU — 1H/1A.
> Washington is left with **no requested game in 2028** after his return leg was
> dropped. LSU (chompdaddy) carries **two** (WVU, Ohio State) — 1H/1A in 2028,
> 1H in 2029. Ohio State is **1H/1A in 2029** (LSU home, at Clemson) now that
> the Clemson series moved up a year — this fixed the old 2H/0A problem.

## Restrictions — do not schedule

| Matchup | Seasons | Reason |
|---|---|---|
| Clemson (temptiger) vs TCU (oldarmy) | 2027 only | Scheduling restrictions blocked the 2027 leg. **Lifted for 2028** — the game is now on the 2028 board at TCU. |
| Florida State vs Ohio State (RekenCrew) | 2027+ | FSU doesn't want the matchup. Removed from the 2027 build. |
| Florida State vs Georgia (Miles) | 2027+ | FSU doesn't want the matchup. Removed from the 2027 build. |
| Any same-conference user pair, non-conference | all | See build rule 3. Their meetings come from the locked conference slate only. |
| LSU (chompdaddy) vs Texas (Big_Ry), non-conference | 2028+ | Both SEC — the requested 2028–2029 home-and-home broke build rule 3 and was withdrawn 2026-10-28. |

---

## Series detail

### TCU (oldarmy) ↔ Michigan (projekt) — home-and-home
- 2027: at Michigan — **played (week 2)**
- 2028: at TCU

### Colorado (turt17) ↔ Oregon (Davey) — home-and-home
- 2027: at Oregon — **played (week 2)**
- 2028: at Colorado

### Clemson (temptiger) ↔ Washington (texan_hog) — **series cut short**
- 2027: at Clemson — **played (week 0)**
- 2028: return leg at Washington was **dropped**, replaced by Clemson at TCU.
  Washington never gets his home game — raise with texan_hog, or reschedule the
  return in 2029+.

### Clemson (temptiger) at TCU (oldarmy) — single game, 2028
- 2028: at TCU
- Not a home-and-home: the 2027 leg was blocked by scheduling restrictions and
  was never played. No return leg assigned.

### Clemson (temptiger) ↔ Georgia (Miles) — home-and-home — **legs flipped**
- 2027: at Georgia — **played (week 3)**
- 2028: at Clemson
- Flipped from the original request to break up a Clemson homestand and get
  Georgia to seven home games.

### TCU (oldarmy) ↔ Notre Dame (brian) — home-and-home
- 2027: at TCU — **played (week 3)**
- 2028: at Notre Dame

### Notre Dame (brian) ↔ Ohio State (RekenCrew) — home-and-home
- 2027: at Notre Dame — **played (week 2)**
- 2028: at Ohio State

### Notre Dame (brian) ↔ Oregon (Davey) — home-and-home
- 2027: at Notre Dame — **played (week 5)**
- 2028: at Oregon

### WVU (diabeticsnail22) ↔ Oklahoma (Pointdexter) — home-and-home
- 2027: at WVU — **played (week 1)**
- 2028: at Oklahoma

### WVU (diabeticsnail22) ↔ LSU (chompdaddy) — home-and-home
- 2027: at LSU — **played (week 2)**. chompdaddy joined the league in the 2027
  preseason and now has a full entry in `main/schedule-data.js`.
- 2028: at WVU

### WVU (diabeticsnail22) ↔ Oregon (Davey) — home-and-home — **shifted twice**
- 2027: **deferred** — both teams were over-subscribed on editable slots.
- 2028: **deferred again** — WVU's 2028 slots went to LSU, Oklahoma and Cal.
- 2029: at WVU (leg 1)
- 2030: at Oregon (leg 2)

### Cal (BlueMiniMeaniee) ↔ WVU (diabeticsnail22) — home-and-home
- 2028: at WVU
- 2029: at Cal

### Clemson (temptiger) ↔ Oregon (Davey) — home-and-home
- 2029: at Clemson
- 2030: at Oregon

### Clemson (temptiger) ↔ Ohio State (RekenCrew) — home-and-home — **moved up a year**
- 2028: at Ohio State
- 2029: at Clemson
- Originally 2029 at OSU / 2030 at Clemson. Pulled forward on 2026-10-28 to give
  Clemson a power-matched 2028 opponent in place of Notre Dame; 2030 is freed.

### LSU (chompdaddy) ↔ Ohio State (RekenCrew) — home-and-home
- 2028: at LSU
- 2029: at Ohio State

### USC (Bl00dVayN3) ↔ Arkansas (texan_hog) — home-and-home
- 2028: at Arkansas
- 2029: at USC

### TCU (oldarmy) ↔ LSU (chompdaddy) — home-and-home
- 2029: at LSU
- 2030: at TCU
- Host order wasn't specified. LSU hosts first because his only other 2029 leg
  is a road game at Ohio State, which leaves him 1H/1A; TCU has no other 2029 or
  2030 requests. Different conferences (Big 12 / SEC), so build rule 3 is clear.

### Arkansas (texan_hog) ↔ Colorado (turt17) — home-and-home
- 2029: at Colorado
- 2030: at Arkansas
- Host order wasn't specified. Colorado hosts first because he's on the 2029
  7-home priority list and had no 2029 requested game at all; Arkansas is not
  on that list. Side effect: Arkansas is 0 home / 2 away on 2029 requests
  (at USC, at Colorado), so his open slots should be home CPU games.
- Also satisfies turt17's Discord ask for a non-conference opponent "who isn't
  an 8 star program."

### TCU (oldarmy) ↔ Oregon (Davey) — home-and-home
- 2029: at TCU
- 2030: at Oregon
- oldarmy offered this in Discord 2026-12-22 ("If WVU and Colorado duck Oregon,
  I'll play em"), ranking it third behind LSU and Notre Dame.
- TCU hosts first at Josh's request. This leaves Oregon with three road
  requested games in 2029 — flip the legs if his home count comes up short.

### Ohio State (RekenCrew) ↔ Texas (Big_Ry) — home-and-home
- 2029: at Texas
- 2030: at Ohio State
- Agreed in Discord 2026-12-22. Years and host order were not specified: 2029
  start chosen because Big_Ry had no 2029 request and build rule 5 needs him at
  three H2H games; Texas hosts first because Ohio State already hosts LSU in
  2029.

### Cal (BlueMiniMeaniee) ↔ UCLA (Dway) — **standing annual series**
- 2026: at Cal — played
- 2027: at UCLA — **played (week 1)**
- 2028: at Cal — **played (week 3)**
- 2029: at UCLA
- 2030: at Cal
- **Rolls over automatically.** Treat this as a permanent fixture on every
  season's board, sites alternating, rather than a two-year series needing
  renewal. Odd years at UCLA, even years at Cal, until Josh says otherwise.

---

*Last updated: 2026-12-23 — reconciled against the #main-od-ncaa-27 Discord
thread: Ohio State–Texas, TCU–Oregon and Arkansas–Colorado added for 2029–2030; TCU–LSU and WVU–Cal confirmed by
the coaches. Prior, 2026-12-22: Notre Dame (brian) left the league (2029 board unaffected);
Cal–UCLA made a standing annual series; TCU–LSU added for 2029–2030. Prior: 2028 slate built and written to `main/schedule-data.js`; every
2028 request scheduled; Clemson–Ohio State moved up to 2028–2029; USC–Arkansas
added; LSU–Texas withdrawn.*
