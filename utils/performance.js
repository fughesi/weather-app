/*
=========================
WEATHER API URL 👇
https://openweathermap.org/api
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

    formDataHandler(data = form) {
      const formData = new FormData(data);
      for (const [key, value] of formData) {
        return value;
      }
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
      return (velocity * 2.236936).toFixed(1);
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
          console.time();
          message.textContent = "";
          fetch(
            `${domain}data/2.5/weather?lat=${data[0].lat}&lon=${data[0].lon}&appid=${API}`,
          )
            .then((res) => res.json())
            .then((data) => {
              const { name } = data;
              const { temp, humidity, feels_like } = data.main;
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
                    <h2>${this.fahrenheit(temp)} <sup>o</sup>F</h2>
                    <h2>Feels like temp ${this.fahrenheit(feels_like)} <sup>o</sup>F</h2>
                    <p >${description}</p>
                    <p >${name}</p>
                    <p >Humidity at ${humidity}%</p>
                    <p >${all}% cloud cover</p>
                    <p>Sunrise will be at ${this.unixTimeToLocal(sunrise)}, and Sunset will be at ${this.unixTimeToLocal(sunset)}</p>
                    <p > Winds coming out of the ${this.getWindDirection(deg)} at ${this.speedToMPH(speed)}mph ${gust ? `with gusts up to ${this.speedToMPH(gust)}mph` : ""}</p>
                  </div>
              `);
            });
          console.timeEnd();
        } else {
          message.textContent = `No data found for the entry ${city.value} in ${state.value}, please check the spelling and try again`;
          weatherCard.textContent = "";
        }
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
