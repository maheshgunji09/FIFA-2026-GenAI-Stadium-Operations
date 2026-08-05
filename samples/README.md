# 🎯 ROCm-DevAgent: Ordered CUDA-to-ROCm Benchmark Suite

This directory contains the **5 official benchmark projects** used by **ROCm-DevAgent** to evaluate autonomous CUDA-to-ROCm migration, HIP compilation, numerical validation, and performance profiling.

The benchmark suite is structured in **ascending order of difficulty** (Level 1 to Level 5) to systematically test different CUDA feature sets and build systems.

---

## 📊 Benchmark Suite Hierarchy

| Order | Level | Project Directory | Key CUDA Features Tested | Expected ROCm Migration Pattern |
|:---:|:---:|:---|:---|:---|
| **01** | **Level 1 (Basic)** | [`01_vector_add/`](./01_vector_add) | `cudaMalloc`, `cudaMemcpy`, `<<<>>>` launch syntax, element-wise kernel | Direct mechanical syntax replacement (`hipMalloc`, `hipMemcpy`, `hipLaunchKernelGGL`) |
| **02** | **Level 2 (Intermediate)** | [`02_reduction/`](./02_reduction) | Shared memory `__shared__`, warp shuffle `__shfl_down_sync`, `atomicAdd` | Warp size adaptation (`warpSize` 64 vs 32), HIP atomic replacement |
| **03** | **Level 3 (Advanced)** | [`03_matrix_mul/`](./03_matrix_mul) | 2D Tiled Shared Memory matrices, thread synchronization `__syncthreads()` | Tile dimension tuning, AMD CDNA/RDNA shared memory bank alignment |
| **04** | **Level 4 (Expert)** | [`04_convolution/`](./04_convolution) | 2D Image Convolution, `__constant__` memory, halo boundary exchange | Constant memory symbol migration (`hipMemcpyToSymbol`), boundary halo handling |
| **05** | **Level 5 (Enterprise)** | [`05_multifile_cmake/`](./05_multifile_cmake) | Multi-file `.cu`/`.h` project structure, `CMakeLists.txt` build system | Full CMake build system refactoring (`find_package(HIP)` / `enable_language(HIP)`) |

---

## 🚀 How to Run the Benchmark Workflow

### Option A: Via Command Line Replay (`replay.sh`)
To run all 5 projects sequentially through the autonomous migration pipeline:

```bash
bash replay.sh
```

### Option B: Via Web Dashboard (Interactive)
1. Launch the local web server:
   ```bash
   python server.py
   ```
2. Open **[http://127.0.0.1:8000](http://127.0.0.1:8000)** in your browser.
3. Select any benchmark project from the sidebar (ordered 1 to 5) and click **▶ Run on AMD Hardware**.

---

## ➕ Custom Projects
You can also import your own custom CUDA projects via the **"+ Import Project"** button in the Web Dashboard or by posting to `/api/projects/import`. Custom projects will be registered dynamically alongside these 5 core benchmarks!
