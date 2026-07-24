# Track 2, Team Antigravity, ROCm-DevAgent

## 🚀 Application Summary
**ROCm-DevAgent** is an autonomous, evidence-driven CUDA-to-ROCm migration and optimization platform built for AMD Radeon GPUs and ROCm. 

Instead of stopping after mechanical syntax conversion, ROCm-DevAgent:
1. **Inspects** CUDA repositories (`.cu`, `.cuh`, `CMakeLists.txt`).
2. **Plans** target architecture migrations (`gfx1100`).
3. **Translates** code using AMD's official `hipify-clang` AST rules with `hipify-perl` regex fallback and warp shuffle transformations (`__shfl_down`).
4. **Compiles & Verifies** numerical correctness across data types (`float32`, `float64`) with strict tolerance assertions ($rtol=10^{-5}, atol=10^{-6}$).
5. **Profiles** kernel execution timing statistics ($CV \le 5\%$) and VRAM memory footprint via `rocprofv3` and native C++ timers.
6. **Judges & Gates** regressions using Regression Judge policies ($CV \le 5.0\%$, peak VRAM increase $\le 10.0\%$).
7. **Exports** reproducible PR bundles containing `cuda-to-rocm.patch`, `MIGRATION.md`, `replay.sh`, and `environment-manifest.json`.

---

## 🧪 Verification & Demonstration Evidence

- [x] **Live AMD Execution:** Tested and verified on live AMD Radeon Cloud instances.
- [x] **5 Sample Repositories Included:**
  1. `project1_vector_add` (Vector Addition Baseline)
  2. `project2_reduction` (Parallel Reduction with Warp Shuffles)
  3. `project3_matrix_mul` (Tiled Matrix Multiplication)
  4. `project4_convolution` (2D Image Convolution with Constant Memory Halos)
  5. `project5_multifile_cmake` (Multi-File CMake System)
- [x] **100% Clean Replay Verification:** All sample projects pass clean replay assertions:
  ```bash
  git clone https://github.com/maheshgunji09/FIFA-2026-GenAI-Stadium-Operations.git
  cd FIFA-2026-GenAI-Stadium-Operations
  bash replay.sh
  ```

---

## 📄 Submission Documents Attached
- [x] `README.md` (System Architecture & Setup Instructions)
- [x] `MIGRATION.md` (Project Profile Document & Evidence Metrics)
- [x] `replay.sh` (Automated Clean Replay Script)
- [x] `data/exports/` (PR Package ZIPs & Checksum Manifests)
