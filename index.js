const apiKey = "06b12ba33090463d9ce142546262701"; // apni WeatherAPI key yaha daalo

const button = document.querySelector("button");
const cityInput = document.getElementById("cityInput");

const cityEl = document.querySelector(".city");
const tempEl = document.querySelector(".temp");
const conditionEl = document.querySelector(".condition");
const humidityEl = document.querySelector(".humidity");

button.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("City name enter karo");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=yes`;
    console.log(url);

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                alert(data.error.message);
                return;
            }

            cityEl.innerText = `City: ${data.location.name}, ${data.location.country}`;
            tempEl.innerText = `${data.current.temp_c} °C`;
            conditionEl.innerText = `Condition: ${data.current.condition.text}`;
            humidityEl.innerText = `Humidity: ${data.current.humidity}%`;
        })
        .catch(error => {
            console.log(error);
            alert("Weather fetch karne me error aaya 😢");
        });
});
