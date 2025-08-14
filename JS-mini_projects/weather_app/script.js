const API_KEY = "f9a2732534267c0e08e21250fef7d65e"; // 👉 Replace with your key
const result = document.getElementById("result");
document.getElementById("search").addEventListener("click", fetchWeather);

async function fetchWeather() {
  const city = document.getElementById("city").value.trim();
  if (!city) {
    result.textContent = "Please enter a city name.";
    return;
  }
  result.textContent = "Loading...";
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found or API error");
    const data = await res.json();
    renderWeather(data);
  } catch (e) {
    result.textContent = "Error: " + e.message;
  }
}

function renderWeather(d) {
  const name = d.name;
  const temp = Math.round(d.main.temp);
  const feels = Math.round(d.main.feels_like);
  const desc = d.weather?.[0]?.description || "N/A";
  const humidity = d.main.humidity;
  const wind = d.wind.speed;
  result.innerHTML = `
    <h2>${name}</h2>
    <p><strong>${temp}°C</strong> (feels like ${feels}°C)</p>
    <p>${desc}</p>
    <p>Humidity: ${humidity}%</p>
    <p>Wind: ${wind} m/s</p>
  `;
}
