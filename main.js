import { performance } from "./utils/performance.js";
import { effects } from "./utils/effects.js";

onload = city.focus();

performance().getAllStateAbbreviations();
performance().fetchTheWeather();

effects().observer("header > *", "fade-in");

/* ================= */

console.log("%cProject by Steven Camillieri", "font-size:2rem; color: red;");

/* ================= */

effects().observer("#form", "translate");
effects().observer("#weatherCard", "translate");
