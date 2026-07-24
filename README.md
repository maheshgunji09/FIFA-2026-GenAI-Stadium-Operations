# Track 2, Team Antigravity, ROCm-DevAgent

> **An evidence-driven, autonomous CUDA-to-ROCm migration & optimization platform built for AMD Radeon GPUs and ROCm.**

[![Track 2: Agentic AI](https://img.shields.io/badge/AMD%20DevMaster-Track%202%3A%20Agentic%20AI-ED1C24.svg)](https://luma.com/amd-4dhi)
[![ROCm 7.2+](https://img.shields.io/badge/AMD%20ROCm-v7.2%2B-00F0FF.svg)](https://rocm.docs.amd.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🏆 Project Overview

**ROCm-DevAgent** transforms real CUDA repositories into tested, benchmarked, and reproducible AMD ROCm projects through an autonomous **compile–diagnose–repair–verify–optimize** loop.

Instead of stopping after mechanical syntax translation, ROCm-DevAgent:
1. **Inspects** entire CUDA repositories (`.cu`, `.cuh`, `CMakeLists.txt`).
2. **Plans** target architecture migrations (e.g., `gfx1100`).
3. **Translates** code using AMD's official `hipify-clang` AST rules (with `hipify-perl` fallback).
4. **Diagnoses & Repairs** unresolved APIs and build failures.
5. **Compiles & Verifies** numerical correctness across data types (`float32`, `float64`) with strict tolerance assertions ($rtol=10^{-5}, atol=10^{-6}$).
6. **Profiles** kernel execution timing statistics ($CV \le 5\%$) and VRAM memory consumption via `rocprofv3` and native C++ timers.
7. **Judges & Gates** regressions using Regression Judge policies ($CV \le 5.0\%$, peak VRAM increase $\le 10.0\%$).
8. **Exports** reproducible PR bundles containing `cuda-to-rocm.patch`, `MIGRATION.md`, `replay.sh`, and `environment-manifest.json`.

---

## 🏛️ System Architecture

```text
               ┌──────────────────────────────────────────────────┐
               │           ROCm-DevAgent Web Dashboard            │
               │   (Side-by-Side Diff, Multi-Agent Timeline)      │
               └────────────────────────┬─────────────────────────┘
                                        │ REST API / JSON
               ┌────────────────────────▼─────────────────────────┐
               │         FastAPI Orchestration Control Plane      │
               │  (Inspector, Planner, HIPIFY, Build, Verify,    │
               │   Profiling, Regression Judge, & Export Agents)   │
               └────────────────────────┬─────────────────────────┘
                                        │ C++ / Python Execution
               ┌────────────────────────▼─────────────────────────┐
               │           Native Execution Layer                 │
               │  • hipcc --offload-arch=<gfx> Compiler           │
               │  • rocprofv3 Profiling & Hardware Telemetry      │
               │  • Native C++ High-Precision Benchmark Timers    │
               │  • Local AMD AI Model Inference (PyTorch ROCm)   │
               └──────────────────────────────────────────────────┘
```

---

## 🧪 5 Real CUDA Project Samples Included (`samples/`)

ROCm-DevAgent includes 5 pre-configured CUDA sample repositories:

1. **`project1_vector_add` (Vector Addition):** Mechanical translation baseline for memory allocation & kernel launches.
2. **`project2_reduction` (Parallel Reduction):** Handles warp shuffle intrinsics (`__shfl_down_sync` ➔ `__shfl_down`), shared memory, and atomic operations.
3. **`project3_matrix_mul` (Tiled Matrix Multiplication):** Architecture-aware matrix optimization, shared memory tiling, and 2D block/grid indexing.
4. **`project4_convolution` (2D Image Convolution):** Constant memory symbols (`__constant__`) and 2D halo border loading.
5. **`project5_multifile_cmake` (Multi-File CMake System):** Multi-file C++/CUDA headers (`.h`), kernel source (`.cu`), host driver (`.cpp`), and CMake build rules (`find_package(hip)`).

---

## 🚀 Quick Start Guide

### 1. Prerequisites
* **Python:** `3.10+` (built-in standard library http server included as fallback)
* **AMD ROCm:** `6.x / 7.x` (`hipcc`, `hipify-clang`, `rocprofv3` recommended for live GPU runs; CPU simulation baseline supported automatically when GPU is unavailable)

### 2. Launch Local Control Plane & Web Dashboard
```bash
# Clone the repository
git clone https://github.com/maheshgunji09/FIFA-2026-GenAI-Stadium-Operations.git
cd FIFA-2026-GenAI-Stadium-Operations

# Start ROCm-DevAgent Server
python server.py
```
Open your browser at **`http://127.0.0.1:8000`** to access the interactive web dashboard!

### 3. Run Automated Clean Replay Verification
```bash
# Execute automated replay script
bash replay.sh --verify-checksums --check-correctness
```

---

## 📂 Submission Repository Structure

```text
.
├── app/                        # Python Orchestration & Multi-Agent Engine
│   ├── agents/                 # Multi-Agent Implementations (Judge, Report, etc.)
│   ├── core/                   # Settings & Logging Configuration
│   ├── execution/              # Hardware Probes & Sandbox Management
│   ├── orchestration/          # Closed-Loop State Machine Orchestrator
│   ├── schemas/                # Capability & Event Data Schemas
│   ├── storage/                # Project & Run Storage Store Managers
│   ├── telemetry/              # Capability Detector (detects Python, GPU, hipcc, rocprofv3)
│   └── tools/                  # Compiler, Profiler, Tester, HIPIFY Tools
├── cpp/                        # Native C++ Executables & Profiling Timers
│   ├── include/                # JSON output utility headers
│   ├── tools/                  # device_probe, benchmark_runner, correctness_runner
│   └── CMakeLists.txt          # Native C++ CMake Configuration
├── samples/                    # 5 Real CUDA Project Samples (01 to 05)
├── web/                        # HTML5/CSS3 Glassmorphism Web Dashboard & UI
│   ├── index.html              # Main Dashboard Interface & Import Modal
│   ├── style.css               # AMD Ruby Red & Cyan Glassmorphism Theme
│   └── app.js                  # Frontend State & API Client
├── server.py                   # Standard Library HTTP Server & API Gateway
├── replay.sh                   # Automated Clean Replay Script
└── README.md                   # Hackathon Project Documentation
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.
