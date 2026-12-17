const apiKey = "38e76a3276fd67759d701492d95b0a82";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherInfo = document.getElementById("weather-info");
const errorMessage = document.getElementById("error-message");

async function checkWeather(city) {
  try {
    const response = await fetch(`${apiUrl}${encodeURIComponent(city)}&appid=${apiKey}`);

    if (!response.ok) {
      errorMessage.classList.remove("hidden");
      weatherInfo.classList.add("hidden");
      return;
    }

    const data = await response.json();

    document.getElementById("city-name").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("wind").textContent = `${data.wind.speed} m/s`;

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  } catch (error) {
    console.error("Failed to fetch weather:", error);
    errorMessage.textContent = "Network error. Please try again.";
    errorMessage.classList.remove("hidden");
    weatherInfo.classList.add("hidden");
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) checkWeather(city);
});

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) checkWeather(city);
  }
});