import { handlers } from "./handlers.js";

/*
=========================
WEATHER API URL 👇
https://openweathermap.org/api


WEATHER ALERTS API URL 👇
https://api.weather.gov/
=========================
 */

function performance() {
  const API = "81f7ba5cf890c9a90210cbabecd7cfaf";
  const domain = "https://api.openweathermap.org/";

  return {
    fetchTheWeather() {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        try {
          const data = await fetch(
            `${domain}geo/1.0/direct?q=${city.value},${state.value},${"US"}&appid=${API}`,
          ).then((res) => res.json());

          if (data.length) {
            console.time("time to get weather");
            message.textContent = "";
            fetch(
              `${domain}data/2.5/weather?lat=${data[0].lat}&lon=${data[0].lon}&appid=${API}`,
            )
              .then((res) => res.json())
              .then((data) => {
                const { name } = data;
                const { temp, humidity, feels_like, temp_min, temp_max } =
                  data.main;
                const { all } = data.clouds;
                const { description } = data.weather[0];
                const { speed, deg, gust } = data.wind;
                const { sunrise, sunset } = data.sys;

                return (weatherCard.innerHTML = `
                    <p class="station">Weather Station Name: ${name}</p>
                    <p class="temp"><img src="../media/temperature.svg" alt="temp" width="65"/>Current Temperature: <span>${handlers().fahrenheit(temp)}<sup>o</sup>F</span></p>
                    <p class="feels-like"><img src="../media/temperature.svg" alt="temp" width="65"/>Feels-like Temperature: <span>${handlers().fahrenheit(feels_like)}<sup>o</sup>F</span></p>
                    <p class="hilo"><img src="../media/hilo.svg" alt="hi and lo temps" width="65"/>High Temperature: <span>${handlers().fahrenheit(temp_max)}<sup>o</sup>F</span>  <br />  Low Temperature: <span>${handlers().fahrenheit(temp_min)}<sup>o</sup>F</span></p>
                    <p class="description"><img src="../media/clouds.svg" alt="wx description" width="65"/>${description}</p>
                    <p class="humidity"><img src="../media/humidity.svg" alt="humidity" width="50" />Humidity: <span>${humidity}%</span></p>
                    <p class="cloud-cover"><img src="../media/clouds.svg" alt="wx description" width="65"/><span>${all}%</span> Cloud Cover</p>
                    <p class="sunrise"><img src="../media/sunrise.svg" alt="sunrise" width="65" />Sunrise: <span>${handlers().unixTimeToLocal(sunrise)}</span></p>
                    <p class="sunset"><img src="../media/sunset.svg" alt="sunset" width="65" />Sunset: <span>${handlers().unixTimeToLocal(sunset)}</span></p>
                    <p class="winds"><img src="../media/winds.svg" alt="winds" width="65" />Winds coming out of the ${handlers().getWindDirection(deg)} at ${handlers().speedToMPH(speed)}mph ${gust ? `with gusts up to ${handlers().speedToMPH(gust)}mph` : ""}</p>
              `);
              })
              .then(() => {
                handlers().addEffects(
                  "station",
                  "temp",
                  "feels-like",
                  "hilo",
                  "description",
                  "humidity",
                  "cloud-cover",
                  "sunrise",
                  "sunset",
                  "winds",
                );
              });

            this.getAllWatchesAndWarnings(state.value);
            console.timeEnd("time to get weather");
          } else {
            message.textContent = `No data found for the entry ${city.value} in ${state.value}, please check the spelling and try again`;
            weatherCard.textContent = "";
            watchesWarnings.textContent = "";
          }
        } catch (error) {
          console.log(error);
        }
      });
    },

    getAllWatchesAndWarnings(location) {
      let severeWeather;

      fetch(
        `https://api.weather.gov/alerts/active?status=actual&message_type=alert,update&area=${location}&severity=Extreme,Severe,Moderate`,
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.features.length) {
            const { title, features } = data;

            severeWeather = `<h2><span>${features.length}</span> ${title}</h2> 
            <button id="toggleDetails">Expand All</button>
              `;
            features
              .map((i) => {
                return (severeWeather += `
                  <details>
                    <summary class="weather-statement-summary">${i.properties.headline}</summary>
                    <p class="weather-statement">
                      ${i.properties.description}
                    </p>
                  </details>
                `);
              })
              .join(" ");
          } else {
            severeWeather = `<p class="noWatches">There are currently no watches, warnings or advisories issued for your state</p>`;
          }

          watchesWarnings.innerHTML = `<section class="weather-statement-section">${severeWeather}</section>`;
        })
        .then(() => handlers().toggleDetails("toggleDetails"));
    },

    async getAllStateAbbreviations() {
      const abbreviations = await fetch("../lib/states.json")
        .then((res) => res.json())
        .then((data) => {
          return data
            .map((i) => {
              return `
                  <option value="${i}">${i}</option>
              `;
            })
            .join(" ");
        });

      state.innerHTML = abbreviations;
    },
  };
}

export { performance };
