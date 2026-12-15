const cities = { 

 sanandaj: { 

 name: "سنندج", 

 today: {
 temperature: 12,
 description: "ابری",
 min: 7,
 max: 16
 }, 

 forecast: [ 

 { day: "شنبه", icon: "☀️", min: 7, max: 16 }, 

 { day: "یکشنبه", icon: "🌤️", min: 8, max: 18 }, 

 { day: "دوشنبه", icon: "☁️", min: 6, max: 14 }, 

 { day: "سه‌شنبه", icon: "🌧️", min: 5, max: 12 }, 

 { day: "چهارشنبه", icon: "☀️", min: 9, max: 19 }, 

 { day: "پنجشنبه", icon: "🌤️", min: 10, max: 20 } 
 ] 

 },


 tehran: { 

 name: "تهران", 

 today: {
 temperature: 22,
 description: "آفتابی",
 min: 15,
 max: 27
 }, 

 forecast: [ 

 { day: "شنبه", icon: "☀️", min: 15, max: 27 }, 

 { day: "یکشنبه", icon: "☀️", min: 16, max: 28 }, 

 { day: "دوشنبه", icon: "🌤️", min: 14, max: 25 }, 

 { day: "سه‌شنبه", icon: "☁️", min: 13, max: 23 }, 

 { day: "چهارشنبه", icon: "🌧️", min: 12, max: 20 }, 

 { day: "پنجشنبه", icon: "☀️", min: 16, max: 29 } 

 ] 

 } 

};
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
cityOptions.forEach(function(option) { 

 option.addEventListener("click", function() { 

 const selectedCity = option.dataset.city; 

 const cityData = cities[selectedCity];

 cityNameElement.textContent = cityData.name;

 renderCurrent(cityData.today); 

 renderForecast(cityData.forecast);

 cityMenu.hidden = true; 

 cityButton.setAttribute("aria-expanded", "false"); 

 }); 

});
const initialCity = cities.sanandaj; 

cityNameElement.textContent = initialCity.name; 

renderCurrent(initialCity.today); 

renderForecast(initialCity.forecast);

todayDate.textContent =
 new Date().toLocaleDateString("fa-IR");