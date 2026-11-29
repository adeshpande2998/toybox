# Toybox

Offline tablet app for the SDSC red/blue balls information-acquisition task (colour check, executive-function battery, practice, 16 paid sections, rating exercise).

- **Field use:** see `README_FIELD_GUIDE.md`.
- **Testing:** open `index.html?dev=1` (jump menu to any section or task) and add `&demo=1` for short sections, e.g. `https://<user>.github.io/toybox/?dev=1&demo=1`.
- **Researcher PIN:** set in `researcherPin` near the top of `index.html`. Change it before fieldwork.
- When you change anything, bump `APP_VERSION` in `index.html` and `CACHE` in `sw.js` together.
- Audio prompts go in `prompts/<lang>/` (see `prompts/README.txt`).
- No participant data is ever committed here: the app stores data on the tablet and exports zip files.
