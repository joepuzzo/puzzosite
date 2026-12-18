/**
 * OpenPageFlip treats a fifth of the page diagonal as the grab strip. On these
 * pages that is wide enough to cover the links. Cap it so the curl starts in
 * the margin, inside the page padding.
 */
const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "../node_modules/@openpageflip/core/dist/index.js");
const after = "return Math.min(34, Math.sqrt(pageWidth ** 2 + height ** 2) / 5);";
const previous = [
  "return Math.sqrt(pageWidth ** 2 + height ** 2) / 5;",
  "return Math.min(22, Math.sqrt(pageWidth ** 2 + height ** 2) / 5);",
];

if (!fs.existsSync(file)) process.exit(0);

const source = fs.readFileSync(file, "utf8");
if (source.includes(after)) process.exit(0);
const before = previous.find((line) => source.includes(line));
if (!before) {
  console.warn("openpageflip edge patch did not match; the page curl zone is unchanged");
  process.exit(0);
}

fs.writeFileSync(file, source.replace(before, after));
