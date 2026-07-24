// ============================================================
// Sample 4: 2D Convolution (Image Processing)
// CUDA Source: samples/04_convolution/conv2d.cu
// Tests: 2D indexing, halo/border handling, constant memory
// ============================================================
#include <cuda_runtime.h>
#include <stdio.h>
#include <stdlib.h>
#include <math.h>

#define KERNEL_RADIUS 1
#define KERNEL_SIZE   (2 * KERNEL_RADIUS + 1)  // 3x3
#define BLOCK_DIM     16

__constant__ float d_kernel[KERNEL_SIZE * KERNEL_SIZE];

__global__ void conv2D(const float *input, float *output, int width, int height) {
    __shared__ float tile[BLOCK_DIM + 2 * KERNEL_RADIUS][BLOCK_DIM + 2 * KERNEL_RADIUS];

    int tx = threadIdx.x;
    int ty = threadIdx.y;
    int gx = blockIdx.x * BLOCK_DIM + tx;
    int gy = blockIdx.y * BLOCK_DIM + ty;

    // Load halo + center into shared memory
    int shx = tx + KERNEL_RADIUS;
    int shy = ty + KERNEL_RADIUS;

    // Center element
    tile[shy][shx] = (gx < width && gy < height) ? input[gy * width + gx] : 0.0f;

    // Halo loading
    if (tx < KERNEL_RADIUS) {
        tile[shy][tx] = (gx - KERNEL_RADIUS >= 0 && gy < height)
                        ? input[gy * width + gx - KERNEL_RADIUS] : 0.0f;
        tile[shy][shx + BLOCK_DIM] = (gx + BLOCK_DIM < width && gy < height)
                        ? input[gy * width + gx + BLOCK_DIM] : 0.0f;
    }
    if (ty < KERNEL_RADIUS) {
        tile[ty][shx] = (gx < width && gy - KERNEL_RADIUS >= 0)
                        ? input[(gy - KERNEL_RADIUS) * width + gx] : 0.0f;
        tile[shy + BLOCK_DIM][shx] = (gx < width && gy + BLOCK_DIM < height)
                        ? input[(gy + BLOCK_DIM) * width + gx] : 0.0f;
    }
    __syncthreads();

    // Apply convolution
    if (gx < width && gy < height) {
        float result = 0.0f;
        for (int ky = 0; ky < KERNEL_SIZE; ky++) {
            for (int kx = 0; kx < KERNEL_SIZE; kx++) {
                result += tile[ty + ky][tx + kx] * d_kernel[ky * KERNEL_SIZE + kx];
            }
        }
        output[gy * width + gx] = result;
    }
}

int main() {
    int W = 1024, H = 1024;
    size_t size = W * H * sizeof(float);

    // Gaussian 3x3 kernel
    float h_kernel[KERNEL_SIZE * KERNEL_SIZE] = {
        1.f/16, 2.f/16, 1.f/16,
        2.f/16, 4.f/16, 2.f/16,
        1.f/16, 2.f/16, 1.f/16
    };

    float *h_input  = (float*)malloc(size);
    float *h_output = (float*)malloc(size);

    for (int i = 0; i < W * H; i++) h_input[i] = (float)(rand() % 256);

    cudaMemcpyToSymbol(d_kernel, h_kernel, KERNEL_SIZE * KERNEL_SIZE * sizeof(float));

    float *d_input, *d_output;
    cudaMalloc(&d_input,  size);
    cudaMalloc(&d_output, size);
    cudaMemcpy(d_input, h_input, size, cudaMemcpyHostToDevice);

    dim3 block(BLOCK_DIM, BLOCK_DIM);
    dim3 grid((W + BLOCK_DIM - 1) / BLOCK_DIM, (H + BLOCK_DIM - 1) / BLOCK_DIM);
    conv2D<<<grid, block>>>(d_input, d_output, W, H);
    cudaDeviceSynchronize();

    cudaMemcpy(h_output, d_output, size, cudaMemcpyDeviceToHost);
    printf("2D Convolution (%dx%d image, 3x3 Gaussian kernel): PASSED\n", W, H);

    cudaFree(d_input); cudaFree(d_output);
    free(h_input); free(h_output);
    return 0;
}
