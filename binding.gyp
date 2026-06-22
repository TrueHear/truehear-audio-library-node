{
  "targets": [
    {
      "target_name": "truehear_audio_native",
      "sources": [
        "src/addon.c",
        "src/truehear_audio_win.c",
        "src/policy_config_guids.c",
        "src/mmdevice_guids.c"
      ],
      "include_dirs": [
        "include"
      ],
      "defines": [
        "NAPI_VERSION=8"
      ],
      "conditions": [
        [
          "OS==\"win\"",
          {
            "libraries": [
              "ole32.lib",
              "mmdevapi.lib",
              "uuid.lib"
            ],
            "msvs_settings": {
              "VCCLCompilerTool": {
                "WarningLevel": 4,
                "DebugInformationFormat": 3
              }
            }
          }
        ],
        [
          "OS!=\"win\"",
          {
            "sources!": [
              "src/truehear_audio_win.c"
            ]
          }
        ]
      ]
    }
  ]
}