#ifndef TRUEHEAR_AUDIO_DEVICE_TYPES_H
#define TRUEHEAR_AUDIO_DEVICE_TYPES_H

/*
 * Public audio device data types.
 *
 * This header contains only shared type definitions.
 * It does not include Windows COM headers.
 * It does not know about IMMDevice, IPolicyConfig, PipeWire, CoreAudio, etc.
 *
 * Goal:
 *
 *   TypeScript API shape
 *        ↓
 *   Clean C structs
 *        ↓
 *   Platform-specific implementation fills the structs
 *
 */

#ifdef __cplusplus
extern "C" {
#endif

/* ---------------------------------------------------------------------------------------------- */
/* Audio device type                                                                              */
/* ---------------------------------------------------------------------------------------------- */

/*
 * Playback or recording device.
 *
 */
typedef enum TruehearAudioDeviceType {
  /*
   * Output device.
   *
   * Examples:
   * - speakers
   * - headphones
   * - HDMI output
   */
  TRUEHEAR_AUDIO_DEVICE_TYPE_PLAYBACK = 0,

  /*
   * Input device.
   *
   * Examples:
   * - microphone
   * - headset microphone
   * - USB audio input
   */
  TRUEHEAR_AUDIO_DEVICE_TYPE_RECORDING = 1
} TruehearAudioDeviceType;

/* ---------------------------------------------------------------------------------------------- */
/* Audio device info                                                                                */
/* ---------------------------------------------------------------------------------------------- */

/*
 * Information about one audio device.
 *
 * This is the C equivalent of the TypeScript AudioDeviceInfo type.
 *
 * Important memory rule:
 *
 *   name, id, and device are pointers.
 *
 * In the library implementation, these strings will usually be allocated by
 * the library and freed by a matching cleanup function later.
 *
 * Callers should treat these strings as read-only.
 */
typedef struct TruehearAudioDeviceInfo {
  /*
   * Whether this device is the system default device for its type.
   *
   * For playback devices:
   *   system default output device
   *
   * For recording devices:
   *   system default input device
   *
   * 0 = false
   * non-zero = true
   *
   * Note:
   * We use int instead of bool because it is simple and stable across C/C++
   * boundaries.
   */
  int is_default;

  /*
   * Whether this device is the system default communication device.
   *
   * On Windows this is meaningful:
   * - Teams
   * - Zoom
   * - calls
   * - communication apps
   *
   * On Linux/macOS this may not exist, so the implementation can set this to 0.
   *
   * 0 = false
   * non-zero = true
   */
  int is_default_communication;

  /*
   * Playback or recording device.
   */
  TruehearAudioDeviceType type;

  /*
   * Friendly display name for UI.
   *
   * Example:
   *
   *   "Speakers (Realtek(R) Audio)"
   */
  char *name;

  /*
   * Stable identifier used to select/change devices.
   *
   * Platform examples:
   *
   *   Windows:
   *     IMMDevice endpoint ID string
   *
   *   Linux:
   *     PipeWire node ID stored as a string
   *
   *   macOS:
   *     CoreAudio device identifier depending on implementation
   */
  char *id;

} TruehearAudioDeviceInfo;

/* ---------------------------------------------------------------------------------------------- */
/* Audio device list                                                                                */
/* ---------------------------------------------------------------------------------------------- */

/*
 * A list of audio devices returned by the library.
 *
 * This gives us a simple C equivalent of:
 *
 *   AudioDeviceInfo[]
 */
typedef struct TruehearAudioDeviceInfoList {
  /*
   * Pointer to the first device item.
   *
   * Can be NULL when count is 0.
   */
  TruehearAudioDeviceInfo *items;

  /*
   * Number of items in the list.
   */
  int count;
} TruehearAudioDeviceInfoList;

#ifdef __cplusplus
}
#endif

#endif /* TRUEHEAR_AUDIO_DEVICE_TYPES_H */