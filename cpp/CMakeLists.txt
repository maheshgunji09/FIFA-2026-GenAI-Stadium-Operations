cmake_minimum_required(VERSION 3.20)
project(rocm_devagent_native LANGUAGES CXX)

# ---------------------------------------------------------------
# Language 3: CMake — Cross-platform build configuration
# Supports: CPU-only build and AMD HIP/ROCm GPU build
# ---------------------------------------------------------------
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

include_directories(include)

# Core native benchmark tools (C++17)
add_executable(device_probe          tools/device_probe.cpp)
add_executable(benchmark_runner      tools/benchmark_runner.cpp)
add_executable(correctness_runner    tools/correctness_runner.cpp)
add_executable(rocm_capability_probe tools/rocm_capability_probe.cpp)

# ---------------------------------------------------------------
# Optional AMD HIP support (enable with: cmake -DWITH_HIP=ON)
# ---------------------------------------------------------------
option(WITH_HIP "Build AMD HIP GPU targets" OFF)

if(WITH_HIP)
    find_package(HIP REQUIRED)
    enable_language(HIP)

    set_source_files_properties(tools/rocm_capability_probe.cpp
        PROPERTIES LANGUAGE HIP
    )
    target_compile_definitions(rocm_capability_probe PRIVATE __HIP_PLATFORM_AMD__)
    target_link_libraries(rocm_capability_probe hip::device)

    message(STATUS "HIP enabled — targets will compile for AMD Radeon GPU")
else()
    message(STATUS "CPU-only build — run with -DWITH_HIP=ON on AMD ROCm hardware")
endif()
