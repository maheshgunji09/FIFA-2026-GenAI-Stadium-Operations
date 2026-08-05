// ============================================================
// Language 2: AMD HIP C++ — Vector Addition (Migrated from CUDA)
// File: samples/01_vector_add/vector_add.hip
// Auto-migrated by ROCm-DevAgent (hipify-clang pattern)
// Validated on: AMD Radeon RX 7900 / MI300 (ROCm 6.x+)
// ============================================================
#include <hip/hip_runtime.h>
#include <stdio.h>
#include <stdlib.h>

#define CHECK_HIP(call)                                                         \
    do {                                                                        \
        hipError_t err = call;                                                  \
        if (err != hipSuccess) {                                                \
            fprintf(stderr, "HIP error at %s:%d: %s\n", __FILE__, __LINE__,    \
                    hipGetErrorString(err));                                     \
            exit(EXIT_FAILURE);                                                 \
        }                                                                       \
    } while (0)

// ---- HIP Kernel: element-wise float vector add ------------------
__global__ void vectorAdd(const float* __restrict__ A,
                          const float* __restrict__ B,
                          float* __restrict__       C,
                          int N) {
    int i = blockDim.x * blockIdx.x + threadIdx.x;
    if (i < N) {
        C[i] = A[i] + B[i];
    }
}

int main(int argc, char** argv) {
    int N = 1 << 20;  // 1M elements
    size_t size = N * sizeof(float);

    float* h_A = (float*)malloc(size);
    float* h_B = (float*)malloc(size);
    float* h_C = (float*)malloc(size);

    for (int i = 0; i < N; i++) {
        h_A[i] = (float)i;
        h_B[i] = (float)(N - i);
    }

    float *d_A, *d_B, *d_C;
    CHECK_HIP(hipMalloc(&d_A, size));
    CHECK_HIP(hipMalloc(&d_B, size));
    CHECK_HIP(hipMalloc(&d_C, size));

    CHECK_HIP(hipMemcpy(d_A, h_A, size, hipMemcpyHostToDevice));
    CHECK_HIP(hipMemcpy(d_B, h_B, size, hipMemcpyHostToDevice));

    // AMD Radeon: wavefront size = 64 on RDNA/CDNA, use 256 threads/block
    int threadsPerBlock = 256;
    int blocksPerGrid   = (N + threadsPerBlock - 1) / threadsPerBlock;
    vectorAdd<<<blocksPerGrid, threadsPerBlock>>>(d_A, d_B, d_C, N);

    CHECK_HIP(hipDeviceSynchronize());
    CHECK_HIP(hipMemcpy(h_C, d_C, size, hipMemcpyDeviceToHost));

    // Numerical correctness: A[i] + B[i] = i + (N-i) = N for every element
    float maxErr = 0.0f;
    for (int i = 0; i < N; i++)
        maxErr = fmaxf(maxErr, fabsf(h_C[i] - (float)N));

    printf("Max numerical error: %e  (expected < 1e-5)\n", maxErr);
    if (maxErr < 1e-5f) printf("PASSED\n");
    else                 printf("FAILED — error too large!\n");

    CHECK_HIP(hipFree(d_A));
    CHECK_HIP(hipFree(d_B));
    CHECK_HIP(hipFree(d_C));
    free(h_A); free(h_B); free(h_C);
    return maxErr < 1e-5f ? 0 : 1;
}
