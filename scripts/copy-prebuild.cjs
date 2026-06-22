const fs = require("node:fs");
const path = require("node:path");

const packageRoot = path.join(__dirname, "..");

const sourceBinary = path.join(
  packageRoot,
  "build",
  "Release",
  "truehear_audio_native.node",
);

const targetDirectory = path.join(packageRoot, "prebuilds", "win32-x64");

const targetBinary = path.join(targetDirectory, "truehear_audio_native.node");

if (!fs.existsSync(sourceBinary)) {
  console.error("Native binary was not found.");
  console.error("");
  console.error("Expected file:");
  console.error(sourceBinary);
  console.error("");
  console.error("Run this first:");
  console.error("  npm run build:native");
  process.exit(1);
}

fs.mkdirSync(targetDirectory, { recursive: true });

fs.copyFileSync(sourceBinary, targetBinary);

console.log("Copied native prebuild:");
console.log(`  from: ${sourceBinary}`);
console.log(`  to:   ${targetBinary}`);
