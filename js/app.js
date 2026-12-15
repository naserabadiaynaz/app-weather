const cities = {

  sanandaj: {
    name: "سنندج",
    latitude: 35.3116,
    longitude: 46.9965
  },

  tehran: {
    name: "تهران",
    latitude: 35.6892,
    longitude: 51.3890
  }

}; 
function getWeatherUrl(city) {

  const params = new URLSearchParams({

    latitude: city.latitude,
    longitude: city.longitude,

    current: "temperature_2m,weather_code",

    daily: "temperature_2m_min,temperature_2m_max,weather_code",

    timezone: "auto",

    forecast_days: "7"

  });

    return `https://api.open-meteo.com/v1/forecast?${params}`;

}
async function fetchWeather(city) {

  const weatherStatus =
    document.querySelector("#weatherStatus");

  weatherStatus.hidden = false;
  weatherStatus.textContent = "در حال دریافت اطلاعات...";

  try {

    const response = await fetch(getWeatherUrl(city));

    if (!response.ok) {
      throw new Error("خطا در دریافت اطلاعات");
    }

    const data = await response.json();

    console.log(data);

    weatherStatus.hidden = true;

    return data;

  } catch (error) {

    weatherStatus.textContent =
      "دریافت اطلاعات ناموفق بود. اتصال اینترنت را بررسی کنید.";

    console.error(error);

  }

}
function getWeatherInfo(code) {

  if (code === 0) {
    return { description: "آفتابی", icon: "☀️" };
  }

  if ([1, 2].includes(code)) {
    return { description: "نیمه‌ابری", icon: "🌤️" };
  }

  if (code === 3) {
    return { description: "ابری", icon: "☁️" };
  }

  if ([45, 48].includes(code)) {
    return { description: "مه‌آلود", icon: "🌫️" };
  }

  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return { description: "بارانی", icon: "🌧️" };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { description: "برفی", icon: "❄️" };
  }

  if ([95, 96, 99].includes(code)) {
    return { description: "طوفانی", icon: "⛈️" };
  }

  return { description: "نامشخص", icon: "🌡️" };

}
function formatWeatherData(data) {

  const current = data.current;
  const daily = data.daily;

  const todayWeather = getWeatherInfo(
    current.weather_code
  );

  const today = {
    temperature: current.temperature_2m,
    description: todayWeather.description,
    min: daily.temperature_2m_min[0],
    max: daily.temperature_2m_max[0]
  };

  const forecast = [];

  for (let i = 1; i < 7; i++) {

    const weather = getWeatherInfo(
      daily.weather_code[i]
    );

    forecast.push({
      day: new Date(
        daily.time[i]
      ).toLocaleDateString("fa-IR", {
        weekday: "long"
      }),

      icon: weather.icon,

      min: daily.temperature_2m_min[i],

      max: daily.temperature_2m_max[i]
    });

  }

  return { today, forecast };

}
const temperatureElement =
  document.querySelector(".temperature");

const descriptionElement =
  document.querySelector(".description");

const minElement =
  document.querySelector(".min");

const maxElement =
  document.querySelector(".max");

const cityNameElement =
  document.querySelector("#cityName");

const cityButton =
  document.querySelector("#cityButton");

const cityMenu =
  document.querySelector("#cityMenu");

const cityOptions =
  document.querySelectorAll(".city-option");

const forecastContainer =
  document.querySelector("#forecastContainer");

const todayDate =
  document.querySelector("#todayDate");
  function renderCurrent(weatherData) { 

 temperatureElement.textContent =
 weatherData.temperature; 

 descriptionElement.textContent =
 weatherData.description; 

 minElement.textContent =
 weatherData.min; 

 maxElement.textContent =
 weatherData.max; 

}
function renderForecast(forecast) { 
 forecastContainer.innerHTML = "";

 for (const day of forecast) { 

 const row = document.createElement("div"); 

 row.classList.add("forecast-row");


 const dayName = document.createElement("span"); 

 dayName.classList.add("forecast-day"); 

 dayName.textContent = day.day;


 const icon = document.createElement("span"); 

 icon.classList.add("forecast-icon"); 

 icon.textContent = day.icon;


 const min = document.createElement("span"); 

 min.classList.add("forecast-min"); 

 min.textContent = day.min + "°";


 const max = document.createElement("span"); 

 max.classList.add("forecast-max"); 

 max.textContent = day.max + "°";

 row.appendChild(dayName); 

 row.appendChild(icon); 

 row.appendChild(min); 

 row.appendChild(max);

 forecastContainer.appendChild(row); 

 } 

}
cityButton.addEventListener("click", function() { 

 cityMenu.hidden = !cityMenu.hidden; 

 cityButton.setAttribute(
 "aria-expanded",
 String(!cityMenu.hidden)
 ); 

});
async function loadCityWeather(selectedCity) {

  const cityData = cities[selectedCity];

  cityNameElement.textContent = cityData.name;
  document.querySelector(".temperature").textContent = "--";
  document.querySelector(".description").textContent = "در انتظار اطلاعات...";
  document.querySelector(".min").textContent = "--";
  document.querySelector(".max").textContent = "--";
  document.querySelector("#forecastContainer").innerHTML = "";

  const data = await fetchWeather(cityData);

  if (!data) {
    return;
  }

  const weather = formatWeatherData(data);

  renderCurrent(weather.today);

  renderForecast(weather.forecast);

}


// Select City

cityOptions.forEach(function(option) {

  option.addEventListener("click", async function() {

    const selectedCity = option.dataset.city;

    await loadCityWeather(selectedCity);

    cityMenu.hidden = true;

    cityButton.setAttribute("aria-expanded", "false");

  });

});


// Initial Weather

loadCityWeather("sanandaj");


// Display Current Date

todayDate.textContent =
  new Date().toLocaleDateString("fa-IR");