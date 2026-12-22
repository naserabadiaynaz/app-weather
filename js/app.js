const cities = [
    {
        name: "تهران",
        province: "تهران",
        query: "Tehran"
    },
    {
        name: "شیراز",
        province: "فارس",
        query: "Shiraz"
    },
    {
        name: "شیروان",
        province: "خراسان شمالی",
        query: "Shirvan"
    },
    {
        name: "شیرگاه",
        province: "مازندران",
        query: "Shirgah"
    },
    {
        name: "شیرود",
        province: "مازندران",
        query: "Shirud"
    }
];


// Elements

const loadingScreen = document.getElementById("loadingScreen");
const weatherApp = document.getElementById("weatherApp");
const cityInput = document.getElementById("cityInput");
const cityDropdown = document.getElementById("cityDropdown");

const currentTemp = document.getElementById("currentTemp");
const currentCondition = document.getElementById("currentCondition");
const currentIcon = document.getElementById("currentIcon");

const maxTemp = document.getElementById("maxTemp");
const minTemp = document.getElementById("minTemp");

const todayDate = document.getElementById("todayDate");
const forecastList = document.getElementById("forecastList");
const currentClock = document.getElementById("currentClock");

function updateClock() {

    const now = new Date();

    currentClock.textContent = new Intl.DateTimeFormat("fa-IR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).format(now);

}

updateClock();

setInterval(updateClock, 1000);

// SVG icons

const iconPaths = {
    "clear-day": "Sun.svg",
    "clear-night": "Stars.svg",

    "partly-cloudy-day": "Sun cloud.svg",
    "partly-cloudy-night": "Moon cloud.svg",

    "cloudy": "Moon cloud.svg",

    "fog": "Slow winds.svg",

    "drizzle": "Moon cloud little rain.svg",

    "rain": "Moon cloud big rain.svg",

    "snow": "Cloud little snow.svg",

    "thunderstorm": "Cloud zap.svg"
};


// Get icon path

function getIconPath(iconName) {

    const fileName = iconPaths[iconName] || "Moon cloud.svg";

    return `./assets/icons/${encodeURIComponent(fileName)}`;

}


// Current city

let savedCity = null;

try {
    savedCity = JSON.parse(
        localStorage.getItem("selectedCity")
    );
} catch (error) {
    savedCity = null;
}

let selectedCity = cities.find(city =>
    city.name === savedCity?.name &&
    city.province === savedCity?.province
) || cities[0];

// Persian numbers

function toPersianNumber(number) {

    return new Intl.NumberFormat("fa-IR").format(number);

}


// Weather conditions

function getWeatherInfo(code, isDay = true) {

    if (code === 0) {
        return {
            text: "آفتابی",
            icon: isDay ? "clear-day" : "clear-night"
        };
    }

    if (code === 1 || code === 2) {
        return {
            text: "نیمه ابری",
            icon: isDay ? "partly-cloudy-day" : "partly-cloudy-night"
        };
    }

    if (code === 3) {
        return {
            text: "ابری",
            icon: "cloudy"
        };
    }

    if ([45, 48].includes(code)) {
        return {
            text: "مه آلود",
            icon: "fog"
        };
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
        return {
            text: "نم نم باران",
            icon: "drizzle"
        };
    }

    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return {
            text: "بارانی",
            icon: "rain"
        };
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return {
            text: "برفی",
            icon: "snow"
        };
    }

    if ([95, 96, 99].includes(code)) {
        return {
            text: "باران همراه با رعد و برق",
            icon: "thunderstorm"
        };
    }

    return {
        text: "نامشخص",
        icon: "cloudy"
    };

}


// Get city coordinates

async function getCityCoordinates(city) {

    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city.query)}&count=10&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("خطا در دریافت اطلاعات شهر");
    }

    const data = await response.json();

    const results = data.results || [];

    const cityResult = results.find(item => {
        return item.country_code === "IR";
    });

    if (!cityResult) {
        throw new Error("مختصات این شهر پیدا نشد");
    }

    return {
        latitude: cityResult.latitude,
        longitude: cityResult.longitude
    };

}


// Get weather from API

async function getWeather(city) {

    const coordinates = await getCityCoordinates(city);

    const params = new URLSearchParams({

        latitude: coordinates.latitude,
        longitude: coordinates.longitude,

        current: "temperature_2m,weather_code,is_day",

        daily: "temperature_2m_max,temperature_2m_min,weather_code",

        timezone: "auto",
        forecast_days: "7"

    });

    const url =
        `https://api.open-meteo.com/v1/forecast?${params}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("دریافت اطلاعات آب و هوا ناموفق بود");
    }

    return await response.json();

}


// Persian weekday

function getWeekDay(date) {

    const currentDate = new Date(date + "T12:00:00");

    return new Intl.DateTimeFormat("fa-IR", {
        weekday: "long"
    }).format(currentDate);

}


// Persian date

function getPersianDate(date) {

    const currentDate = new Date(date + "T12:00:00");

    return new Intl.DateTimeFormat("fa-IR", {
        calendar: "persian",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(currentDate);

}
function updatePersianDate() {

    const now = new Date();

    todayDate.textContent = new Intl.DateTimeFormat("fa-IR", {
        calendar: "persian",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(now);

}
updatePersianDate();

setInterval(updatePersianDate, 60000);


// Update background

function updateBackground() {

    const now = new Date();

    const hour = now.getHours();

    const isDay = hour >= 6 && hour < 18;

    document.body.classList.toggle("night", !isDay);

}
function checkTimeTheme() {

    updateBackground();

}

checkTimeTheme();

setInterval(checkTimeTheme, 30000);


// Display current weather

function displayCurrentWeather(data) {

    const current = data.current;
    const daily = data.daily;

    const hour = new Date().getHours();

    const isDay = hour >= 6 && hour < 18;

    const weather = getWeatherInfo(
     current.weather_code,
     isDay
    );

updateBackground();

    currentTemp.textContent =
        `${toPersianNumber(Math.round(current.temperature_2m))}°`;

    currentCondition.textContent = weather.text;

    currentIcon.src = getIconPath(weather.icon);

    currentIcon.alt = weather.text;

    maxTemp.textContent =
        `${toPersianNumber(Math.round(daily.temperature_2m_max[0]))}°`;

    minTemp.textContent =
        `${toPersianNumber(Math.round(daily.temperature_2m_min[0]))}°`;

    todayDate.textContent = getPersianDate(
        daily.time[0]
    );

}


// Display forecast

function displayForecast(data) {

    forecastList.innerHTML = "";

    const daily = data.daily;

    for (let i = 1; i < daily.time.length; i++) {

        const weather = getWeatherInfo(
            daily.weather_code[i],
            true
        );

        const row = document.createElement("div");

        row.className = "forecast-row";


        const day = document.createElement("span");

        day.className = "forecast-day";

        day.textContent = getWeekDay(daily.time[i]);


        const icon = document.createElement("img");

        icon.className = "forecast-icon";

        icon.src = getIconPath(weather.icon);

        icon.alt = weather.text;


        const max = document.createElement("span");

        max.className = "forecast-max";

        max.textContent =
            `${toPersianNumber(Math.round(daily.temperature_2m_max[i]))}° حداکثر`;


        const min = document.createElement("span");

        min.className = "forecast-min";

        min.textContent =
            `${toPersianNumber(Math.round(daily.temperature_2m_min[i]))}° حداقل`;


        row.append(day, icon, max, min);

        forecastList.appendChild(row);

    }

}


// Load selected city

async function loadWeather(city) {

    selectedCity = city;

    localStorage.setItem(
    "selectedCity",
    JSON.stringify({
        name: city.name,
        province: city.province
    })
);

    cityInput.value = `${city.name}، ${city.province}`;

    cityDropdown.classList.remove("show");

    loadingScreen.style.display = "flex";

    weatherApp.style.display = "none";

    try {

        const data = await getWeather(city);

        displayCurrentWeather(data);

        displayForecast(data);

        weatherApp.style.display = "block";

    } catch (error) {

        console.error(error);

        weatherApp.style.display = "block";

        currentCondition.textContent =
            "خطا در دریافت اطلاعات";

    } finally {

        loadingScreen.style.display = "none";

    }

}


// Location icon

function createLocationIcon() {

    return `
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
        >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
            <circle cx="12" cy="10" r="2.5"/>
        </svg>
    `;

}


// Display city suggestions

function displayCities(searchText = "") {

    cityDropdown.innerHTML = "";

    const filteredCities = cities.filter(city => {

        const fullName = `${city.name} ${city.province}`;

        return fullName.includes(searchText.trim());

    });

    filteredCities.forEach(city => {

        const option = document.createElement("div");

        option.className = "city-option";

        option.innerHTML = `

            ${createLocationIcon()}
            
            <span>${city.name}، ${city.province}</span>

        `;

        option.addEventListener("click", () => {

            loadWeather(city);

        });

        cityDropdown.appendChild(option);

    });

    if (filteredCities.length > 0) {

        cityDropdown.classList.add("show");

    } else {

        cityDropdown.classList.remove("show");

    }

}


// Search input

cityInput.addEventListener("focus", () => {

    displayCities(
        cityInput.value ===
        `${selectedCity.name}، ${selectedCity.province}`
            ? ""
            : cityInput.value
    );

});


cityInput.addEventListener("input", () => {

    displayCities(cityInput.value);

});
cityInput.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        cityDropdown.classList.remove("show");

        cityInput.blur();

    }

});

// Close dropdown

document.addEventListener("click", event => {

    if (!event.target.closest(".search-wrapper")) {

        cityDropdown.classList.remove("show");

    }

});


// Initial city

loadWeather(selectedCity);