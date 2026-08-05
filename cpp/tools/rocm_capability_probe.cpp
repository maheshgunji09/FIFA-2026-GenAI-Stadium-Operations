// ============================================================
// Language 1: C++17 — Native Hardware Capability Probe
// File: cpp/tools/rocm_capability_probe.cpp
// Purpose: Detects HIP/ROCm device info and prints JSON telemetry
// Compiles without ROCm (CPU mode) or with ROCm (-D__HIP_PLATFORM_AMD__)
// ============================================================
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <sstream>
#include <chrono>
#include "rocm_devagent/json_output.hpp"

// ---- HIP runtime (only when ROCm is available) ---------------
#ifdef __HIP_PLATFORM_AMD__
#include <hip/hip_runtime.h>
#define HAVE_HIP 1
#else
#define HAVE_HIP 0
#endif

// Lightweight CPU stream benchmark: measures effective memory bandwidth
static double measure_cpu_bandwidth_gb_s() {
    const size_t N = 1u << 25;  // 32M floats = 128 MB
    float* a = new float[N];
    float* b = new float[N];
    for (size_t i = 0; i < N; i++) a[i] = static_cast<float>(i) * 0.001f;

    auto t0 = std::chrono::high_resolution_clock::now();
    for (size_t i = 0; i < N; i++) b[i] = a[i] * 2.0f + 1.0f;
    auto t1 = std::chrono::high_resolution_clock::now();

    double elapsed = std::chrono::duration<double>(t1 - t0).count();
    double bytes   = static_cast<double>(N) * sizeof(float) * 2.0;
    delete[] a;
    delete[] b;
    return (bytes / 1e9) / elapsed;
}

// Minimal JSON output helpers
static void kv_str(std::ostringstream& o, const char* k, const std::string& v, bool comma = true) {
    o << "\"" << k << "\": \"" << rocm_devagent::escape_json(v) << "\"";
    if (comma) o << ",\n  ";
}
static void kv_int(std::ostringstream& o, const char* k, int v, bool comma = true) {
    o << "\"" << k << "\": " << v;
    if (comma) o << ",\n  ";
}

int main() {
    std::ostringstream json;
    json << "{\n  ";

    kv_str(json, "probe_tool", "rocm_capability_probe");
    kv_str(json, "language",   "C++17");

#if HAVE_HIP
    int device_count = 0;
    hipGetDeviceCount(&device_count);
    kv_int(json, "hip_device_count", device_count);

    if (device_count > 0) {
        hipDeviceProp_t prop;
        hipGetDeviceProperties(&prop, 0);
        kv_str(json, "device_name",            std::string(prop.name));
        kv_int(json, "compute_units",           prop.multiProcessorCount);
        kv_int(json, "vram_mb",                 (int)(prop.totalGlobalMem / (1024 * 1024)));
        kv_int(json, "max_threads_per_block",   prop.maxThreadsPerBlock);
        kv_int(json, "warp_size",               prop.warpSize);
        kv_str(json, "gcn_arch",                std::to_string(prop.gcnArch));
    }
    kv_str(json, "hip_status", device_count > 0 ? "LIVE" : "NO_DEVICE");
#else
    kv_str(json, "hip_status",       "CPU_ONLY");
    kv_int(json, "hip_device_count", 0);
#endif

    // CPU bandwidth measurement
    double bw = measure_cpu_bandwidth_gb_s();
    char bw_str[32];
    snprintf(bw_str, sizeof(bw_str), "%.2f GB/s", bw);
    kv_str(json, "cpu_memory_bandwidth", std::string(bw_str), /*comma=*/false);

    json << "\n}";
    printf("%s\n", json.str().c_str());
    return 0;
}
