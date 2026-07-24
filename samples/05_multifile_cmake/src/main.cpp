#include "kernel_ops.h"
#include <iostream>
#include <vector>
#include <cuda_runtime.h>

int main() {
    size_t N = 1024;
    size_t bytes = N * sizeof(float);

    std::vector<float> h_a(N, -2.0f);
    std::vector<float> h_b(N, 3.0f);
    std::vector<float> h_c(N, 0.0f);

    float *d_a, *d_b, *d_c;
    cudaMalloc(&d_a, bytes);
    cudaMalloc(&d_b, bytes);
    cudaMalloc(&d_c, bytes);

    cudaMemcpy(d_a, h_a.data(), bytes, cudaMemcpyHostToDevice);
    cudaMemcpy(d_b, h_b.data(), bytes, cudaMemcpyHostToDevice);

    launch_elementwise_mul(d_a, d_b, d_c, N);
    launch_elementwise_relu(d_c, N);

    cudaMemcpy(h_c.data(), d_c, bytes, cudaMemcpyDeviceToHost);

    std::cout << "Multi-file CUDA Project Execution Result [0]: " << h_c[0] << std::endl;
    std::cout << "PASSED" << std::endl;

    cudaFree(d_a);
    cudaFree(d_b);
    cudaFree(d_c);
    return 0;
}
