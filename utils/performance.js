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

    submitTheForm() {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const data = await this.promiseHandler(
          fetch(
            `${domain}geo/1.0/direct?q=${city.value},${state.value},${"US"}&appid=${API}`,
          ),
        );

        if (data.length) {
          message.textContent = "";
          fetch(
            `${domain}data/2.5/weather?lat=${data[0].lat}&lon=${data[0].lon}&appid=${API}`,
          )
            .then((res) => res.json())
            .then((data) => {
              return (weatherCard.innerHTML = `
                  <figure>
                    <img src="../media/thunderstorms.svg" alt="thunderstorms" />
                    <figcaption>things</figcaption>
                  </figure>
                  <div>
                    <h2>${((parseInt(data.main.temp) - 273.15) * 1.8 + 32).toFixed(2)}<sup>o</sup> F</h2>
                    <h2>Feels like temp ${((parseInt(data.main.temp) - 273.15) * 1.8 + 32).toFixed(2)}<sup>o</sup> F</h2>
                    <p >${data.weather[0].description}</p>
                    <p >${data.name}</p>
                    <p >humidity at ${data.main.humidity}%</p>
                    <p >${data.clouds.all}% cloud cover</p>
                    <p > winds from ${data.wind.deg} at ${(data.wind.speed * 2.236936).toFixed(1)}mph with gusts up to ${(data.wind.gust * 2.236936).toFixed(1)}mph</p>
                  </div>
        `);
            });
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
