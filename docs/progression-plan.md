# Progression plan: golfer levels, equipment and course unlocks

Status: plan only. Nothing here is built yet. Written 20 Dec 2026 on the `dev` branch.

## Why

- Players still say the game is too hard.
- There is no reason to come back beyond the leaderboard.
- Goal: reward play. A golfer who keeps playing should feel the game get more forgiving, get better gear, and open new courses.

## What other golf games do

| Game | How the golfer improves | Gear | What unlocks |
|---|---|---|---|
| PGA TOUR 2K25 | XP from rounds raises a level; each level gives attribute points toward a capped overall rating. Five skill trees: Tee, Approach, Recovery, Bunker, Green. A permanent "archetype" sets the starting strengths. | Clubs and balls earn their own experience and level up; "fittings" tune them. | Skills and shot types. |
| EA SPORTS PGA TOUR | XP from holes, challenges and tournaments; skill points go into Power, Driving, Approach, Short Game, Putting. You cannot max everything. | Club and ball "specs" change attributes. | 12 of 20 shot types unlock through career play. |
| Golf Clash | No golfer stats; all progress is in clubs. | Each club has Power, Accuracy, Top Spin, Back Spin, Curl and Ball Guide (how much of the shot path you are shown), raised by upgrades. | Higher "tours" (courses and stakes) unlock as you advance, and better clubs unlock per tour. |

Sources: 2K's MyPLAYER page (https://pgatour.2k.com/2k25/up-your-game/myplayer/), EA's career deep dive (https://www.ea.com/games/ea-sports-pga-tour/pga-tour/news/ea-sports-pga-tour-career-mode-deep-dive) and how-to-play help (https://help.ea.com/en/articles/ea-sports-pga-tour/ea-sports-pga-tour/how-to-play/), Miniclip's Golf Clash club stats article (https://support.miniclip.com/hc/en-us/articles/360048103134).

Three patterns worth copying:

1. **Small, capped bonuses in a few named skills.** Five skills, limited points, so every golfer ends up different.
2. **Gear that helps a little and shows a lot.** The stat that players value most in Golf Clash is Ball Guide, which is information, not power.
3. **Courses as the big reward.** New places to play are a stronger pull than another 2% accuracy.

One pattern to avoid: paying real money for power. Everything here is earned by playing.

## Design for Livonia Golf

### 1. Fix the starting point first

Progression must not make a new player's first round harder than it is today. Proposal:

- A level 1 golfer plays slightly easier than today's Classic (about 10% less scatter).
- Skills and gear then take scatter down further, to a hard cap.
- The three difficulty tiers stay as the way to make it harder again (see "Tiers" below).

### 2. XP and levels

XP is awarded by the server when a round or hole is posted, so a phone cannot grant itself XP.

| Action | XP |
|---|---|
| Hole completed | 10 |
| Par / birdie / eagle or better | +5 / +15 / +40 |
| Fairway hit, green in regulation, one-putt | +3 each |
| Round finished (9 / 18 holes) | +25 / +60 |
| First round on a course | +100 |
| First round of the day | +40 |
| Group round with at least one other real player | +30 |

A typical 18 holes is 350 to 550 XP. Levels 1 to 30. XP to reach the next level is `250 + 90 x level`. At 450 XP a round that is about level 5 after 4 rounds, level 10 after 14, level 20 after 49, and level 30 after about 100.

### 3. Skills (one point per level, five skills, each 0 to 10)

30 points across 50 slots, so nobody maxes everything.

| Skill | Effect per point | At 10 points | Game value it changes |
|---|---|---|---|
| Power | +0.8 yd driver carry, scaled down through the bag | +8 yd driver | club carry table |
| Driving | 3% less direction scatter on tee shots | 30% less | `DIFFP.th` on the tee |
| Approach | 3% less distance scatter from fairway, +1% spin | 30% less, +10% spin | `DIFFP.ds`, `spinOf` |
| Short game | 3% less scatter inside 100 yd; rough and sand cost 3% less | 30% less | lie factors, wedge scatter |
| Putting | 3% less putt scatter; wider cup tolerance on pace | 30% less | `DIFFP.pu`, `DIFFP.pp` |

### 4. Pro shop (equipment)

Bought with coins earned from play (about 1 coin per 10 XP). No real money. Invented brand names only; real brands only with their agreement.

| Slot | Tiers | What it does |
|---|---|---|
| Driver | Starter, Tour, Signature | +4 / +8 yd and a slightly wider timing zone |
| Irons | Starter, Tour, Signature | tighter distance, 5% / 10% |
| Wedges | Starter, Tour, Signature | more spin, 5% / 10% |
| Putter | Starter, Tour, Signature | wider direction zone on putts |
| Ball | Distance, Spin, Wind | pick one trade-off, not a straight upgrade |
| Rangefinder | one upgrade | longer shot-path preview and plays-like yardage on approaches |

Gear also changes how the avatar looks (club heads, bag, hat and shirt options by level), so progress is visible to partners in group play.

### 5. Caps and balance

- Skills plus gear together: at most 40% less scatter and +16 yd of driver carry.
- Target scores at Fox Creek on Classic, measured with the built-in simulator before release: level 1 around 74 for a sharp player, fully built around 68.
- Leaderboards show the golfer's level and tier next to each score.

### 6. Tiers (already on the to-do list)

Relaxed, Classic and Tour become NCAA Golf, Korn Ferry Tour and PGA Tour. A higher tier removes aids and adds scatter, and pays more XP (x1.0, x1.25, x1.6). That gives strong golfers a reason to move up instead of farming an easy setting. Note: those names are other organizations' trademarks; safer fallbacks are College, Developmental and Tour.

### 7. Course unlocks

| Course | Where | Unlock |
|---|---|---|
| Fox Creek, Whispering Willows, Idyl Wyld | Livonia | open |
| The Dream, The Nightmare | West Branch | open (needed for the Dudes Only event) |
| Tullymore | Stanwood, MI | level 8 |
| Arcadia Bluffs South Course | Arcadia, MI | level 14 |
| Arcadia Bluffs (Bluffs Course) | Arcadia, MI | level 20 |

An alternative or addition: unlock by feat, such as "break 80 at Fox Creek".

Building these three courses:

- Same pipeline as the existing five: mapped holes, USGS elevation, aerial imagery, tree detection, scorecards.
- Not yet checked: whether their holes are mapped well enough. The map service did not respond when I tried on 20 Dec; this is the first task.
- Arcadia needs new work: large elevation change on the bluff, Lake Michigan as the backdrop, fescue rough, very few trees, sod-wall bunkers on the South Course.
- These are well-known resorts. Using their names and layouts publicly is the same question as the existing courses, at higher visibility.

### 8. Where progress is stored

- XP, level, skills, gear and coins live in the `players` table in Supabase and change only through server functions.
- Today a golfer is tied to one phone. Progress worth 50 rounds should not be lost with a phone, so Google sign-in (already an issue) should land before or with the pro shop.

## Phases

1. **Levels.** Server-side XP on posted rounds, level badge on the home screen and leaderboard, easier level 1 baseline. Measure with the simulator.
2. **Skills.** Skill screen, effects wired into the shot model, caps, re-measure.
3. **Pro shop.** Coins, gear, avatar changes.
4. **Courses.** Check map coverage, build Tullymore, then Arcadia South, then Arcadia Bluffs; unlock rules.
5. **Tiers rename and XP multipliers.**

## Decisions (Mike, 20 Dec 2026)

1. Courses unlock by level and by feats, both.
2. Boosts apply in group rounds.
3. Tier names: College, Developmental, Tour.
4. Start with levels and the easier baseline; build the slope grid and pin tags.

## Built so far (dev only unless noted)

- Server-side XP and levels: awarded when a round is posted; earlier rounds were credited once. XP is simplified for now to holes played, round bonus, strokes relative to par, first round on a course, first round of the day, and the tier multiplier. Per-hole birdie, fairway and green bonuses are not in yet.
- Level and XP bar on the home screen, level on golfer chips and on the public leaderboard.
- Tiers renamed to College, Developmental, Tour, with their XP multipliers shown.
- Baseline scatter reduced 10% on every tier (also on the live site).
- Pin tag, aim-point tag and a slope grid coloured by steepness.

Still open: whether The Dream and The Nightmare stay open after the event, and whether leaderboards should be split by level band.

## Courses added (22 Dec 2026)

Tullymore, St. Ives (Stanwood), Arcadia Bluffs and Arcadia Bluffs South are built from OpenStreetMap, USGS elevation and USGS aerial photos, with official scorecard yardages and handicaps. They are open to everyone for now; level unlocks come later. Known gaps: Arcadia South has no mapped tee boxes (tees placed from card yardages), several Arcadia fairways are synthesized along the hole line, and Lake Michigan is only the strip visible in the aerial photo.
