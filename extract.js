const fs = require("fs");

console.log("Reading accommodations file...");

const file = fs.readFileSync("./src/accommodations.js", "utf8");

const matches = file.match(/{[^{}]*}/g);

if (!matches) {
    console.log("No objects found.");
    process.exit();
}

const properties = matches.map(obj => {
    try {
        return eval("(" + obj + ")");
    } catch {
        return null;
    }
}).filter(Boolean);

fs.writeFileSync(
    "properties.json",
    JSON.stringify(properties, null, 2)
);

console.log("Properties extracted successfully!");
