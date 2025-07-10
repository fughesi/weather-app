import { performance } from "./utils/performance.js";
import { effects } from "./utils/effects.js";

onload = city.focus();

performance().getAllStateAbbreviations();
performance().fetchTheWeather();

console.log("%cProject by Steven Camillieri", "font-size:2rem; color: red;");

/* ================= */

// const g = new IntersectionObserver((elem) => {
//   message.textContent = JSON.stringify(elem[0].boundingClientRect);
// });
//
// // g.observe(state);
//
// const f = document.addEventListener("scroll", () => {
//   console.log(state.getBoundingClientRect());
// });
//
