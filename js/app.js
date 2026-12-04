const weather = {
    temperature: 24,
    description: "آفتابی",
    min: 18,
    max: 28
};

function renderCurrent(weatherData) {

    const temperatureElement = document.querySelector(".temperature");
    temperatureElement.textContent = weatherData.temperature;

    const descriptionElement = document.querySelector(".description");
    descriptionElement.textContent = weatherData.description;

    const minElement = document.querySelector(".min");
    minElement.textContent = weatherData.min;

    const maxElement = document.querySelector(".max");
    maxElement.textContent = weatherData.max;

}

renderCurrent(weather);
