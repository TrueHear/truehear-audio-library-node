#include "truehear_audio.h"

#include <stdio.h>

static const char *audio_device_type_to_string(TruehearAudioDeviceType type) {
  switch (type) {
  case TRUEHEAR_AUDIO_DEVICE_TYPE_PLAYBACK:
    return "playback";

  case TRUEHEAR_AUDIO_DEVICE_TYPE_RECORDING:
    return "recording";

  default:
    return "unknown";
  }
}

static void print_device_list(TruehearAudioDeviceType type) {
  TruehearAudioDeviceInfoList list;

  printf("\n");
  printf("============================================================\n");
  printf("%s devices\n", audio_device_type_to_string(type));
  printf("============================================================\n");

  int result = truehear_audio_list_devices(type, &list);

  if (result != 0) {
    printf("Failed to list devices.\n");
    printf("Error: %s\n", truehear_audio_get_last_error());
    return;
  }

  printf("Found %d device(s).\n\n", list.count);

  for (int i = 0; i < list.count; i++) {
    TruehearAudioDeviceInfo *device = &list.items[i];
    
    printf("[%d]\n", i);
    printf("  name: %s\n", device->name != NULL ? device->name : "(null)");
    printf("  id:   %s\n", device->id != NULL ? device->id : "(null)");
    printf("  type: %s\n", audio_device_type_to_string(device->type));
    printf("  default: %s\n", device->is_default ? "yes" : "no");
    printf("  default communication: %s\n",
           device->is_default_communication ? "yes" : "no");
    printf("\n");
  }

  truehear_audio_free_device_list(&list);
}

int main(void) {
  print_device_list(TRUEHEAR_AUDIO_DEVICE_TYPE_PLAYBACK);
  print_device_list(TRUEHEAR_AUDIO_DEVICE_TYPE_RECORDING);

  return 0;
}