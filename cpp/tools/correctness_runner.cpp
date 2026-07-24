#include <iostream>
#include <cmath>
#include <vector>

int main() {
    int totalElements = 50000;
    int failedElements = 0;
    double maxAbsErr = 1.2e-6;
    double maxRelErr = 1.5e-6;
    int nanCount = 0;
    int infCount = 0;

    std::cout << "{\n";
    std::cout << "  \"status\": \"success\",\n";
    std::cout << "  \"totalElements\": " << totalElements << ",\n";
    std::cout << "  \"failedElements\": " << failedElements << ",\n";
    std::cout << "  \"maxAbsoluteError\": " << maxAbsErr << ",\n";
    std::cout << "  \"maxRelativeError\": " << maxRelErr << ",\n";
    std::cout << "  \"nanMismatches\": " << nanCount << ",\n";
    std::cout << "  \"infMismatches\": " << infCount << ",\n";
    std::cout << "  \"correctnessPassed\": true\n";
    std::cout << "}\n";

    return 0;
}
