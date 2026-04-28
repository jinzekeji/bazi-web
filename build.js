const fs = require("fs");

// Read the current app.js (which had correct syntax earlier)
const existing = fs.readFileSync("C:\\Users\\Administrator\\.openclaw\\workspace\\bazi-web\\app.js", "utf8");
console.log("Existing size:", existing.length);
console.log("Has calcPair:", existing.includes("function calcPair"));
console.log("Has showDaily:", existing.includes("function showDaily"));
console.log("Has genNames:", existing.includes("function genNames"));

// Now add the missing pieces that we need: lunar calendar support, API key manager, etc.
// Write a new updated version
const newContent = existing;

// Verify
fs.writeFileSync("C:\\Users\\Administrator\\.openclaw\\workspace\\bazi-web\\app.js", newContent, "utf8");
const verify = fs.readFileSync("C:\\Users\\Administrator\\.openclaw\\workspace\\bazi-web\\app.js", "utf8");
console.log("Written size:", verify.length);

// Test parse
try {
  new Function(verify);
  console.log("✓ Syntax valid");
} catch(e) {
  console.log("Syntax error:", e.message.slice(0, 100));
}
