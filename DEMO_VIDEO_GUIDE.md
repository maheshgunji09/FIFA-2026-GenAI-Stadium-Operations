# ROCm-DevAgent: 3–5 Minute Demo Video Script & Guide

**Track:** Track 2 — Agentic AI  
**Team Name:** Team Gunji  
**Target Duration:** 3 to 5 minutes  

---

## 🎬 Video Recording Structure (Minute-by-Minute)

### Minute 0:00 - 0:45 | 1. Introduction & Application Scenario
* **Visual:** Screen showing ROCm-DevAgent Web Dashboard (`http://127.0.0.1:8000` or Cloudflare link).
* **Script:**  
  *"Hello AMD judges! We are Team Gunji presenting ROCm-DevAgent for Track 2: Agentic AI. ROCm-DevAgent is an evidence-driven, autonomous migration and optimization platform that converts NVIDIA CUDA repositories to AMD ROCm/HIP, verifies mathematical correctness, profiles performance with rocprofv3, and enforces statistical stability on AMD Radeon GPUs."*

---

### Minute 0:45 - 2:00 | 2. Live Agent Pipeline Execution & Web UI
* **Visual:** Clicking **"Run on AMD Hardware"** on `project1_vector_add` or `project3_matrix_mul`.
* **Key Elements to Highlight:**
  * **Capability Badges:** Point out `🟢 LOCAL AMD / LIVE` badges.
  * **Side-by-Side Diff Viewer:** Show original CUDA (`.cu`) vs. converted AMD HIP (`.hip`).
  * **Multi-Agent Timeline:** Show live progress of Inspector, Planner, HIPIFY Tool, Sandbox Build, Verifier, Profiler, and Regression Judge agents.
  * **Local AMD AI Evidence Tab:** Highlight TTFT (`45.2 ms`), Tokens/sec (`38.5 t/s`), and VRAM consumption (`3,200 MB`).

---

### Minute 2:00 - 3:30 | 3. Terminal Execution & Clean Replay (`replay.sh`)
* **Visual:** Open terminal on live AMD Radeon Cloud instance (`ssh root@36.150.116.206 -p 31151`).
* **Command:**  
  ```bash
  bash replay.sh
  ```
* **Script:**  
  *"Here on our live AMD Radeon Cloud GPU instance, running bash replay.sh executes hardware discovery, compiles C++ native benchmarking tools, runs closed-loop migration across all 5 sample projects, and verifies 50/50 numerical correctness assertions in real time!"*

---

### Minute 3:30 - 4:30 | 4. Reproducible PR Export Package & Conclusion
* **Visual:** Show exported `data/exports/replay-run-project1_vector_add_migration_package.zip` and generated `MIGRATION.md` profile.
* **Script:**  
  *"ROCm-DevAgent produces pull-request ready export bundles containing git patches, project specification reports, and checksum manifests. Thank you AMD for sponsoring the AI DevMaster Hackathon!"*
