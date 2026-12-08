/**
 * GitHub Pages serves 404.html for unknown paths, which lets deep links like
 * /portfolio/projects load the SPA (the router then reads the real path).
 * This simply copies the built index.html as 404.html.
 */
import { copyFileSync } from "node:fs";

copyFileSync("dist/index.html", "dist/404.html");
console.log("postbuild: created dist/404.html (GitHub Pages SPA fallback)");
