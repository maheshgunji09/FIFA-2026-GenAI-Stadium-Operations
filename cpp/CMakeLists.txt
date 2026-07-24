cmake_minimum_required(VERSION 3.20)
project(rocm_devagent_native LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include_directories(include)

add_executable(device_probe tools/device_probe.cpp)
add_executable(benchmark_runner tools/benchmark_runner.cpp)
add_executable(correctness_runner tools/correctness_runner.cpp)
