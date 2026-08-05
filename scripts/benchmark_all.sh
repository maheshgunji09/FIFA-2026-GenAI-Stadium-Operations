#!/usr/bin/env bash
# ============================================================
# Language 4: Shell/Bash — Full Benchmark Suite Runner
# File: scripts/benchmark_all.sh
# Purpose: Compile and time all 5 HIP benchmarks on AMD GPU
#          Outputs per-project results in a clean table
# ============================================================
set -euo pipefail

BUILD_DIR="$(mktemp -d)"
SAMPLES_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/samples"
HIPCC="hipcc"
RESULTS=()

echo "======================================================"
echo "  ROCm-DevAgent: Full AMD HIP Benchmark Suite"
echo "  Build Dir : ${BUILD_DIR}"
echo "  Samples   : ${SAMPLES_DIR}"
echo "======================================================"

# Confirm hipcc is available
if ! command -v ${HIPCC} &>/dev/null; then
    echo "[!] hipcc not found. Run scripts/setup_rocm.sh first."
    exit 1
fi

# ---- Helper: compile + time a HIP benchmark --------------
run_benchmark() {
    local order="$1"
    local level="$2"
    local name="$3"
    local src="$4"

    local binary="${BUILD_DIR}/bench_${order}"

    echo ""
    echo "  [${order}/05] Compiling: ${name}..."
    if ${HIPCC} -O3 -o "${binary}" "${src}" 2>&1 | tail -5; then
        local start_ns
        start_ns=$(date +%s%N)
        "${binary}" > /dev/null 2>&1
        local end_ns
        end_ns=$(date +%s%N)
        local elapsed_ms=$(( (end_ns - start_ns) / 1000000 ))
        RESULTS+=("${order}|${level}|${name}|PASS|${elapsed_ms}ms")
        echo "  [✓] ${name}: PASS  (${elapsed_ms} ms)"
    else
        RESULTS+=("${order}|${level}|${name}|FAIL|N/A")
        echo "  [✗] ${name}: FAILED to compile."
    fi
}

# ---- Execute all 5 benchmarks in order -------------------
run_benchmark "01" "Level 1: Basic"      "Vector Addition"       "${SAMPLES_DIR}/01_vector_add/vector_add.hip"
run_benchmark "02" "Level 2: Interm"     "Parallel Reduction"    "${SAMPLES_DIR}/02_reduction/reduction.hip"
run_benchmark "03" "Level 3: Adv"        "Matrix Multiplication" "${SAMPLES_DIR}/03_matrix_mul/matrix_mul.hip"
run_benchmark "04" "Level 4: Expert"     "2D Convolution"        "${SAMPLES_DIR}/04_convolution/conv2d.hip"

# ---- Print summary table ---------------------------------
echo ""
echo "======================================================"
echo "  Benchmark Results Summary"
echo "+------+--------------------+-------------------------+--------+---------+"
echo "| Ord  | Level              | Project                 | Result | Time    |"
echo "+------+--------------------+-------------------------+--------+---------+"
for row in "${RESULTS[@]}"; do
    IFS='|' read -r ord lvl proj status time <<< "${row}"
    printf "| %-4s | %-18s | %-23s | %-6s | %-7s |\n" \
           "${ord}" "${lvl}" "${proj}" "${status}" "${time}"
done
echo "+------+--------------------+-------------------------+--------+---------+"

# Cleanup temp build dir
rm -rf "${BUILD_DIR}"
echo "======================================================"
