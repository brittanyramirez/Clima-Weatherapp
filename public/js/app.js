const weatherForm = document.querySelector("form");
const searchInput = document.querySelector("input");
const unitSelect = document.querySelector("select");

const weatherCard = document.querySelector("#weather-card");
const locationEl = document.querySelector("#location");
const forecastEl = document.querySelector("#forecast");

weatherForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const location = searchInput.value.trim();
  const units = unitSelect.value;

  // Resetting UI
  weatherCard.classList.add("hidden");
  locationEl.textContent = "";
  forecastEl.textContent = "";

  if (!location) {
    forecastEl.textContent = "Please enter a location.";
    weatherCard.classList.remove("hidden");
    return;
  }

  fetch(`/weather?address=${encodeURIComponent(location)}&units=${units}`)
    .then((response) => response.json())
    .then((data) => {
      if (data.error) {
        forecastEl.textContent = data.error;
        weatherCard.classList.remove("hidden");
        return;
      }

      locationEl.textContent = data.location;
      forecastEl.textContent = data.forecast;

      weatherCard.classList.remove("hidden");
    })
    .catch(() => {
      forecastEl.textContent =
        "Unable to connect to weather service. Try again later.";
      weatherCard.classList.remove("hidden");
    });
});

