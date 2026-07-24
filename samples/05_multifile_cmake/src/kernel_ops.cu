#include "kernel_ops.h"
#include <cuda_runtime.h>
#include <stdio.h>

__global__ void elem_mul_kernel(const float *a, const float *b, float *c, size_t n) {
    size_t idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        c[idx] = a[idx] * b[idx];
    }
}

__global__ void relu_kernel(float *a, size_t n) {
    size_t idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        a[idx] = a[idx] > 0.0f ? a[idx] : 0.0f;
    }
}

extern "C" void launch_elementwise_mul(const float *a, const float *b, float *c, size_t n) {
    int threads = 256;
    int blocks = (n + threads - 1) / threads;
    elem_mul_kernel<<<blocks, threads>>>(a, b, c, n);
    cudaDeviceSynchronize();
}

extern "C" void launch_elementwise_relu(float *a, size_t n) {
    int threads = 256;
    int blocks = (n + threads - 1) / threads;
    relu_kernel<<<blocks, threads>>>(a, n);
    cudaDeviceSynchronize();
}
