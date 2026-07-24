cmake_minimum_required(VERSION 3.18)
project(MultiFileCudaProject LANGUAGES CXX CUDA)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CUDA_STANDARD 17)

include_directories(${CMAKE_CURRENT_SOURCE_DIR}/include)

add_executable(multifile_app
    src/main.cpp
    src/kernel_ops.cu
)

set_target_properties(multifile_app PROPERTIES
    CUDA_SEPARABLE_COMPILATION ON
)
