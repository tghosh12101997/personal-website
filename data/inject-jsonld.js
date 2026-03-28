const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const root = path.join(__dirname, "..");
const jsonLd = execSync("node data/build-jsonld.js", {
  cwd: root,
  encoding: "utf8",
});
const indented = jsonLd.trimEnd().split(/\n/).map((l) => "  " + l).join("\n");
const indexPath = path.join(root, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
const re = /<script type="application\/ld\+json">[\s\S]*?<\/script>/;
if (!re.test(html)) throw new Error("JSON-LD script block not found");
html = html.replace(
  re,
  `<script type="application/ld+json">\n${indented}\n  </script>`
);
fs.writeFileSync(indexPath, html, "utf8");
console.log("Updated index.html JSON-LD");
