function handlers() {
  return {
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

    // closeAll.addEventListener("click", () => {
    //   document
    //     .querySelectorAll("details")
    //     .forEach((i) => i.removeAttribute("open"));
    // });
  };
}

export { handlers };
