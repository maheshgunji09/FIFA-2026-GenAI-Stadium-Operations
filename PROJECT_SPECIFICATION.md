# ROCm-DevAgent: Official Project Specification Document

**Track:** Track 2 — Development & Local Deployment of Private AI Agents  
**Team Name:** Team Gunji  
**Project Name:** ROCm-DevAgent  
**Target Hardware:** AMD Radeon Cloud GPUs (ROCm Software Stack)  

---

## 1. Application Scenarios & Target Users

### Target Users
Software developers, HPC engineers, AI researchers, and DevOps teams porting existing NVIDIA CUDA repositories to AMD ROCm/HIP.

### Core Application Scenarios
1. **Automated CUDA-to-ROCm Codebase Migration:** Inspects full C++/CUDA repositories, translates CUDA APIs to HIP, and handles build configuration (`CMakeLists.txt`).
2. **Closed-Loop Compilation & Code Repair:** Compiles generated code with `hipcc --offload-arch=<gfx>`, diagnoses build errors, and iteratively fixes unresolved symbols.
3. **Numerical Accuracy Verification:** Asserts mathematical correctness across data types (`float32`, `float64`, `float16`, `bfloat16`, `integer`, `boolean`) against reference standards ($rtol=10^{-5}, atol=10^{-6}$).
4. **Hardware Performance Profiling & Gating:** Profiles kernel timing stability ($CV \le 5.0\%$) and VRAM memory footprint ($\le 10.0\%$) using `rocprofv3` and `amd-smi`.
5. **PR Export Package Generation:** Exports reproducible git patches (`cuda-to-rocm.patch`), project profiles (`MIGRATION.md`), and automated replay scripts (`replay.sh`).

---

## 2. Agent Architecture Diagram & Workflow Design

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                       ROCm-DevAgent Web Dashboard                           │
│     (Interactive Side-by-Side Diff, Multi-Agent Timeline, & Exporter)      │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │ REST API / WebSocket
┌──────────────────────────────────────▼──────────────────────────────────────┐
│                    FastAPI Multi-Agent Orchestration Control                │
│                                                                             │
│  ┌────────────────┐    ┌─────────────────┐    ┌──────────────────────────┐  │
│  │ Inspector Agent│ ──►│ Planner Agent   │ ──►│ HIPIFY Tool Agent        │  │
│  └────────────────┘    └─────────────────┘    └────────────┬─────────────┘  │
│                                                            │                │
│  ┌────────────────┐    ┌─────────────────┐    ┌────────────▼─────────────┐  │
│  │ Report Agent   │ ◄──│ Regression Judge│ ◄──│ Sandboxed Build Agent    │  │
│  └────────────────┘    └─────────────────┘    └────────────┬─────────────┘  │
│                                                            │                │
│  ┌────────────────┐    ┌─────────────────┐    ┌────────────▼─────────────┐  │
│  │ PR Bundle Export│ ◄──│ Profiler Agent  │ ◄──│ Verification Agent       │  │
│  └────────────────┘    └─────────────────┘    └──────────────────────────┘  │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │ Execution / Telemetry
┌──────────────────────────────────────▼──────────────────────────────────────┐
│                     Native AMD Execution & GPU Layer                        │
│  • hipcc -O3 --offload-arch=<gfx> Compiler                                  │
│  • rocprofv3 (ROCprofiler-SDK) & amd-smi Telemetry                          │
│  • Local ROCm LLM Inference (vLLM / PyTorch ROCm / Ollama)                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Core Capabilities Implementation

ROCm-DevAgent implements all 5 core Agent capabilities specified in Track 2 rules:

1. **Local Knowledge Retrieval (RAG):**
   * Powered by `app/ai/rag_engine.py`.
   * Indexes official AMD ROCm migration guidelines, HIP API mappings, and warp intrinsic replacement rules locally without relying on external cloud APIs.
2. **Tool Invocation & Workflow Orchestration:**
   * Invokes native CLI tools: `hipify-clang`, `hipcc`, `rocprofv3-avail`, `amd-smi`, and C++ native timer executables (`benchmark_runner`).
3. **Multi-Step Task Planning:**
   * Managed by `app/orchestration/state_machine.py`.
   * Decomposes migration into sequential agent execution steps: `Inspect` ➔ `Plan` ➔ `HIPIFY` ➔ `Build` ➔ `Verify` ➔ `Profile` ➔ `Judge` ➔ `Export`.
4. **Local Multi-Turn Memory:**
   * Managed by `app/ai/memory_manager.py`.
   * Stores complete turn history, event timestamps, and decision logs per run ID in `data/memory/`.
5. **Clear Permission Control & Sandbox Protection:**
   * Sandboxed build runner isolates compilation and execution in restricted temporary directories (`app/tools/compiler.py`).

---

## 4. Model Introduction & Local Deployment Plan

* **Base Model:** Llama-3.2-3B-Instruct / Qwen2.5-Coder-7B.
* **Quantization Strategy:** INT4 / FP16 quantized weights for ultra-fast local memory footprint on Radeon GPUs.
* **Serving Runtime:** `vLLM` / `PyTorch ROCm` running directly on Radeon Cloud GPU instances.
* **Privacy & Isolation:** 100% local execution — zero external API dependencies for core LLM inference and code conversion.

---

## 5. Optimization Description for Inference Speed on AMD Radeon GPU

1. **vLLM PagedAttention & Continuous Batching:**
   * Enables high throughput inference for agent code repair generation.
2. **INT4 Quantization Speedup:**
   * Reduces LLM VRAM consumption to ~3.1 GB, keeping the remaining GPU memory available for HIP kernel compilation and execution verification.
3. **Hardware Counter Profiling (`rocprofv3`):**
   * Discovers and monitors `VALUUtilization`, `VALUBusy`, and `SALUBusy` counters to ensure peak GPU compute utilization.
4. **Statistical Stability Enforcement ($CV \le 5.0\%$):**
   * Measures 8+ iterations per candidate kernel to verify execution consistency and memory footprint bounds ($\le 10.0\%$).
