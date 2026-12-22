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
