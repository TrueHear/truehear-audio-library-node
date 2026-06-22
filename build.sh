#!/usr/bin/bash
set -e
echo "rm -rf build"
rm -rf build
echo "cmake -S . -B build -DCMAKE_C_COMPILER=clang-cl"
cmake -S . -B build -DCMAKE_C_COMPILER=clang-cl
echo "cmake --build build"
cmake --build build
echo "./build/"