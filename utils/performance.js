import { handlers } from "./handlers.js";
import { effects } from "./effects.js";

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
                    <p >Weather Station Name: ${name}</p>
                    <p class="temp">Current Temperature: <spa>${handlers().fahrenheit(temp)} <sup>o</sup>F</span></p>
                    <p class="feels-like">Feels-like Temperature: <span>${handlers().fahrenheit(feels_like)} <sup>o</sup>F</span></p>
                    <p class="hilo">High Temperature: <span>${handlers().fahrenheit(temp_max)}<sup>o</supF></span>  --  Low Temperature: <span>${handlers().fahrenheit(temp_min)}<sup>o</sup>F</span></p>
                    <p class="description">${description}</p>
                    <p class="humidity">Humidity: <span>${humidity}%</span></p>
                    <p class="cloud-cover"><span>${all}%</span> Cloud Cover</p>
                    <p class="sunrise">Sunrise: <span>${handlers().unixTimeToLocal(sunrise)}</span></p>
                    <p class="sunset">Sunset: <span>${handlers().unixTimeToLocal(sunset)}</span></p>
                    <p class="winds"> Winds coming out of the ${handlers().getWindDirection(deg)} at ${handlers().speedToMPH(speed)}mph ${gust ? `with gusts up to ${handlers().speedToMPH(gust)}mph` : ""}</p>
              `);
              })
              .then(() => {
                handlers().addEffects("temp", "hilo", "cloud-cover");
                // effects().observer("#form", "translate");
              });

            this.getAllWatchesAndWarnings(state.value);
            console.timeEnd("time to get weather");
          } else {
            message.textContent = `No data found for the entry ${city.value} in ${state.value}, please check the spelling and try again`;
            weatherCard.textContent = "";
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
