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
    promiseHandler(promise) {
      return promise.then((res) => {
        return res.ok ? res.json() : res.status;
      });
    },

    getWindDirection(dir) {
      if (dir < 25) {
        return "North";
      } else if (dir < 65) {
        return "Northeast";
      } else if (dir < 115) {
        return "East";
      } else if (dir < 160) {
        return "Southeast";
      } else if (dir < 210) {
        return "South";
      } else if (dir < 250) {
        return "Southwest";
      } else if (dir < 300) {
        return "West";
      } else if (dir < 340) {
        return "Northwest";
      } else {
        return "North";
      }
    },

    fahrenheit(temp) {
      return ((parseInt(temp) - 273.15) * 1.8 + 32).toFixed(1);
    },

    unixTimeToLocal(time) {
      return new Date(time * 1000).toLocaleTimeString();
    },

    speedToMPH(velocity) {
      return parseInt(velocity * 2.236936);
    },

    fetchTheWeather() {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = await this.promiseHandler(
          fetch(
            `${domain}geo/1.0/direct?q=${city.value},${state.value},${"US"}&appid=${API}`,
          ),
        );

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
                  <figure>
                    <img src="../media/thunderstorms.svg" alt="thunderstorms" />
                    <figcaption></figcaption>
                  </figure>
                  <div>
                    <p>${this.fahrenheit(temp)} <sup>o</sup>F</p>
                    <p>Feels like temp ${this.fahrenheit(feels_like)} <sup>o</sup>F</p>
                    <p>hi ${this.fahrenheit(temp_max)} | lo ${this.fahrenheit(temp_min)}</p>
                    <p >${description}</p>
                    <p >${name}</p>
                    <p >Humidity at ${humidity}%</p>
                    <p >${all}% cloud cover</p>
                    <p>Sunrise will be at ${this.unixTimeToLocal(sunrise)}, and Sunset will be at ${this.unixTimeToLocal(sunset)}</p>
                    <p > Winds coming out of the ${this.getWindDirection(deg)} at ${this.speedToMPH(speed)}mph ${gust ? `with gusts up to ${this.speedToMPH(gust)}mph` : ""}</p>
                  </div>
              `);
            });

          this.getAllWatchesAndWarnings(state.value);
          console.timeEnd("time to get weather");
        } else {
          message.textContent = `No data found for the entry ${city.value} in ${state.value}, please check the spelling and try again`;
          weatherCard.textContent = "";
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

            severeWeather = `<h2><span>${features.length}</span> ${title}</h2>`;
            features
              .map((i) => {
                return (severeWeather += `
                  <details>
                    <summary>${i.properties.headline}</summary>
                    <p>
                      ${i.properties.description}
                    </p>
                  </details>
                `);
              })
              .join(" ");
          } else {
            severeWeather = `<h6 class="noWatches">There are currently no watches, warnings or advisories issued for your state</h6>`;
          }

          watchesWarnings.innerHTML = severeWeather;
        });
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
