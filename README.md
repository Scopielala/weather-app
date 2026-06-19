# Weather App

**Name:** Ayodeji Aliu<br>
**Student ID:** ALT/SOE/BAR/026/0076

## About

This is a weather application built for the WEB 100–106 project at AltSchool
Africa, using HTML, CSS, and vanilla JavaScript. The app uses the Open-Meteo
API in a two-step flow, first converting a searched city name into
coordinates via the Geocoding API, then using those coordinates to fetch
current weather and a 5-day forecast via the Forecast API. WMO weather codes
returned by the API are mapped to human-readable descriptions, emoji icons,
and CSS animations.

In addition to the core requirements, the app implements
all four bonus features: automatic geolocation on page load, a °C/°F unit
toggle that converts temperatures without re-fetching data, a search history
stored in localStorage showing the last 5 searched cities, and animated
weather icons using CSS keyframes.
