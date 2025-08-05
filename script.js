
const apiKey = 'fbc4eea0d3a73978d8edac693c4750cc'; // Replace with your OpenWeatherMap API key

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) return alert("Please enter a city name.");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();

    document.getElementById('cityName').textContent = data.name;
    document.getElementById('temp').innerHTML = `${Math.round(data.main.temp)}&deg;`;
    document.getElementById('condition').textContent = data.weather[0].main;
    document.getElementById('feelsLike').textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById('feels').textContent = Math.round(data.main.feels_like);
    document.getElementById('wind').textContent = data.wind.speed;
    document.getElementById('humidity').textContent = data.main.humidity;
    document.getElementById('icon').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    getForecast(city);
  } catch (err) {
    alert(err.message);
  }
}

async function getForecast(city) {
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(forecastUrl);
    const data = await response.json();
    const list = data.list;

    const days = {};
    list.forEach(item => {
      const date = new Date(item.dt_txt);
      const day = date.toLocaleDateString('en-US', { weekday: 'short' });
      if (!days[day] && date.getHours() === 12) {
        days[day] = item;
      }
    });

    const forecastHTML = Object.keys(days).slice(0, 5).map(day => {
      const item = days[day];
      const icon = item.weather[0].icon;
      return `<li><span>${day}</span> <img src="https://openweathermap.org/img/wn/${icon}.png" /> ${item.weather[0].main} <span>${Math.round(item.main.temp_max)}&deg; / ${Math.round(item.main.temp_min)}&deg;</span></li>`;
    }).join('');

    document.getElementById('forecastList').innerHTML = forecastHTML;
  } catch (error) {
    console.error("Forecast error:", error);
  }
}
searchButton.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    getWeather().click();
  }
});
