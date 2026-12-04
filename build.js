
const fs = require("fs");

const files = ["index.html", "style.css", "script.js"];

fs.mkdirSync("dist", { recursive: true });

for (const file of files) {
  fs.copyFileSync(file, `dist/${file}`);
}

console.log("Website files copied to dist successfully.");
