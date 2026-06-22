/**
 * Public audio device type definitions.
 *
 * This file is intentionally TypeScript-only.
 *
 * Design goals:
 * - Describe the public API shape exposed to TypeScript consumers.
 * - Stay independent from the native implementation details.
 * - Mirror the object shape returned from the native addon.
 * - Provide high-quality JSDoc for IDEs, IntelliSense, and generated docs.
 */

/**
 * Represents the direction of an audio endpoint.
 *
 * Use this type to distinguish between:
 * - `playback`: audio output devices such as speakers, headphones, or HDMI audio
 * - `recording`: audio input devices such as microphones or headset mics
 *
 * @remarks
 * This value is used by the native binding to query and update the correct
 * class of device on the operating system.
 *
 * @example
 * ```ts
 * const deviceType: AudioDeviceType = "playback";
 * ```
 *
 * @example
 * ```ts
 * function isInputDevice(type: AudioDeviceType) {
 *   return type === "recording";
 * }
 * ```
 */
export type AudioDeviceType = "playback" | "recording";

/**
 * Describes a single audio device exposed by the operating system.
 *
 * This is the TypeScript representation of the native C structure returned
 * by the addon.
 *
 * @remarks
 * The native layer converts platform-specific endpoint metadata into this
 * plain JavaScript object shape so that consumers can work with a stable,
 * ergonomic API.
 *
 * @example
 * ```ts
 * const device: AudioDeviceInfo = {
 *   default: true,
 *   defaultCommunication: false,
 *   type: "playback",
 *   name: "Speakers (Realtek(R) Audio)",
 *   id: "{0.0.0.00000000}.{37439da3-a6eb-4740-8405-6cfbae03dd57}",
 * };
 * ```
 */
export type AudioDeviceInfo = {
  /**
   * Indicates whether this device is the current system default for
   * standard audio output or input.
   *
   * @remarks
   * On Windows, this typically corresponds to the default multimedia endpoint
   * used by normal desktop applications.
   *
   * - `true`  — the device is the current default device
   * - `false` — the device is available, but not selected as default
   */
  default: boolean;

  /**
   * Indicates whether this device is the current system default for
   * communication audio.
   *
   * @remarks
   * Communication devices are typically used by:
   * - Teams
   * - Zoom
   * - Discord
   * - voice and calling applications
   *
   * This is separate from the normal default audio device.
   */
  defaultCommunication: boolean;

  /**
   * The direction of the device.
   *
   * @remarks
   * - `playback` means an output device
   * - `recording` means an input device
   */
  type: AudioDeviceType;

  /**
   * A human-readable device name presented by the operating system.
   *
   * @example
   * ```ts
   * "Speakers (Realtek(R) Audio)"
   * "Microphone (USB PnP Audio Device)"
   * ```
   */
  name: string;

  /**
   * The native operating-system identifier for the device.
   *
   * @remarks
   * On Windows, this is typically the Core Audio endpoint ID. It is stable
   * enough to be passed back into device selection APIs.
   *
   * @example
   * ```ts
   * "{0.0.0.00000000}.{37439da3-a6eb-4740-8405-6cfbae03dd57}"
   * ```
   */
  id: string;
};

/**
 * Shape of the native binding loaded from the compiled `.node` file.
 *
 * @remarks
 * This type is internal to the TypeScript wrapper layer. It describes the
 * JavaScript object exported by the native addon and consumed by the public
 * API wrapper.
 *
 * The actual implementation is in native C/C++ and is loaded at runtime.
 */
export type NativeAudioBinding = {
  /**
   * Returns the list of available audio devices for the requested direction.
   *
   * @param type - The device direction to query.
   * @returns An array of audio devices currently available on the system.
   *
   * @example
   * ```ts
   * const playbackDevices = binding.listDevices("playback");
   * console.log(playbackDevices);
   * ```
   *
   * @example
   * ```ts
   * const recordingDevices = binding.listDevices("recording");
   * const defaultMic = recordingDevices.find((d) => d.default);
   * console.log(defaultMic?.name);
   * ```
   *
   * @example
   * ```ts
   * for (const device of binding.listDevices("playback")) {
   *   console.log(`${device.default ? "[default] " : ""}${device.name}`);
   * }
   * ```
   */
  listDevices(type: AudioDeviceType): AudioDeviceInfo[];

  /**
   * Sets the current default normal audio device for the given direction.
   *
   * @remarks
   * This changes the device used by standard applications for either:
   * - audio playback, when `type` is `"playback"`
   * - audio recording, when `type` is `"recording"`
   *
   * Use the `id` value returned by {@link listDevices}.
   *
   * @param type - The device direction to update.
   * @param deviceId - The native device identifier returned by {@link listDevices}.
   *
   * @example
   * ```ts
   * const devices = binding.listDevices("playback");
   * const speakers = devices.find((d) => d.name.includes("Speakers"));
   *
   * if (speakers) {
   *   binding.setDefaultDevice("playback", speakers.id);
   * }
   * ```
   *
   * @example
   * ```ts
   * const mics = binding.listDevices("recording");
   * const usbMic = mics.find((d) => d.name.includes("USB"));
   *
   * if (usbMic) {
   *   binding.setDefaultDevice("recording", usbMic.id);
   * }
   * ```
   *
   * @example
   * ```ts
   * // Swap to the first available output device.
   * const devices = binding.listDevices("playback");
   * if (devices.length > 0) {
   *   binding.setDefaultDevice("playback", devices[0].id);
   * }
   * ```
   */
  setDefaultDevice(type: AudioDeviceType, deviceId: string): void;

  /**
   * Sets the current default communication audio device for the given direction.
   *
   * @remarks
   * Communication devices are typically used by apps that prioritize voice
   * calling and conferencing.
   *
   * Use the `id` value returned by {@link listDevices}.
   *
   * @param type - The device direction to update.
   * @param deviceId - The native device identifier returned by {@link listDevices}.
   *
   * @example
   * ```ts
   * const devices = binding.listDevices("recording");
   * const headsetMic = devices.find((d) => d.name.includes("Headset"));
   *
   * if (headsetMic) {
   *   binding.setDefaultCommunicationDevice("recording", headsetMic.id);
   * }
   * ```
   *
   * @example
   * ```ts
   * const speakers = binding.listDevices("playback").find((d) => d.default);
   *
   * if (speakers) {
   *   binding.setDefaultCommunicationDevice("playback", speakers.id);
   * }
   * ```
   *
   * @example
   * ```ts
   * // Set the communication output device to the first available playback device.
   * const playbackDevices = binding.listDevices("playback");
   * if (playbackDevices[0]) {
   *   binding.setDefaultCommunicationDevice("playback", playbackDevices[0].id);
   * }
   * ```
   */
  setDefaultCommunicationDevice(type: AudioDeviceType, deviceId: string): void;
};
