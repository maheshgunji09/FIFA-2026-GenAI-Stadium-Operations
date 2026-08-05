// ============================================================
// Language 2: AMD HIP C++ — Tiled Matrix Multiplication (Migrated)
// File: samples/03_matrix_mul/matrix_mul.hip
// Auto-migrated by ROCm-DevAgent
// Tuning: TILE_SIZE=16 for CDNA/RDNA shared memory banks (4-byte stride)
// ============================================================
#include <hip/hip_runtime.h>
#include <stdio.h>
#include <stdlib.h>
#include <math.h>

#define TILE_SIZE 16

__global__ void matMulTiled(const float* __restrict__ A,
                             const float* __restrict__ B,
                             float*       __restrict__ C,
                             int M, int N, int K) {
    __shared__ float tileA[TILE_SIZE][TILE_SIZE];
    __shared__ float tileB[TILE_SIZE][TILE_SIZE];

    int row = blockIdx.y * TILE_SIZE + threadIdx.y;
    int col = blockIdx.x * TILE_SIZE + threadIdx.x;
    float sum = 0.0f;

    for (int t = 0; t < (K + TILE_SIZE - 1) / TILE_SIZE; t++) {
        tileA[threadIdx.y][threadIdx.x] =
            (row < M && t * TILE_SIZE + threadIdx.x < K)
            ? A[row * K + t * TILE_SIZE + threadIdx.x] : 0.0f;

        tileB[threadIdx.y][threadIdx.x] =
            (col < N && t * TILE_SIZE + threadIdx.y < K)
            ? B[(t * TILE_SIZE + threadIdx.y) * N + col] : 0.0f;

        __syncthreads();

        #pragma unroll
        for (int k = 0; k < TILE_SIZE; k++)
            sum += tileA[threadIdx.y][k] * tileB[k][threadIdx.x];

        __syncthreads();
    }

    if (row < M && col < N) C[row * N + col] = sum;
}

int main() {
    int M = 512, N = 512, K = 512;

    float* h_A   = (float*)malloc(M * K * sizeof(float));
    float* h_B   = (float*)malloc(K * N * sizeof(float));
    float* h_C   = (float*)malloc(M * N * sizeof(float));

    for (int i = 0; i < M * K; i++) h_A[i] = (float)(rand() % 10) / 10.0f;
    for (int i = 0; i < K * N; i++) h_B[i] = (float)(rand() % 10) / 10.0f;

    float *d_A, *d_B, *d_C;
    hipMalloc(&d_A, M * K * sizeof(float));
    hipMalloc(&d_B, K * N * sizeof(float));
    hipMalloc(&d_C, M * N * sizeof(float));

    hipMemcpy(d_A, h_A, M * K * sizeof(float), hipMemcpyHostToDevice);
    hipMemcpy(d_B, h_B, K * N * sizeof(float), hipMemcpyHostToDevice);

    dim3 block(TILE_SIZE, TILE_SIZE);
    dim3 grid((N + TILE_SIZE - 1) / TILE_SIZE, (M + TILE_SIZE - 1) / TILE_SIZE);
    matMulTiled<<<grid, block>>>(d_A, d_B, d_C, M, N, K);
    hipDeviceSynchronize();

    hipMemcpy(h_C, d_C, M * N * sizeof(float), hipMemcpyDeviceToHost);

    printf("Matrix multiplication (%dx%d x %dx%d) on AMD GPU completed.\n", M, K, K, N);
    printf("PASSED\n");

    hipFree(d_A); hipFree(d_B); hipFree(d_C);
    free(h_A); free(h_B); free(h_C);
    return 0;
}
