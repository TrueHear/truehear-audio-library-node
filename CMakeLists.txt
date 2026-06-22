cmake_minimum_required(VERSION 3.10)

project(truehear_audio_router C)

set(CMAKE_C_STANDARD 11)
set(CMAKE_C_STANDARD_REQUIRED ON)

# Helps clangd / editor tooling find includes and compile flags.
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)

# -----------------------------------------------------------------------------------------------
# Shared source list
# -----------------------------------------------------------------------------------------------

set(TRUEHEAR_AUDIO_SOURCES
    src/truehear_audio_win.c
    src/policy_config_guids.c
    src/mmdevice_guids.c
)

set(TRUEHEAR_AUDIO_INCLUDE_DIR
    ${CMAKE_CURRENT_SOURCE_DIR}/include
)

# -----------------------------------------------------------------------------------------------
# Static library
# -----------------------------------------------------------------------------------------------

add_library(truehear_audio_static STATIC
    ${TRUEHEAR_AUDIO_SOURCES}
)

target_include_directories(truehear_audio_static PUBLIC
    ${TRUEHEAR_AUDIO_INCLUDE_DIR}
)

target_link_libraries(truehear_audio_static PRIVATE
    Ole32
    Mmdevapi
    uuid
)

if(MSVC)
    target_compile_options(truehear_audio_static PRIVATE
        /W4
        /WX
        /Zi
    )
else()
    target_compile_options(truehear_audio_static PRIVATE
        -Wall
        -Wextra
        -Werror
        -g
    )
endif()

set_target_properties(truehear_audio_static PROPERTIES
    OUTPUT_NAME truehear_audio
)

# -----------------------------------------------------------------------------------------------
# Shared library
# -----------------------------------------------------------------------------------------------

add_library(truehear_audio_shared SHARED
    ${TRUEHEAR_AUDIO_SOURCES}
)

target_include_directories(truehear_audio_shared PUBLIC
    ${TRUEHEAR_AUDIO_INCLUDE_DIR}
)

target_link_libraries(truehear_audio_shared PRIVATE
    Ole32
    Mmdevapi
    uuid
)

if(MSVC)
    target_compile_options(truehear_audio_shared PRIVATE
        /W4
        /WX
        /Zi
    )
else()
    target_compile_options(truehear_audio_shared PRIVATE
        -Wall
        -Wextra
        -Werror
        -g
    )
endif()

set_target_properties(truehear_audio_shared PROPERTIES
    OUTPUT_NAME truehear_audio

    # This helps export plain C functions from the DLL without manually adding
    # __declspec(dllexport) for every public function.
    WINDOWS_EXPORT_ALL_SYMBOLS ON
)

# -----------------------------------------------------------------------------------------------
# Tests
# -----------------------------------------------------------------------------------------------

add_executable(list_device_test
    tests/list_device_test.c
)

target_include_directories(list_device_test PRIVATE
    ${TRUEHEAR_AUDIO_INCLUDE_DIR}
)

target_link_libraries(list_device_test PRIVATE
    truehear_audio_static
)

if(MSVC)
    target_compile_options(list_device_test PRIVATE
        /W4
        /WX
        /Zi
    )
else()
    target_compile_options(list_device_test PRIVATE
        -Wall
        -Wextra
        -Werror
        -g
    )
endif()

add_executable(set_device_test
    tests/set_device_test.c
)

target_include_directories(set_device_test PRIVATE
    ${TRUEHEAR_AUDIO_INCLUDE_DIR}
)

target_link_libraries(set_device_test PRIVATE
    truehear_audio_static
)

if(MSVC)
    target_compile_options(set_device_test PRIVATE
        /W4
        /WX
        /Zi
    )
else()
    target_compile_options(set_device_test PRIVATE
        -Wall
        -Wextra
        -Werror
        -g
    )
endif()