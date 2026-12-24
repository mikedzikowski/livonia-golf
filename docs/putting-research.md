# Putting: research and what the game does (22 Dec 2026)

## Benchmarks used
- PGA Tour one-putt rates: 3 ft 96-99%, 5 ft 77-81%, 8 ft 50-53%, 10 ft 38-40%, 15 ft 23%, 20 ft 15%, 30 ft 7%, 40 ft 4%. Expected putts 1.98 from 30 ft and 2.06 from 40 ft. (golf.com make-percentage piece; ShotLink table via golfmagic.com)
- Hole capture: the faster the ball arrives, the less of the cup it can use; a putt rolling 1.5 ft past uses about 25% less hole (TrackMan data via golf.com). Front-edge limit about 1.31 m/s (Holmes 1991, via paulhurrion.com).
- Break: about 10 in on a 10 ft putt across a 2% slope at stimp 10 (usgtf.com); most holes are cut on 1-2% slopes.
- Aids in other games: grid with moving beads, grid without beads, or off (EA); one putt preview per stroke (2K); EA fades the grid once the ball is struck.

## Measured in the game
- Slope within 10 ft of the hole: median 1.4%, 90th percentile 2.3% (Fox Creek, 144 spots).
- Break on 10 ft putts: 4.7 in across roughly 1% side slope, 10.6 in across roughly 2%.
- Green speed works out to about 9.7 on the stimpmeter.
- Capture rule already matched the TrackMan figure (about 3.3 in of hole at 1.5 ft past), so it is unchanged.

## Changes
- Line is now decided mostly by the direction tap, with a smaller random part (before, random scatter was about six times larger than the tap's effect, so good and average tappers holed the same number).
- Tier targets for an average tapper with a correct read (measured, 252 putts per distance):
  - College: 3 ft 100, 5 ft 99, 8 ft 79, 10 ft 69, 15 ft 39, 20 ft 26, 30 ft 11
  - Developmental: 100, 94, 71, 48, 26, 18, 10
  - Tour: 98, 81, 47, 33, 23, 9, 6 (set to the PGA Tour table)
- Given putts: inside 2.5 ft on College, 1.5 ft on Developmental, none on Tour. Each counts a stroke.
- After a miss: "Missed 4 in left · 1.5 ft past" or "Left it 2 ft short".
- Aids: static slope arrows and coloured grid only while lining up; plain aim line that turns gold on the read line (not on Tour). Moving dots, curved preview and end ring removed.
- Simulated Fox Creek rounds (14 each): College sharp 65.1 / average 69.5; Developmental 67.6 / 72.2; Tour 72.5 / 76.6.

## Not done
- Course-specific green speeds (faster greens at Tullymore and Arcadia).
- Grain, and wet greens beyond the existing slow-down.

## Second pass (22 Dec 2026): how other apps do the stroke, and shot cameras
- Golf Clash and Ultimate Golf: no timing meter for pace. The player sets power and line by dragging while a path line shows where the putt goes; the hole glows or the flag lifts when the path drops; then one timing needle for the strike. WGT uses a blank meter plus a "Putter Pal" scale, and players lean on a reverse view.
- Built: on the green, drag up or down for pace and left or right for line (or drag the distance bar). The line shows where that putt finishes, turns gold and lights the hole when it drops, then one direction-timing tap strikes it. Tour shows only the first half of the line and never lights the hole.
- Measured after the change (average tapper who finds the line, 180 putts per distance): College 5 ft 100, 8 ft 88, 10 ft 72, 15 ft 46, 20 ft 34; Developmental 93, 74, 53, 27, 19; Tour 87, 59, 33, 20, 19.
- Cameras: EA ships three (Follow, Pro: behind the golfer until it lands, Broadcast) because preference varies; forum players ask for golfer view through the first half of the flight, then a downrange camera. Built as a setting: TV (default; golfer view to the top of the flight, then the clearest of six cameras around the landing area), Golfer, Follow.

## Third pass (22 Dec 2026): pull back and release
Mike chose pull-back-and-release with the exact path shown. On the green: press anywhere, pull down for pace, slide sideways for line; a ribbon shows where that putt rolls and stops; the hole lights and the ribbon turns gold when it will drop; let go to putt. While the pull is held the line drifts side to side (College ±0.9°, Developmental ±1.5°, Tour ±1.9°, scaled down inside 15 ft), so the skill is letting go while the hole is lit. Random scatter is cut to a small amount so a lit hole nearly always drops. Tour shows the first half of the ribbon and never lights the hole. Not yet measured: human make rates and round scores under this control.

## Fourth pass (24 Dec 2026)
The drifting line made aiming hard. Golf Clash and Golf Rival keep the path line fixed and put the timing on a separate needle: release when it is centred, and a miss sends the ball off to that side. Built: the ribbon no longer moves; once the pull is on, a marker sweeps the release bar (College 3.4 s per cycle, Developmental 2.7, Tour 2.1); letting go inside the centre zone costs almost nothing. Sideways movement is ignored while pulling mostly straight back, and the pull is longer (300 px full scale). The flagstick is removed while putting from the green. Wind now follows a height profile (lighter near the ground): 15 mph costs a driver 26 yd into it and a full wedge 15, but a half wedge 1 and a chip nothing.
