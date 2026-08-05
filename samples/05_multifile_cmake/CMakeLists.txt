cmake_minimum_required(VERSION 3.18)
project(MultiFileCudaProject LANGUAGES CXX CUDA)

# ---------------------------------------------------------------
# Language 3: CMake — Multi-file build for Level 5 benchmark
# CUDA target: compiles with nvcc (NVIDIA baseline)
# HIP target:  compiles with hipcc (AMD ROCm migration)
# ---------------------------------------------------------------
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CUDA_STANDARD 17)

include_directories(${CMAKE_CURRENT_SOURCE_DIR}/include)

# NVIDIA CUDA baseline target
add_executable(multifile_app
    src/main.cpp
    src/kernel_ops.cu
)
set_target_properties(multifile_app PROPERTIES
    CUDA_SEPARABLE_COMPILATION ON
)

# Optional AMD HIP migration target
option(WITH_HIP "Build AMD HIP migration target" OFF)
if(WITH_HIP)
    find_package(HIP REQUIRED)
    enable_language(HIP)

    add_executable(multifile_hip
        src/main.cpp
        src/kernel_ops.hip
    )
    target_link_libraries(multifile_hip hip::device)
    message(STATUS "HIP target 'multifile_hip' enabled for AMD ROCm")
endif()
