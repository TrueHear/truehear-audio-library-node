# truehear-audio-library-node

Native Node.js audio library for listing audio devices and setting default audio devices.

Author: @truehear team

## Installation

Install the package with npm:

```bash
npm install truehear-audio-library-node
```

## Platform support

Currently supported platform:

```text
Windows
```

This package uses a native Node.js addon to access system audio devices.

## Basic usage

```ts
import { listDevices } from 'truehear-audio-library-node';

const devices = listDevices('playback');

console.log(devices);
```

## List playback devices

Playback devices are output devices such as speakers, headphones, HDMI output, or monitor audio.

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

## List recording devices

Recording devices are input devices such as microphones, headset microphones, or USB audio input devices.

```ts
import { listDevices } from 'truehear-audio-library-node';

const recordingDevices = listDevices('recording');

console.log(recordingDevices);
```

## Set the default playback device

Use the device `id` returned from `listDevices`.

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

Communication devices are used by calling and meeting applications.

```ts
import {
  listDevices,
  setDefaultCommunicationDevice,
} from 'truehear-audio-library-node';

const devices = listDevices('playback');

const targetDevice = devices[0];

setDefaultCommunicationDevice('playback', targetDevice.id);
```

## API

### `listDevices(type)`

Lists audio devices.

```ts
listDevices(type: AudioDeviceType): AudioDeviceInfo[]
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

Example:

```ts
setDefaultCommunicationDevice('playback', deviceId);
```

## Types

### `AudioDeviceType`

```ts
type AudioDeviceType = 'playback' | 'recording';
```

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

## Device ID

The `id` field is the native operating system device identifier.

Use this value when calling:

```ts
setDefaultDevice(type, deviceId);
setDefaultCommunicationDevice(type, deviceId);
```

## Error handling

Invalid arguments throw `TypeError`.

Native audio failures throw `Error`.

```ts
import { listDevices } from 'truehear-audio-library-node';

try {
  const devices = listDevices('playback');
  console.log(devices);
} catch (error) {
  console.error(error);
}
```

## License

ISC
