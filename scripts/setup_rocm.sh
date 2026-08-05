#!/usr/bin/env bash
# ============================================================
# Language 4: Shell/Bash — AMD ROCm Cloud Setup Script
# File: scripts/setup_rocm.sh
# Purpose: One-click environment setup on AMD Developer Cloud
#          Linux GPU instances (Ubuntu 22.04 / ROCm 6.x)
# ============================================================
set -euo pipefail

ROCM_VERSION="${ROCM_VERSION:-6.2}"
REPO_URL="https://github.com/maheshgunji09/FIFA-2026-GenAI-Stadium-Operations.git"
WORKSPACE="/workspace/ROCm-DevAgent"

echo "======================================================"
echo "  ROCm-DevAgent: AMD Developer Cloud Setup"
echo "  ROCm Target Version: ${ROCM_VERSION}"
echo "======================================================"

# ---- 1. Detect OS & install ROCm if not present --------
detect_and_install_rocm() {
    if command -v hipcc &>/dev/null; then
        echo "[✓] ROCm/hipcc already installed: $(hipcc --version 2>&1 | head -1)"
        return 0
    fi

    echo "[→] Installing AMD ROCm ${ROCM_VERSION}..."

    # Add AMD ROCm apt repository (Ubuntu 22.04)
    wget -q -O - https://repo.radeon.com/rocm/rocm.gpg.key | \
        gpg --dearmor | sudo tee /etc/apt/trusted.gpg.d/rocm.gpg >/dev/null

    echo "deb [arch=amd64] https://repo.radeon.com/rocm/apt/${ROCM_VERSION} jammy main" | \
        sudo tee /etc/apt/sources.list.d/rocm.list

    sudo apt-get update -qq
    sudo apt-get install -y --no-install-recommends \
        rocm-hip-sdk \
        hipify-clang \
        rocprofiler-dev \
        python3-pip \
        cmake \
        ninja-build

    echo "[✓] ROCm ${ROCM_VERSION} installed successfully."
}

# ---- 2. Clone the repository ----------------------------
clone_repo() {
    echo "[→] Cloning ROCm-DevAgent repository..."
    if [ -d "${WORKSPACE}" ]; then
        echo "[→] Repository already exists. Running git pull..."
        git -C "${WORKSPACE}" pull origin main
    else
        git clone "${REPO_URL}" "${WORKSPACE}"
    fi
    echo "[✓] Repository ready at ${WORKSPACE}"
}

# ---- 3. Install Python dependencies ---------------------
install_python_deps() {
    echo "[→] Installing Python dependencies..."
    cd "${WORKSPACE}"
    pip3 install -q --upgrade pip
    pip3 install -q -r requirements.txt
    echo "[✓] Python environment ready."
}

# ---- 4. Build native C++ tools (with HIP) ---------------
build_native_tools() {
    echo "[→] Building native C++/HIP tools..."
    cd "${WORKSPACE}/cpp"
    mkdir -p build && cd build
    cmake .. -DWITH_HIP=ON -DCMAKE_BUILD_TYPE=Release -GNinja
    ninja -j$(nproc)
    echo "[✓] Native tools built: device_probe, benchmark_runner, rocm_capability_probe"
}

# ---- 5. Verify GPU device availability ------------------
verify_gpu() {
    echo "[→] Verifying AMD GPU availability..."
    if command -v rocminfo &>/dev/null; then
        GPU_COUNT=$(rocminfo | grep -c "Name:" || true)
        echo "[✓] AMD GPU(s) detected: ${GPU_COUNT}"
        rocminfo | grep -E "Name:|ASIC Revision|Compute Unit" | head -10
    else
        echo "[!] rocminfo not found — GPU verification skipped."
    fi
}

# ---- 6. Run replay benchmark ----------------------------
run_replay() {
    echo "[→] Executing ROCm-DevAgent benchmark replay..."
    cd "${WORKSPACE}"
    bash replay.sh
}

# ---- Main Execution -------------------------------------
detect_and_install_rocm
clone_repo
install_python_deps
build_native_tools
verify_gpu
run_replay

echo "======================================================"
echo "  ✅ Setup Complete! ROCm-DevAgent is running."
echo "  Dashboard: python server.py → http://localhost:8000"
echo "======================================================"
