import { fetchWeather } from './api.js';
import { saveCity, loadCity } from './storage.js';
import { getWeatherMood } from './weatherMapper.js';
import { fetchForecast } from "./api.js";


const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherContainer = document.getElementById('weatherContainer');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');

const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
// const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
// const weatherMain = (data.weatherMain || "Clear").trim();
// const weatherIcon = document.getElementById('weatherIcon');

async function displayWeather(city) {
  try {
    errorDiv.classList.add('hidden');
    loading.classList.remove('hidden');
    weatherContainer.classList.add('hidden');

    const data = await fetchWeather(city);
    console.log("✅ Weather data:", data);

    // 🌤️ Weather-based background
    const weatherMain = data.weatherMain;
    const mood = getWeatherMood(weatherMain);

    document.body.style.backgroundImage = `url(${mood.bg})`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";

    // Mood text (safe check)
    if (mood.text.length > 0) {
      document.getElementById("weatherMood").textContent =
        mood.text[Math.floor(Math.random() * mood.text.length)];
    }

    // UI updates
    cityName.textContent = data.city;
    temperature.textContent = `Temperature: ${data.temperature}°C`;
    humidity.textContent = `Humidity: ${data.humidity}%`;
    wind.textContent = `Wind Speed: ${data.wind} m/s`;
await displayForecast(city);
    weatherContainer.classList.remove('hidden');
    saveCity(city);

  } catch (error) {
    console.error(error);
    errorDiv.textContent = error.message;
    errorDiv.classList.remove('hidden');
  } finally {
    loading.classList.add('hidden');
  }
}


async function displayForecast(city) {
  const forecastSection = document.getElementById("forecast");
  const forecastContainer = document.getElementById("forecastContainer");

  forecastContainer.innerHTML = "";

  const list = await fetchForecast(city);

  const dailyData = {};

  list.forEach(item => {
    const date = new Date(item.dt_txt).toDateString();

    if (!dailyData[date]) {
      dailyData[date] = {
        min: item.main.temp_min,
        max: item.main.temp_max,
        icon: item.weather[0].icon
      };
    } else {
      dailyData[date].min = Math.min(dailyData[date].min, item.main.temp_min);
      dailyData[date].max = Math.max(dailyData[date].max, item.main.temp_max);
    }
  });

  // Get only next 5 days
  Object.entries(dailyData)
    .slice(0, 5)
    .forEach(([date, info]) => {
      const day = new Date(date).toLocaleDateString("en-US", {
        weekday: "short"
      });

      const card = document.createElement("div");
      card.className = "forecast-card";

      card.innerHTML = `
        <h4>${day}</h4>
        <img src="https://openweathermap.org/img/wn/${info.icon}@2x.png" />
        <p class="temp-range">
          ${Math.round(info.min)}°C / ${Math.round(info.max)}°C
        </p>
      `;

      forecastContainer.appendChild(card);
    });

  forecastSection.classList.remove("hidden");
}

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) displayWeather(city);
});

window.addEventListener('load', () => {
  const savedCity = loadCity();
  if (savedCity) {
    displayWeather(savedCity);
  }
});
