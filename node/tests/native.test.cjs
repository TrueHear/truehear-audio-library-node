const native = require("node-gyp-build")(process.cwd());
console.log(native.listDevices("playback"));
