function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const result = document.getElementById("weatherResult");

  if (city === "") {
    result.innerText = "Please enter a city name.";
    return;
  }

  const url = `https://wttr.in/${city}?format=j1`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const temp = data.current_condition[0].temp_C;
      const desc = data.current_condition[0].weatherDesc[0].value;
      const humidity = data.current_condition[0].humidity;

      result.innerHTML = `
        <h3>${city.toUpperCase()}</h3>
        <p>🌡️ Temperature: ${temp} °C</p>
        <p>💧 Humidity: ${humidity}%</p>
        <p>☁️ Condition: ${desc}</p>
      `;
    })
    .catch(err => {
      console.error(err);
      result.innerText = "Error fetching weather.";
    });
}
