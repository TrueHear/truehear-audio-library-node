#include "truehear_audio.h"

#include <stdio.h>
#include <string.h>

static int parse_device_type(const char *value,
                             TruehearAudioDeviceType *out_type) {
  if (value == NULL || out_type == NULL) {
    return -1;
  }

  if (strcmp(value, "playback") == 0) {
    *out_type = TRUEHEAR_AUDIO_DEVICE_TYPE_PLAYBACK;
    return 0;
  }

  if (strcmp(value, "recording") == 0) {
    *out_type = TRUEHEAR_AUDIO_DEVICE_TYPE_RECORDING;
    return 0;
  }

  return -1;
}

static void print_usage(void) {
  printf("Usage:\n");
  printf("  set_device.exe <playback|recording> <default|communication> "
         "<device-id>\n");
  printf("\n");
  printf("Examples:\n");
  printf("  set_device.exe playback default \"{0.0.0.00000000}.{...}\"\n");
  printf(
      "  set_device.exe playback communication \"{0.0.0.00000000}.{...}\"\n");
  printf("  set_device.exe recording default \"{0.0.1.00000000}.{...}\"\n");
  printf(
      "  set_device.exe recording communication \"{0.0.1.00000000}.{...}\"\n");
}

int main(int argc, char **argv) {
  if (argc < 4) {
    print_usage();
    return 1;
  }

  const char *type_arg = argv[1];
  const char *mode_arg = argv[2];
  const char *device_id = argv[3];

  TruehearAudioDeviceType type;

  if (parse_device_type(type_arg, &type) != 0) {
    printf("Invalid device type: %s\n", type_arg);
    print_usage();
    return 1;
  }

  int result = -1;

  if (strcmp(mode_arg, "default") == 0) {
    result = truehear_audio_set_default_device(type, device_id);
  } else if (strcmp(mode_arg, "communication") == 0) {
    result = truehear_audio_set_default_communication_device(type, device_id);
  } else {
    printf("Invalid mode: %s\n", mode_arg);
    print_usage();
    return 1;
  }

  if (result != 0) {
    printf("Failed to set audio device.\n");
    printf("Error: %s\n", truehear_audio_get_last_error());
    return 1;
  }

  printf("Audio device changed successfully.\n");
  return 0;
}