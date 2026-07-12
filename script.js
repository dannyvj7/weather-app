const form = document.getElementById("weather-form");
const errorMes = document.getElementById("errorMes");
const results = document.getElementById("results");
const cityInput = document.getElementById("city");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const city = cityInput.value.trim();
  getWeather(city);
  cityInput.value = "";
});

async function getWeather(city) {
  const apiKey = "1f1893dbebbcd19c9edf3cdcc697da6c";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    const cityName = data.name;
    const temp = data.main.temp;
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;

    document.getElementById("temp").textContent = `${temp}°C`;
    document.getElementById("city-name").textContent = cityName;
    document.getElementById(
      "icon"
    ).src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById("desc").textContent = description;

    errorMes.style.display = "none";
    results.style.display = "block";
  } catch (error) {
    errorMes.textContent = "City not found. Try again";
    errorMes.style.display = "block";
    results.style.display = "none";
  }
}
