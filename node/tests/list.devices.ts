import { listDevices } from "../../dist/index.js";

console.log("Playback devices:");
console.log(listDevices("playback"));

console.log("Recording devices:");
console.log(listDevices("recording"));
