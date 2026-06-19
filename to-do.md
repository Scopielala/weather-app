# Weather App — To-Do

**AltSchool Africa · WEB 100–106 | Deadline: 23rd June, 2026**

---

## Phase 0 — Project Setup

- [x] Create `weather-app` folder
- [x] Create `index.html`, `styles.css`, `script.js`, `README.md`
- [x] Open folder in VS Code
- [x] Install Live Server extension

---

## Phase 1 — HTML Structure (`index.html`)

- [ ] HTML5 boilerplate (doctype, lang, meta charset, viewport, title)
- [ ] Link `styles.css` in `<head>`
- [ ] `<header>` — app title, search input, search button, unit toggle button
- [ ] `<div id="search-history">` — below header, empty (JS populates it)
- [ ] `<main>` wrapping all sections below
- [ ] `<p id="loading">` — hidden by default
- [ ] `<p id="error-message">` — hidden by default
- [ ] `<section id="weather-display">` — icon, city name, temperature, description
- [ ] `<section id="stats">` — humidity, wind speed, UV index (3 columns)
- [ ] `<section id="forecast">` — title + empty `<div id="forecast-container">`
- [ ] `<script src="script.js">` at bottom of `<body>`

---

## Phase 2 — CSS Styling (`styles.css`)

- [ ] Base reset (`box-sizing`, `margin`, `padding`, `font-family`)
- [ ] Body and page centering (`max-width: 480px`, `margin: 0 auto`)
- [ ] Header (`#1A3C5E` background, flex layout)
- [ ] Search input and search button styles
- [ ] Search button hover + `transition: all 0.2s ease`
- [ ] Unit toggle button styles + hover
- [ ] Search history container + `.history-btn` styles + hover
- [ ] Loading and error states (hidden by default, `.show` class reveals them)
- [ ] Hero section (`#2E86AB` background, centred text)
- [ ] Weather icon — `font-size: 48px`, `display: inline-block`
- [ ] `@keyframes` animations — `spin`, `bounce`, `drift`, `flash`
- [ ] Animation classes — `.animate-spin`, `.animate-bounce`, `.animate-drift`, `.animate-flash`
- [ ] Stats row — 3-column grid
- [ ] Forecast section + `.forecast-row` styles
- [ ] Forecast row hover + `transition: all 0.2s ease`
- [ ] `@media (max-width: 480px)` — mobile adjustments

---

## Phase 3 — JavaScript (`script.js`)

- [ ] API URL constants (`BASE_GEO_URL`, `BASE_WEATHER_URL`)
- [ ] `WMO_CODES` lookup table (code → description, icon, animation class)
- [ ] State variables (`currentTempCelsius`, `forecastHighsCelsius`, `forecastLowsCelsius`, `isCelsius`)
- [ ] DOM element references (all `getElementById` calls at the top)
- [ ] `getWeatherDescription(code)` — WMO code → description, icon, animation
- [ ] `getUVLabel(value)` — UV number → Low / Moderate / High / Very High / Extreme
- [ ] `showLoading()` and `hideLoading()`
- [ ] `showError(message)`
- [ ] `getCoordinates(city)` — async, hits Geocoding API, returns lat/lon/name/country
- [ ] `getWeather(lat, lon)` — async, hits Forecast API with full parameter URL
- [ ] `displayCurrentWeather(data, cityName, country)` — updates hero + stats DOM
- [ ] `displayForecast(daily)` — generates and injects 5 forecast rows
- [ ] `handleSearch()` — main async function, ties everything together
- [ ] Click listener on search button
- [ ] `keydown` Enter listener on search input
- [ ] `convertTemp(celsius)` — converts to °F
- [ ] `toggleUnits()` — switches display without re-fetching
- [ ] Click listener on unit toggle button
- [ ] `saveToHistory(cityName)` — writes to localStorage, caps at 5
- [ ] `renderSearchHistory()` — reads localStorage, renders history buttons
- [ ] `loadWeatherByLocation()` — geolocation on page load
- [ ] Call `renderSearchHistory()` and `loadWeatherByLocation()` on page load

---

## Phase 4 — Testing

- [ ] Valid city search works end to end
- [ ] Invalid city shows error message
- [ ] Empty search input shows error
- [ ] Enter key triggers search
- [ ] Loading state appears during fetch
- [ ] Geolocation fires on page load (allow + deny)
- [ ] Unit toggle switches all temperatures
- [ ] Search history saves, renders, and persists after refresh
- [ ] Animated icon plays and updates per weather condition
- [ ] Responsive layout at 480px and below

---

## Phase 5 — Cleanup

- [ ] Every function has a comment explaining what it does
- [ ] Remove all `console.log()` debug statements
- [ ] Check for unused variables or dead code
- [ ] Consistent indentation across all three files

---

## Phase 6 — README.md

- [ ] Full name and student ID
- [ ] One paragraph describing how the app was built

---

## Phase 7 — GitHub and Submission

- [ ] `git init`, `git add .`, `git commit`
- [ ] Create public GitHub repo (`weather-app`)
- [ ] Push code to GitHub
- [ ] Enable GitHub Pages
- [ ] Confirm live link works
- [ ] Submit repo URL and live link to submission form
