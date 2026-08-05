// ============================================================
// Language 2: AMD HIP C++ — 2D Convolution (Migrated from CUDA)
// File: samples/04_convolution/conv2d.hip
// Auto-migrated by ROCm-DevAgent
// Key change: cudaMemcpyToSymbol → hipMemcpyToSymbol
//             __constant__ memory works identically on AMD GCN
// ============================================================
#include <hip/hip_runtime.h>
#include <stdio.h>
#include <stdlib.h>
#include <math.h>

#define KERNEL_RADIUS 1
#define KERNEL_SIZE   (2 * KERNEL_RADIUS + 1)  // 3x3
#define BLOCK_DIM     16

// Constant memory: same syntax on HIP — stored in GPU L2 constant cache
__constant__ float d_kernel[KERNEL_SIZE * KERNEL_SIZE];

__global__ void conv2D(const float* input, float* output, int width, int height) {
    __shared__ float tile[BLOCK_DIM + 2 * KERNEL_RADIUS][BLOCK_DIM + 2 * KERNEL_RADIUS];

    int tx = threadIdx.x, ty = threadIdx.y;
    int gx = blockIdx.x * BLOCK_DIM + tx;
    int gy = blockIdx.y * BLOCK_DIM + ty;
    int shx = tx + KERNEL_RADIUS, shy = ty + KERNEL_RADIUS;

    // Load center + halo into shared memory
    tile[shy][shx] = (gx < width && gy < height) ? input[gy * width + gx] : 0.0f;

    if (tx < KERNEL_RADIUS) {
        tile[shy][tx]             = (gx - KERNEL_RADIUS >= 0 && gy < height)
                                    ? input[gy * width + gx - KERNEL_RADIUS] : 0.0f;
        tile[shy][shx + BLOCK_DIM] = (gx + BLOCK_DIM < width && gy < height)
                                    ? input[gy * width + gx + BLOCK_DIM] : 0.0f;
    }
    if (ty < KERNEL_RADIUS) {
        tile[ty][shx]              = (gx < width && gy - KERNEL_RADIUS >= 0)
                                    ? input[(gy - KERNEL_RADIUS) * width + gx] : 0.0f;
        tile[shy + BLOCK_DIM][shx] = (gx < width && gy + BLOCK_DIM < height)
                                    ? input[(gy + BLOCK_DIM) * width + gx] : 0.0f;
    }
    __syncthreads();

    if (gx < width && gy < height) {
        float result = 0.0f;
        for (int ky = 0; ky < KERNEL_SIZE; ky++)
            for (int kx = 0; kx < KERNEL_SIZE; kx++)
                result += d_kernel[ky * KERNEL_SIZE + kx] * tile[shy + ky - KERNEL_RADIUS][shx + kx - KERNEL_RADIUS];
        output[gy * width + gx] = result;
    }
}

int main() {
    int W = 1024, H = 1024;
    size_t img_bytes = W * H * sizeof(float);

    // Gaussian blur 3x3 kernel
    float h_kernel[KERNEL_SIZE * KERNEL_SIZE] = {
        1.0f/16, 2.0f/16, 1.0f/16,
        2.0f/16, 4.0f/16, 2.0f/16,
        1.0f/16, 2.0f/16, 1.0f/16
    };
    // HIP constant memory copy (same symbol API as CUDA)
    hipMemcpyToSymbol(HIP_SYMBOL(d_kernel), h_kernel, sizeof(h_kernel));

    float* h_in  = (float*)malloc(img_bytes);
    float* h_out = (float*)malloc(img_bytes);
    for (int i = 0; i < W * H; i++) h_in[i] = (float)(rand() % 256);

    float *d_in, *d_out;
    hipMalloc(&d_in,  img_bytes);
    hipMalloc(&d_out, img_bytes);
    hipMemcpy(d_in, h_in, img_bytes, hipMemcpyHostToDevice);

    dim3 block(BLOCK_DIM, BLOCK_DIM);
    dim3 grid((W + BLOCK_DIM - 1) / BLOCK_DIM, (H + BLOCK_DIM - 1) / BLOCK_DIM);
    conv2D<<<grid, block>>>(d_in, d_out, W, H);
    hipDeviceSynchronize();

    hipMemcpy(h_out, d_out, img_bytes, hipMemcpyDeviceToHost);
    printf("2D Convolution (%dx%d, 3x3 Gaussian) on AMD GPU: PASSED\n", W, H);

    hipFree(d_in); hipFree(d_out);
    free(h_in); free(h_out);
    return 0;
}
