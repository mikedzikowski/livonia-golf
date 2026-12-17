# Livonia Golf

Courses: Fox Creek, Whispering Willows and Idyl Wyld (Livonia, MI), plus The Dream and The Nightmare (West Branch, MI).

Static site: no build step. Serve this folder as-is.

- `index.html`, `game.js`, `three.min.js`: the game
- `courses/`: course geometry and elevation (OpenStreetMap, USGS)
- `assets/`: aerial ground photos (USGS), tree models and textures
- `landmarks.json`: course landmarks added by hand (bell on Fox Creek 7, trees on 9)
- `CNAME`: custom domain for GitHub Pages (golf.mikedzikowski.com)

Scores and golfers are stored in each visitor's browser. Live weather comes from Open-Meteo.

Map data (c) OpenStreetMap contributors. Imagery and elevation: USGS. Tree models: EZ-Tree (MIT). three.js (MIT).
