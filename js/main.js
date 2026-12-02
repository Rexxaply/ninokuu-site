// Titik masuk: tiap bagian situs punya modulnya sendiri.
import { initNav } from "./nav.js";
import { initParallax } from "./parallax.js";
import { initReveal } from "./reveal.js";
import { initDownload } from "./download.js";
import { initDemo } from "./demo/phone.js";
import { initFeatures } from "./demo/features.js";

const phone = initDemo(document.getElementById("phone"));
initFeatures(document.getElementById("features"), phone);
initNav();
initParallax();
initReveal();
initDownload();
