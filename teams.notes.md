# truehear-audio-library-node

Native Node.js audio device library for listing audio devices and setting default audio devices.

This package is designed for the Truehear desktop application and other Node.js applications that need direct access to system audio devices.

Author: @truehear team

## Overview

`truehear-audio-library-node` provides a small TypeScript API backed by a native C addon.

The TypeScript layer exposes a clean npm package API.

The native C layer talks to the operating system audio APIs.

Current platform support:

* Windows

Current features:

* List playback devices
* List recording devices
* Detect the default audio device
* Detect the default communication audio device
* Set the default audio device
* Set the default communication audio device

## Installation

```bash
npm install truehear-audio-library-node
```

If you are working inside the repository during development, install dependencies first:

```bash
npm install
```

## Requirements

This package uses a native Node.js addon.

For development builds on Windows, the following tools are required:

* Node.js
* npm
* Python
* Visual Studio with C++ build tools

The native addon is built using `node-gyp`.

## Build

Build the native addon:

```bash
npm run build:native
```

Build the TypeScript package:

```bash
npm run build:ts
```

Build everything:

```bash
npm run build
```

The native build creates:

```text
build/Release/truehear_audio_native.node
```

The TypeScript build creates:

```text
dist/index.js
dist/index.d.ts
```

## Basic usage

```ts
import { listDevices } from 'truehear-audio-library-node';

const playbackDevices = listDevices('playback');

console.log(playbackDevices);
```

Example output:

```ts
[
  {
    default: true,
    defaultCommunication: false,
    type: 'playback',
    name: 'Speakers (Realtek(R) Audio)',
    id: '{0.0.0.00000000}.{37439da3-a6eb-4740-8405-6cfbae03dd57}'
  }
]
```

## List playback devices

```ts
import { listDevices } from 'truehear-audio-library-node';

const devices = listDevices('playback');

for (const device of devices) {
  console.log(device.name);
  console.log(device.id);
}
```

## List recording devices

```ts
import { listDevices } from 'truehear-audio-library-node';

const devices = listDevices('recording');

for (const device of devices) {
  console.log(device.name);
  console.log(device.id);
}
```

## Set the default playback device

```ts
import {
  listDevices,
  setDefaultDevice,
} from 'truehear-audio-library-node';

const devices = listDevices('playback');

const targetDevice = devices[0];

setDefaultDevice('playback', targetDevice.id);
```

## Set the default recording device

```ts
import {
  listDevices,
  setDefaultDevice,
} from 'truehear-audio-library-node';

const devices = listDevices('recording');

const targetDevice = devices[0];

setDefaultDevice('recording', targetDevice.id);
```

## Set the default communication device

```ts
import {
  listDevices,
  setDefaultCommunicationDevice,
} from 'truehear-audio-library-node';

const devices = listDevices('playback');

const targetDevice = devices[0];

setDefaultCommunicationDevice('playback', targetDevice.id);
```

Communication devices are used by calling and meeting applications such as Teams, Zoom, Discord, and similar applications.

## API

### `listDevices(type)`

Lists audio devices by type.

```ts
listDevices(type: AudioDeviceType): AudioDeviceInfo[]
```

Parameters:

```ts
type AudioDeviceType = 'playback' | 'recording';
```

Returns:

```ts
type AudioDeviceInfo = {
  default: boolean;
  defaultCommunication: boolean;
  type: AudioDeviceType;
  name: string;
  id: string;
};
```

Example:

```ts
const playbackDevices = listDevices('playback');
const recordingDevices = listDevices('recording');
```

### `setDefaultDevice(type, deviceId)`

Sets the normal default audio device.

```ts
setDefaultDevice(type: AudioDeviceType, deviceId: string): void
```

Use this for the main playback or recording device.

Example:

```ts
setDefaultDevice('playback', deviceId);
```

### `setDefaultCommunicationDevice(type, deviceId)`

Sets the default communication audio device.

```ts
setDefaultCommunicationDevice(
  type: AudioDeviceType,
  deviceId: string
): void
```

Use this for communication applications.

Example:

```ts
setDefaultCommunicationDevice('playback', deviceId);
```

## Types

### `AudioDeviceType`

```ts
type AudioDeviceType = 'playback' | 'recording';
```

`playback` means an output device.

Examples:

* Speakers
* Headphones
* HDMI audio output
* Monitor audio output

`recording` means an input device.

Examples:

* Microphone
* Headset microphone
* USB audio input

### `AudioDeviceInfo`

```ts
type AudioDeviceInfo = {
  default: boolean;
  defaultCommunication: boolean;
  type: AudioDeviceType;
  name: string;
  id: string;
};
```

Fields:

`default`

Whether this device is the current normal default device.

`defaultCommunication`

Whether this device is the current default communication device.

`type`

The device type. This is either `playback` or `recording`.

`name`

The human-readable device name.

`id`

The native operating-system device identifier. Use this value when calling `setDefaultDevice` or `setDefaultCommunicationDevice`.

## Development tests

List devices through the TypeScript wrapper:

```bash
npx tsx node/tests/list.devices.ts
```

Set a playback device by id:

```bash
npx tsx node/tests/set.device.ts "{device-id}"
```

Test the raw native addon:

```bash
node node/tests/native.test.cjs
```

## Project structure

```text
include/
  Public C headers

src/
  Native C implementation and Node-API addon

node/
  TypeScript package source

node/domain/
  Public TypeScript types

node/tests/
  Development test files

dist/
  Generated TypeScript output

build/
  Generated native addon output
```

## Architecture

The package is split into three layers.

```text
TypeScript API
  node/index.ts

Node native addon bridge
  src/addon.c

Operating system audio implementation
  src/truehear_audio_win.c
```

The TypeScript API is what npm users import.

The native addon bridge converts JavaScript values to C values and C values back to JavaScript values.

The operating system implementation talks to Windows audio APIs.

## Error handling

Invalid JavaScript arguments throw `TypeError`.

Native audio failures throw `Error`.

Example:

```ts
try {
  const devices = listDevices('playback');
  console.log(devices);
} catch (error) {
  console.error(error);
}
```

## License

ISC

## Author

@truehear team
