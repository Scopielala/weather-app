// Base URLs for the two API endpoints
const BASE_GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const BASE_WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

// WMO weather code lookup table
// Maps each weather code to a description, emoji icon, and animation class
const WMO_CODES = {
  0:  { description: 'Clear sky',     icon: '☀️',  animation: 'animate-spin'   },
  1:  { description: 'Partly cloudy', icon: '⛅',  animation: 'animate-drift'  },
  2:  { description: 'Partly cloudy', icon: '⛅',  animation: 'animate-drift'  },
  3:  { description: 'Partly cloudy', icon: '⛅',  animation: 'animate-drift'  },
  45: { description: 'Foggy',         icon: '🌫️', animation: 'animate-drift'  },
  48: { description: 'Foggy',         icon: '🌫️', animation: 'animate-drift'  },
  51: { description: 'Drizzle',       icon: '🌦️', animation: 'animate-bounce' },
  53: { description: 'Drizzle',       icon: '🌦️', animation: 'animate-bounce' },
  55: { description: 'Drizzle',       icon: '🌦️', animation: 'animate-bounce' },
  61: { description: 'Rain',          icon: '🌧️', animation: 'animate-bounce' },
  63: { description: 'Rain',          icon: '🌧️', animation: 'animate-bounce' },
  65: { description: 'Rain',          icon: '🌧️', animation: 'animate-bounce' },
  71: { description: 'Snow',          icon: '❄️',  animation: 'animate-drift'  },
  73: { description: 'Snow',          icon: '❄️',  animation: 'animate-drift'  },
  75: { description: 'Snow',          icon: '❄️',  animation: 'animate-drift'  },
  80: { description: 'Rain showers',  icon: '🌦️', animation: 'animate-bounce' },
  81: { description: 'Rain showers',  icon: '🌦️', animation: 'animate-bounce' },
  82: { description: 'Rain showers',  icon: '🌦️', animation: 'animate-bounce' },
  95: { description: 'Thunderstorm',  icon: '⛈️', animation: 'animate-flash'  },
};

// State variables - store raw data for use across functions
let currentTempCelsius = null;
let forecastHighsCelsius = [];
let forecastLowsCelsius = [];
let isCelsius = true;

// DOM element references - grab all elements we need to read or update
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const unitToggle = document.getElementById('unit-toggle');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error-message');
const weatherDisplay = document.getElementById('weather-display');
const statsSection = document.getElementById('stats');
const forecastSection = document.getElementById('forecast');
const weatherIcon = document.getElementById('weather-icon');
const cityNameEl = document.getElementById('city-name');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('weather-description');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');
const uvIndexEl = document.getElementById('uv-index');
const forecastContainer = document.getElementById('forecast-container');
const searchHistoryEl = document.getElementById('search-history');


// Converts a WMO weather code to its description, emoji icon, and animation class
// Reurns a default object if the code is not found in the lookup table
function getWeatherDescription(code) {
    return WMO_CODES[code] || { description: 'Unknown', icon: '🌡️', animation: '' };
}

// Converts a raw UV index number from the API into a human-readable label
function getUVLabel(value) {
    if (value <=2) return 'Low';
    if (value <=5) return 'Moderate';
    if (value <=7) return 'High';
    if (value <=10) return 'Very High';
    return 'Extreme';
}

// Shows the loading indicator and hides all weather sections
function showLoading() {
    loadingEl.classList.add('show');
    errorEl.classList.remove('show');
    weatherDisplay.classList.remove('show');
    statsSection.classList.remove('show');
    forecastSection.classList.remove('show');
}

// Hides the loading indicator
function hideLoading() {
    loadingEl.classList.remove('show');
}

// Displays an error message on the page and hides all weather sections
function showError(message) {
    errorEl.textContent = message;
    errorEl.classList.add('show');
    weatherDisplay.classList.remove('show');
    statsSection.classList.remove('show');
    forecastSection.classList.remove('show');
}

// Fetches latitude, longitude, name and country for a given city name
// Uses the Open-Meteo Geocoding API
async function getCoordinates(city) {
    try {
        const url = `${BASE_GEO_URL}?name=${city}&count=1&language=en&format=json`;
        const response = await fetch(url);
        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            throw new Error('City not found. Please try again');
        }

        return {
            name: data.results[0].name,
            country: data.results[0].country,
            latitude: data.results[0].latitude,
            longitude: data.results[0].longitude,
        };
    } catch (error) {
        throw error;
    }
}

// Fetches current weather and 5 day forecast using latitude and longitude
// Uses the Open-Meteo Forecast API
async function getWeather(lat, lon) {
    try{
        const url = `${BASE_WEATHER_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature&daily=temperature_2m_max,temperature_2m_min,weather_code,uv_index_max&timezone=auto`;
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error('Unable to fetch weather data. Please try again.');
    }
}

// Updates the hero section and stats row with current weather data
function displayCurrentWeather(data, cityName, country) {
  const current = data.current;
  const daily = data.daily;

  const temp = current.temperature_2m;
  const feelsLike = current.apparent_temperature;
  const humidity = current.relative_humidity_2m;
  const windSpeed = current.wind_speed_10m;
  const weatherCode = current.weather_code;
  const uvValue = daily.uv_index_max[0];

  // Store raw Celsius values in state for unit toggle
  currentTempCelsius = temp;

  const weather = getWeatherDescription(weatherCode);
  const uvLabel = getUVLabel(uvValue);

  // Update hero section
  cityNameEl.textContent = `${cityName}, ${country}`;
  temperatureEl.textContent = `${Math.round(temp)}°C`;
  descriptionEl.textContent = `${weather.description} · Feels like ${Math.round(feelsLike)}°C`;

  // Update weather icon and animation
  weatherIcon.textContent = weather.icon;
  weatherIcon.className = 'weather-icon';
  weatherIcon.classList.add(weather.animation);

  // Update stats row
  humidityEl.textContent = `${humidity}%`;
  windSpeedEl.textContent = `${Math.round(windSpeed)} km/h`;
  uvIndexEl.textContent = uvLabel;

  // Reveal sections
  weatherDisplay.classList.add('show');
  statsSection.classList.add('show');
}

// Generates and injects 5 forecast rows into the forecast container
function displayForecast(daily) {
  // Store raw Celsius values in state for unit toggle
  forecastHighsCelsius = daily.temperature_2m_max.slice(0, 5);
  forecastLowsCelsius = daily.temperature_2m_min.slice(0, 5);

  // Clear previous forecast data
  forecastContainer.innerHTML = '';

  for (let i = 0; i < 5; i++) {
    const date = new Date(daily.time[i] + 'T00:00:00');
    const dayName = i === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'long' });

    const weather = getWeatherDescription(daily.weather_code[i]);
    const high = Math.round(daily.temperature_2m_max[i]);
    const low = Math.round(daily.temperature_2m_min[i]);

    const row = document.createElement('div');
    row.classList.add('forecast-row');
    row.innerHTML = `
      <span class="forecast-day">${dayName}</span>
      <span class="forecast-icon">${weather.icon}</span>
      <div class="forecast-temps">
        <p class="temp-high">${high}°</p>
        <p class="temp-low">${low}°</p>
      </div>
    `;

    forecastContainer.appendChild(row);
  }

  forecastSection.classList.add('show');
}

// Main function triggered by the search button and Enter key
// Orchestrates the full search flow from input to display
async function handleSearch() {
    const city = searchInput.value.trim();

    if (!city) {
        showError('Please enter a city name.');
        return;
    }

    showLoading();

    try {
        const location = await getCoordinates(city);
        const weatherData = await getWeather(location.latitude, location.longitude);
        displayCurrentWeather(weatherData, location.name, location.country);
        displayForecast(weatherData.daily);
        saveToHistory(location.name);
    } catch (error) {
        showError(error.message);
    } finally {
        hideLoading();
    }
}

// Trigger search when the Search button is clicked
searchBtn.addEventListener('click', handleSearch);

// Trigger search when the Enter ky is pressed inside the search input
searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        handleSearch();
    }
})

// Converts a Celsius value to Fahrenheit
function convertTemp(celsius) {
    return Math.round((celsius * 9 / 5) + 32);
}

// Switches displayed temperature between Celsius and Fahrenheit
// Does not re-fetch any data - converts existing values in memory
function toggleUnits() {
    isCelsius = !isCelsius;
    unitToggle.textContent = isCelsius ? '°C / °F' : '°F / °C';

    if (currentTempCelsius === null) return;

    const unit = isCelsius ? '°C' : '°F';
    const displayedTemp = isCelsius ? Math.round(currentTempCelsius) : convertTemp(currentTempCelsius);
    temperatureEl.textContent = `${displayedTemp}${unit}`;

    const forecastRows = document.querySelectorAll('.forecast-row');
  forecastRows.forEach((row, index) => {
    const high = isCelsius ? Math.round(forecastHighsCelsius[index]) : convertTemp(forecastHighsCelsius[index]);
    const low = isCelsius ? Math.round(forecastLowsCelsius[index]) : convertTemp(forecastLowsCelsius[index]);
    row.querySelector('.temp-high').textContent = `${high}°`;
    row.querySelector('.temp-low').textContent = `${low}°`;
  });

}

unitToggle.addEventListener('click', toggleUnits);

// saves a city to localStorage, keeping only the last 5 unique cities
function saveToHistory(cityName) {
    let history = JSON.parse(localStorage.getItem('weatherSearchHistory')) || [];

    // Remove the city if it already exists, so it can move to the front
    history = history.filter((city) => city !== cityName);

    // Add the new city to the front of the list
    history.unshift(cityName);

    // Keep only the 5 most recent cities
    history = history.slice(0, 5);

    localStorage.setItem('weatherSearchHistory', JSON.stringify(history));
    renderSearchHistory();
}

// Reads search history from localStorage and renders it as clickable buttons
function renderSearchHistory(){
    const history = JSON.parse(localStorage.getItem('weatherSearchHistory')) || [];

    searchHistoryEl.innerHTML = '';

    history.forEach((city) => {
        const btn = document.createElement('button');
        btn.classList.add('history-btn');
        btn.textContent = city;
        btn.addEventListener('click', () => {
            searchInput.value = city;
            handleSearch();
        });
        searchHistoryEl.appendChild(btn);
    });
}

renderSearchHistory();

// Detects the user's location on page load and shows local weather automatically
// Falls back gracefully if permission is denied or geolocation is unavailable
function loadWeatherByLocation() {
    if (!navigator.geolocation) {
         // Browser doesn't support geolocation, let user search manualy
    return
}

navigator.geolocation.getCurrentPosition(
    async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        showLoading();

        try {
            const weatherData = await getWeather(lat, lon);
            displayCurrentWeather(weatherData, 'Your Location', '');
            displayForecast(weatherData.daily);
        } catch (error) {
            showError('Unable to load local weather. Please search manually.');
        } finally {
            hideLoading();
        }
    },
    (error) => {
        if (error.code === 1) {
            showError('Location access denied. Please search for a city.');
        } else {
            showError('Could not detect location. Please search manually');
        }
    }
);

}

// Run automatically when the page loads
loadWeatherByLocation();




