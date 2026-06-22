import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rootDir = join(__dirname, "..", "..");

const native = require("node-gyp-build")(rootDir);

console.log(native);

console.log("Playback devices:");
console.log(native.listDevices("playback"));

console.log("Recording devices:");
console.log(native.listDevices("recording"));
