async function searchWeather() {
  const cityname = document.getElementById("text-input");
  const city = cityname.value;
  const apiKey = "d7b3971be6b8c5d48497a140da3ef07a";
  const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const forecastWeatherUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const currentResponse = await fetch(currentWeatherUrl);
    const currentData = await currentResponse.json();
    changeBackground(currentData.weather[0].main);
    document.getElementById("cityname").textContent = currentData.name;
    document.getElementById(
      "temperature"
    ).textContent = `Temperature: ${currentData.main.temp}°C`;
    document.getElementById(
      "description"
    ).textContent = `Description: ${currentData.weather[0].description}`;
    const currentIcon = currentData.weather[0].icon;
    document.querySelector(
      ".current-weather .icon"
    ).innerHTML = `<img src="https://openweathermap.org/img/wn/${currentIcon}@2x.png" alt="weather icon">`;

    const forecastResponse = await fetch(forecastWeatherUrl);
    const forecastData = await forecastResponse.json();
    const forecastDays = document.querySelectorAll(".day");
    forecastDays.forEach((day, index) => {
      const forecast = forecastData.list[index * 8]; 
      const forecastIcon = forecast.weather[0].icon;

      const weekday = new Date(forecast.dt_txt).toLocaleDateString("en-US", {
        weekday: "long",
      });
      day.querySelector(".weekday").textContent = weekday;
      day.querySelector(
        ".icon"
      ).innerHTML = `<img src="https://openweathermap.org/img/wn/${forecastIcon}@2x.png" alt="forecast icon">`;
      day.querySelector(".temp").textContent = `${Math.round(
        forecast.main.temp
      )}°C`;
    });
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }
}

function changeBackground(condition){
    condition = condition.toLowerCase(); 
    const body = document.body;
    body.className = '';
    switch(condition){
        case 'clear':
            body.classList.add('clear');
            break;
        case 'rain':
            body.classList.add('rain');
            break;
        case 'snow':
            body.classList.add('snow');
            break;
        case 'clouds':
            body.classList.add('clouds');
            break;
        default:
            body.classList.add('default');
            break;
    }
    console.log(`Background class applied: ${body.className}`);

}