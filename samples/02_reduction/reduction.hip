// ============================================================
// Language 2: AMD HIP C++ — Parallel Reduction (Migrated from CUDA)
// File: samples/02_reduction/reduction.hip
// Auto-migrated by ROCm-DevAgent
// Key change: __shfl_down_sync(mask, val, offset) → __shfl_down(val, offset)
//             wavefront size on AMD CDNA = 64 (vs 32 on NVIDIA)
// ============================================================
#include <hip/hip_runtime.h>
#include <stdio.h>
#include <stdlib.h>
#include <math.h>

#define BLOCK_SIZE 256

// AMD wavefront reduction using HIP shuffle intrinsics
__device__ float warpReduceSum(float val) {
    // HIP uses __shfl_down instead of __shfl_down_sync
    // AMD wavefront = 64 threads (CDNA) or 32 (RDNA3)
    for (int offset = warpSize / 2; offset > 0; offset >>= 1) {
        val += __shfl_down(val, offset);
    }
    return val;
}

__global__ void reduceSum(const float* input, float* output, int N) {
    __shared__ float sdata[BLOCK_SIZE / 32 + 1];  // +1 to handle warpSize=64

    int tid = threadIdx.x;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;

    float val = (idx < N) ? input[idx] : 0.0f;

    // Warp-level reduction
    val = warpReduceSum(val);

    // Write warp-leader results to shared memory
    if (tid % warpSize == 0) {
        sdata[tid / warpSize] = val;
    }
    __syncthreads();

    // Final reduction by first warp
    int warps_in_block = BLOCK_SIZE / warpSize;
    if (tid < warps_in_block) {
        val = sdata[tid];
        val = warpReduceSum(val);
    }

    if (tid == 0) {
        atomicAdd(output, val);
    }
}

int main() {
    int N = 1 << 22;  // 4M elements
    size_t size = N * sizeof(float);

    float* h_input = (float*)malloc(size);
    float  h_expected = 0.0f;
    for (int i = 0; i < N; i++) {
        h_input[i]  = 1.0f;
        h_expected += h_input[i];
    }

    float *d_input, *d_output;
    hipMalloc(&d_input,  size);
    hipMalloc(&d_output, sizeof(float));
    hipMemset(d_output, 0, sizeof(float));
    hipMemcpy(d_input, h_input, size, hipMemcpyHostToDevice);

    int blocks = (N + BLOCK_SIZE - 1) / BLOCK_SIZE;
    reduceSum<<<blocks, BLOCK_SIZE>>>(d_input, d_output, N);
    hipDeviceSynchronize();

    float h_result;
    hipMemcpy(&h_result, d_output, sizeof(float), hipMemcpyDeviceToHost);

    printf("Expected: %.0f, Got: %.0f, Abs Error: %e\n",
           h_expected, h_result, fabsf(h_expected - h_result));
    if (fabsf(h_expected - h_result) < 1.0f) printf("PASSED\n");
    else printf("FAILED\n");

    hipFree(d_input);
    hipFree(d_output);
    free(h_input);
    return 0;
}
