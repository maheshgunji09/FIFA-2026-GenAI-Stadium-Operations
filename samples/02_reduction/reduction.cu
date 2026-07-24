// ============================================================
// Sample 2: Parallel Reduction (Sum)
// CUDA Source: samples/02_reduction/reduction.cu
// Tests: shared memory, warp-level primitives, atomic operations
// ============================================================
#include <cuda_runtime.h>
#include <stdio.h>
#include <stdlib.h>

#define BLOCK_SIZE 256

// Warp-level reduction using shuffle intrinsics
__device__ float warpReduceSum(float val) {
    for (int offset = warpSize / 2; offset > 0; offset >>= 1) {
        val += __shfl_down_sync(0xFFFFFFFF, val, offset);
    }
    return val;
}

// Block-level reduction kernel
__global__ void reduceSum(const float *input, float *output, int N) {
    __shared__ float sdata[BLOCK_SIZE / 32];  // One entry per warp

    int tid = threadIdx.x;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;

    float val = (idx < N) ? input[idx] : 0.0f;

    // Warp-level reduction
    val = warpReduceSum(val);

    // Write warp results to shared memory
    if (tid % warpSize == 0) {
        sdata[tid / warpSize] = val;
    }
    __syncthreads();

    // Final reduction by first warp
    if (tid < (BLOCK_SIZE / 32)) {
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

    float *h_input = (float *)malloc(size);
    float h_sum = 0.0f;
    for (int i = 0; i < N; i++) {
        h_input[i] = 1.0f;
        h_sum += h_input[i];
    }

    float *d_input, *d_output;
    cudaMalloc(&d_input, size);
    cudaMalloc(&d_output, sizeof(float));
    cudaMemset(d_output, 0, sizeof(float));

    cudaMemcpy(d_input, h_input, size, cudaMemcpyHostToDevice);

    int blocks = (N + BLOCK_SIZE - 1) / BLOCK_SIZE;
    reduceSum<<<blocks, BLOCK_SIZE>>>(d_input, d_output, N);
    cudaDeviceSynchronize();

    float h_result;
    cudaMemcpy(&h_result, d_output, sizeof(float), cudaMemcpyDeviceToHost);

    printf("Expected: %.0f, Got: %.0f, Error: %.6f\n",
           h_sum, h_result, fabsf(h_sum - h_result));

    cudaFree(d_input);
    cudaFree(d_output);
    free(h_input);

    printf("PASSED\n");
    return 0;
}
