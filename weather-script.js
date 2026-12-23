
let cityInput = document.getElementById("city-input");
let message = document.getElementById("message");
let weatherInfo = document.getElementById("weather-info");
let forecastSection = document.getElementById("forecast-section");
weatherInfo.style.display = "none";
forecastSection.style.display = "none";
function getWeatherDetails(code) {
    if (code === 0) {
        return ["Sunny", "☀️"];
    }
    else if (code === 1 || code === 2) {
        return ["Partly Cloudy", "🌤️"];
    }
    else if (code === 3) {
        return ["Cloudy", "☁️"];
    }
    else if (code === 45 || code === 48) {
        return ["Foggy", "🌫️"];
    }
    else if (code >= 51 && code <= 67) {
        return ["Rainy", "🌧️"];
    }
    else if (code >= 71 && code <= 77) {
        return ["Snowy", "❄️"];
    }
    else if (code >= 80 && code <= 82) {
        return ["Rain Showers", "🌦️"];
    }
    else if (code >= 95) {
        return ["Thunderstorm", "⛈️"];
    }
    else {
        return ["Unknown", "🌡️"];
    }
}
async function searchWeather() {
    let city = cityInput.value.trim();
    if (city === "") {
        message.textContent = "Please enter a city name.";
        weatherInfo.style.display = "none";
        forecastSection.style.display = "none";
        return;
    }
    message.textContent = "Loading weather...";
    weatherInfo.style.display = "none";
    forecastSection.style.display = "none";
    try {
        let locationResponse = await fetch(
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(city) + "&count=1&language=en&format=json"
        );
        if (!locationResponse.ok) {
            throw new Error("Unable to search city.");
        }
        let locationData = await locationResponse.json();
        if (!locationData.results ||
            locationData.results.length === 0) {
            message.textContent = "City not found. Try another name.";
            return;
        }
        let place = locationData.results[0];
        let latitude = place.latitude;
        let longitude = place.longitude;
        let weatherResponse = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=" +
            latitude + "&longitude=" + longitude +
            "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m" +
            "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
            "&forecast_days=3&timezone=auto"
        );
        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather details.");
        }
        let weatherData = await weatherResponse.json();
        let current = weatherData.current;
        document.getElementById("city-name").textContent =
            place.name + ", " + place.country;
        document.getElementById("temperature").textContent =
            current.temperature_2m + " °C";
        document.getElementById("humidity").textContent =
            current.relative_humidity_2m + " %";
        document.getElementById("wind").textContent =
            current.wind_speed_10m + " km/h";
        let details = getWeatherDetails(current.weather_code);
        document.getElementById("condition").textContent =
            details[0];
        document.getElementById("weather-icon").textContent =
            details[1];
        let forecast = document.getElementById("forecast");
        forecast.innerHTML = "";
        let daily = weatherData.daily;
        for (let i = 0; i < daily.time.length; i++) {
            let forecastDetails =
                getWeatherDetails(daily.weather_code[i]);
            let card = document.createElement("div");
            card.className = "forecast-card";
            let date = new Date(daily.time[i] + "T12:00:00");
            card.innerHTML = `
                <h3>${date.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short"
                })}</h3>
                <div class="forecast-icon">
                    ${forecastDetails[1]}
                </div>
                <p>${forecastDetails[0]}</p>
                <p>
                    ${daily.temperature_2m_max[i]}°C /
                    ${daily.temperature_2m_min[i]}°C
                </p>
            `;
            forecast.appendChild(card);
        }
        message.textContent = "";
        weatherInfo.style.display = "block";
        forecastSection.style.display = "block";
    }
    catch (error) {
        message.textContent =
            "Something went wrong. Please try again.";
        weatherInfo.style.display = "none";
        forecastSection.style.display = "none";
    }
}
cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchWeather();
    }
});
