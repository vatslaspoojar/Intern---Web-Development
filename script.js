/* =========================================
   TASK 4
   ASYNCHRONOUS JAVASCRIPT & RESTFUL APIs
   WEATHER DASHBOARD
========================================= */


/* GET HTML ELEMENTS */

const searchForm =
    document.getElementById("searchForm");

const cityInput =
    document.getElementById("cityInput");

const searchButton =
    document.getElementById("searchButton");

const statusMessage =
    document.getElementById("statusMessage");

const weatherCard =
    document.getElementById("weatherCard");

const cityName =
    document.getElementById("cityName");

const countryName =
    document.getElementById("countryName");

const temperature =
    document.getElementById("temperature");

const humidity =
    document.getElementById("humidity");

const windSpeed =
    document.getElementById("windSpeed");

const feelsLike =
    document.getElementById("feelsLike");

const windDirection =
    document.getElementById("windDirection");

const weatherDescription =
    document.getElementById("weatherDescription");

const lastUpdated =
    document.getElementById("lastUpdated");


/* WEATHER DESCRIPTION */

function getWeatherDescription(code) {

    const weatherCodes = {

        0: "Clear sky",

        1: "Mainly clear",

        2: "Partly cloudy",

        3: "Overcast",

        45: "Foggy",

        48: "Depositing rime fog",

        51: "Light drizzle",

        53: "Moderate drizzle",

        55: "Dense drizzle",

        61: "Slight rain",

        63: "Moderate rain",

        65: "Heavy rain",

        71: "Slight snow",

        73: "Moderate snow",

        75: "Heavy snow",

        80: "Slight rain showers",

        81: "Moderate rain showers",

        82: "Violent rain showers",

        95: "Thunderstorm",

        96: "Thunderstorm with hail",

        99: "Thunderstorm with heavy hail"
    };

    return weatherCodes[code] ||
        "Weather information unavailable";
}


/* SHOW STATUS */

function showStatus(message, isError = false) {

    statusMessage.textContent = message;

    statusMessage.classList.toggle(
        "error",
        isError
    );
}


/* GET CITY COORDINATES */

async function getCityCoordinates(city) {

    const url =
        "https://geocoding-api.open-meteo.com/v1/search" +
        "?name=" +
        encodeURIComponent(city) +
        "&count=1&language=en&format=json";

    const response =
        await fetch(url);

    if (!response.ok) {

        throw new Error(
            "Unable to search for the city."
        );
    }

    const data =
        await response.json();

    if (
        !data.results ||
        data.results.length === 0
    ) {

        throw new Error(
            "City not found. Please enter a valid city name."
        );
    }

    return data.results[0];
}


/* GET WEATHER DATA */

async function getWeatherData(
    latitude,
    longitude
) {

    const url =
        "https://api.open-meteo.com/v1/forecast" +
        "?latitude=" +
        latitude +
        "&longitude=" +
        longitude +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m" +
        "&timezone=auto";

    const response =
        await fetch(url);

    if (!response.ok) {

        throw new Error(
            "Unable to fetch weather data."
        );
    }

    const data =
        await response.json();

    return data;
}


/* DISPLAY WEATHER */

function displayWeather(
    location,
    weatherData
) {

    const current =
        weatherData.current;


    cityName.textContent =
        location.name;


    countryName.textContent =
        location.country || "Unknown country";


    temperature.textContent =
        Math.round(
            current.temperature_2m
        );


    humidity.textContent =
        Math.round(
            current.relative_humidity_2m
        );


    windSpeed.textContent =
        Math.round(
            current.wind_speed_10m
        );


    feelsLike.textContent =
        Math.round(
            current.apparent_temperature
        );


    windDirection.textContent =
        Math.round(
            current.wind_direction_10m
        );


    weatherDescription.textContent =
        getWeatherDescription(
            current.weather_code
        );


    lastUpdated.textContent =
        "Last updated: " +
        new Date().toLocaleTimeString();


    weatherCard.classList.remove(
        "hidden"
    );
}


/* SEARCH WEATHER */

async function searchWeather(city) {

    try {

        showStatus(
            "Loading weather data..."
        );

        searchButton.disabled = true;


        const location =
            await getCityCoordinates(
                city
            );


        const weatherData =
            await getWeatherData(
                location.latitude,
                location.longitude
            );


        displayWeather(
            location,
            weatherData
        );


        showStatus(
            "Weather data loaded successfully."
        );


    } catch (error) {

        weatherCard.classList.add(
            "hidden"
        );


        showStatus(
            error.message ||
            "Something went wrong. Please try again.",
            true
        );


    } finally {

        searchButton.disabled = false;
    }
}


/* FORM SUBMISSION */

searchForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const city =
            cityInput.value.trim();


        if (city === "") {

            showStatus(
                "Please enter a city name.",
                true
            );

            weatherCard.classList.add(
                "hidden"
            );

            return;
        }


        searchWeather(city);
    }
);


/* INITIAL MESSAGE */

showStatus(
    "Enter a city name to get current weather."
);