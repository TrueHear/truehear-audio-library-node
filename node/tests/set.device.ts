import { setDefaultDevice } from "../../dist/index.js";

const [, , deviceId] = process.argv;

if (!deviceId) {
  console.error("Usage: npx tsx node/tests/set.device.ts <device-id>");
  process.exit(1);
}

setDefaultDevice("playback", deviceId);

console.log("Playback default device updated successfully.");
console.log(`Device ID: ${deviceId}`);
