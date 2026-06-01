
const apiKey = "1aedca2df946e5f3c3db21a2c7971251";
const apiUrl = "https://api.openweathermap.org/data/2.5/"

const searchBtn = document.querySelector(".search-btn");
const cityInput = document.querySelector(".city-input");

const notFound = document.querySelector(".not-found");
const searchCity = document.querySelector(".search-city");
const weatherInfo = document.querySelector(".weather-info");

const country = document.querySelector(".country");
const date = document.querySelector(".current-date-txt");
const cloudImage = document.querySelector(".weather-summary-img");
const temp = document.querySelector(".temp-txt");
const weather = document.querySelector(".condition-txt");
const humidity = document.querySelector(".humidity-value-txt");
const windSpeed = document.querySelector(".wind-value-txt");
const forecastData = document.querySelector(".forecast-items-container");


searchBtn.addEventListener('click', () => {

      if(cityInput.value.trim() != '') { 
          updateWeatherInfo(cityInput.value);
          cityInput.value = '';

          cityInput.blur();

     } 
})

cityInput.addEventListener('keypress', (event) => {
    if(event.key === "Enter" && cityInput.value.trim() != '') {
          updateWeatherInfo(cityInput.value);
          cityInput.value = '';
          cityInput.blur();
    }
})

async function getFetchData(endpoint,city) {
    const response = await fetch(`${apiUrl}${endpoint}?q=${city}&appid=${apiKey}&units=metric`);

    return response.json();
}

async function updateWeatherInfo(city) {
    const weatherData = await getFetchData('weather',city);

    if(weatherData.cod != 200) {
        showDisplaySection(notFound);
        return;                  
    }
    console.log(weatherData);

    showDisplaySection(weatherInfo);

    country.textContent = weatherData.name;
    getdate(weatherData.dt);
    changeImage(weatherData.weather[0].main);

    temp.textContent = Math.round(weatherData.main.temp) + "℃";
    weather.textContent = weatherData.weather[0].main;
    humidity.textContent = Math.round(weatherData.main.humidity)+"%";
    windSpeed.textContent = Math.round(weatherData.wind.speed) + ' M/s';

    await updateForecastInfo(city);
}

function showDisplaySection(section) {
    [weatherInfo , searchCity , notFound] .forEach(item => {
        item.style.display = 'none'
    });

    section.style.display = 'flex';
}

function getdate(timestamp) {
    const actualDate = new Date(timestamp*1000).toLocaleDateString("en-US" ,{
        weekday: "short",
        day: "numeric",
        month: "short"
    });
    date.textContent = actualDate;
}

function changeImage(weather) {
     
    if(weather === "Clouds") {
        return cloudImage.src="weather/clouds.svg";
    }
    else if(weather === "Clear") {
        return cloudImage.src="weather/clear.svg";
    }
    else if(weather === "Drizzle") {
        return cloudImage.src="weather/drizzle.svg";
    }
    else if(weather === "Rain") {
        return cloudImage.src="weather/rain.svg";
    }
    else if(weather === "Snow") {
        return cloudImage.src="weather/snow.svg";
    }
    else if(weather === "Thunderstorm") {
        return cloudImage.src="weather/thunderstorm.svg";
    }
    else {
        return cloudImage.src="weather/clouds.svg";
    }
}

async function updateForecastInfo(city) {
    const forecastWeatherData = await getFetchData('forecast', city);

    const timeTaken = '12:00:00'
    const todayDate = new Date().toISOString().split('T')[0];

    forecastData.innerHTML = '';

    forecastWeatherData.list.forEach(forecastWeather => {
       if(forecastWeather.dt_txt.includes(timeTaken) && !forecastWeather.dt_txt.includes(todayDate))  {
           updateforecastItems(forecastWeather);
       }
    })

    console.log(forecastData);
}

function updateforecastItems(forecastItemsdata) {
    console.log(forecastItemsdata);
    const {
        dt_txt: data,
        weather: [{ main }],
        main: { temp }
    } = forecastItemsdata;

    const dateTaken = new Date(data);

    const dateOption = {
        day: '2-digit',
        month: "short"
    };

    const dateResult = dateTaken.toLocaleDateString('en-US', dateOption )

    const forecastItem = `
       <div class="forecast-items">
          <h5 class="forecast-item-data regular-txt">${dateResult}</h5>
          <img src="${getWeatherImage(main)}" class="forecast-item-img">
          <h5 class="forecast-item-temp">${Math.round(temp)} ℃</h5>
       </div>
    `;
    console.log(forecastItem);
    forecastData.insertAdjacentHTML('beforeend', forecastItem);
    console.log(data);
    console.log(dateResult);
}

function getWeatherImage(weather) {
    if(weather === "Clouds") return "weather/clouds.svg";
    if(weather === "Clear") return "weather/clear.svg";
    if(weather === "Rain") return "weather/rain.svg";
    if(weather === "Drizzle") return "weather/drizzle.svg";
    if(weather === "Snow") return "weather/snow.svg";
    if(weather === "Thunderstorm") return "weather/thunderstorm.svg";

    return "weather/clouds.svg";
}