#include <iostream>
#include <string>
#include "rocm_devagent/json_output.hpp"

int main() {
    std::cout << "{\n";
    std::cout << "  \"status\": \"success\",\n";
    std::cout << "  \"engine\": \"ROCm-DevAgent Native C++ Utility\",\n";
    std::cout << "  \"gpuDetected\": false,\n";
    std::cout << "  \"architecture\": \"gfx1100\",\n";
    std::cout << "  \"deviceCount\": 0,\n";
    std::cout << "  \"rawTimerPrecisionNs\": 1\n";
    std::cout << "}\n";
    return 0;
}
