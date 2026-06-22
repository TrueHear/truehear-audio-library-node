import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import type {
  AudioDeviceInfo,
  AudioDeviceType,
  NativeAudioBinding,
} from "./domain/audio-device.types.js";

/**
 * Public types re-exported from the package root.
 *
 * Consumers can import these directly from the package entrypoint:
 *
 * ```ts
 * import type { AudioDeviceInfo, AudioDeviceType } from 'truehear-audio-library-node';
 * ```
 */
export type { AudioDeviceInfo, AudioDeviceType };

/**
 * Create a CommonJS-compatible `require` function inside an ESM module.
 *
 * @remarks
 * This package is authored as ESM (`"type": "module"`), but the native addon
 * loader expects `require()` to resolve the compiled `.node` binary.
 *
 * `createRequire(import.meta.url)` gives us a local `require` function that is
 * safe to use inside this module.
 */
const require = createRequire(import.meta.url);

/**
 * Absolute path to this module file.
 *
 * This is the ESM equivalent of CommonJS `__filename`.
 */
const __filename = fileURLToPath(import.meta.url);

/**
 * Absolute directory path for this module.
 *
 * This is the ESM equivalent of CommonJS `__dirname`.
 */
const __dirname = dirname(__filename);

/**
 * Load the native addon binding from the project root.
 *
 * @remarks
 * At runtime, this file is emitted into the `dist/` directory, so `__dirname`
 * points to `dist/`. The native loader must be pointed at the project root so
 * it can discover:
 *
 * - local development builds in `build/Release`
 * - prebuilt native binaries, if present
 * - any supported fallback resolution paths used by `node-gyp-build`
 *
 * The returned object is typed as {@link NativeAudioBinding} so the public
 * TypeScript surface stays aligned with the native implementation.
 */
const native = require("node-gyp-build")(
  join(__dirname, ".."),
) as NativeAudioBinding;

/**
 * List available audio devices for a given direction.
 *
 * @param type - The device direction to query.
 * @returns The list of devices exposed by the operating system.
 *
 * @example
 * ```ts
 * import { listDevices } from 'truehear-audio-library-node';
 *
 * const playbackDevices = listDevices('playback');
 * console.log(playbackDevices);
 * ```
 *
 * @example
 * ```ts
 * const recordingDevices = listDevices('recording');
 * const defaultMic = recordingDevices.find((device) => device.default);
 *
 * if (defaultMic) {
 *   console.log(`Default microphone: ${defaultMic.name}`);
 * }
 * ```
 *
 * @example
 * ```ts
 * for (const device of listDevices('playback')) {
 *   console.log(`${device.default ? '[default] ' : ''}${device.name}`);
 * }
 * ```
 */
export const listDevices = native.listDevices;

/**
 * Set the system's default normal audio device.
 *
 * @remarks
 * Use this function to switch the primary device used by standard applications.
 *
 * @param type - The device direction to update.
 * @param deviceId - The native device identifier returned by {@link listDevices}.
 *
 * @example
 * ```ts
 * const devices = listDevices('playback');
 * const speakers = devices.find((device) => device.name.includes('Speakers'));
 *
 * if (speakers) {
 *   setDefaultDevice('playback', speakers.id);
 * }
 * ```
 *
 * @example
 * ```ts
 * const mics = listDevices('recording');
 * const usbMic = mics.find((device) => device.name.includes('USB'));
 *
 * if (usbMic) {
 *   setDefaultDevice('recording', usbMic.id);
 * }
 * ```
 */
export const setDefaultDevice = native.setDefaultDevice;

/**
 * Set the system's default communication audio device.
 *
 * @remarks
 * Communication devices are typically used by calling and conferencing apps
 * such as Teams, Zoom, Discord, and similar voice-capable software.
 *
 * @param type - The device direction to update.
 * @param deviceId - The native device identifier returned by {@link listDevices}.
 *
 * @example
 * ```ts
 * const devices = listDevices('playback');
 * const defaultPlayback = devices.find((device) => device.default);
 *
 * if (defaultPlayback) {
 *   setDefaultCommunicationDevice('playback', defaultPlayback.id);
 * }
 * ```
 *
 * @example
 * ```ts
 * const recordingDevices = listDevices('recording');
 * const headsetMic = recordingDevices.find((device) =>
 *   device.name.toLowerCase().includes('headset'),
 * );
 *
 * if (headsetMic) {
 *   setDefaultCommunicationDevice('recording', headsetMic.id);
 * }
 * ```
 */
export const setDefaultCommunicationDevice =
  native.setDefaultCommunicationDevice;

/**
 * Default package export for consumers who prefer object-style access.
 *
 * @example
 * ```ts
 * import truehearAudio from 'truehear-audio-library-node';
 *
 * const devices = truehearAudio.listDevices('playback');
 * ```
 */
const truehearAudio = {
  listDevices,
  setDefaultDevice,
  setDefaultCommunicationDevice,
};

export default truehearAudio;
