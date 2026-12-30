// Replace with your own OpenWeatherMap API key: https://openweathermap.org/api
const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
document.getElementById("search-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = document.getElementById("city").value.trim();
  const box = document.getElementById("result");
  box.textContent = "Loading...";
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);
    if (!res.ok) throw new Error("City not found or invalid API key");
    const d = await res.json();
    box.innerHTML = `<h2>${d.name}, ${d.sys.country}</h2><p>Temperature: ${d.main.temp}°C</p><p>${d.weather[0].description}</p><p>Humidity: ${d.main.humidity}% | Wind: ${d.wind.speed} m/s</p>`;
  } catch (err) { box.textContent = err.message; }
});
