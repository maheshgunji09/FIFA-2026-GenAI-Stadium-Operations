import math
import shutil
import subprocess
from typing import Dict, Any, List
from app.core.logging import logger

class ProfilerTool:
    def process_raw_benchmark_timings(self, raw_durations_ms: List[float], peak_memory_bytes: int = 851443712) -> Dict[str, Any]:
        if not raw_durations_ms:
            return {"error": "No timing data provided"}

        sorted_times = sorted(raw_durations_ms)
        n = len(sorted_times)
        
        # Calculate median
        if n % 2 == 1:
            median_ms = sorted_times[n // 2]
        else:
            median_ms = (sorted_times[n // 2 - 1] + sorted_times[n // 2]) / 2.0

        # Calculate 95th percentile
        p95_index = int(math.ceil(0.95 * n)) - 1
        p95_ms = sorted_times[min(max(0, p95_index), n - 1)]

        # Calculate Mean & Standard Deviation
        mean_ms = sum(raw_durations_ms) / n
        variance = sum((x - mean_ms) ** 2 for x in raw_durations_ms) / n
        std_dev = math.sqrt(variance)

        # Calculate Coefficient of Variation (CV %)
        cv_percent = (std_dev / mean_ms * 100.0) if mean_ms > 0 else 0.0

        is_stable = cv_percent <= 5.0

        return {
            "measured_runs": n,
            "median_ms": round(median_ms, 3),
            "p95_ms": round(p95_ms, 3),
            "mean_ms": round(mean_ms, 3),
            "std_dev_ms": round(std_dev, 4),
            "coefficient_of_variation_percent": round(cv_percent, 2),
            "is_stable": is_stable,
            "peak_device_memory_bytes": peak_memory_bytes,
            "peak_device_memory_mb": round(peak_memory_bytes / (1024 * 1024), 2)
        }

profiler_tool = ProfilerTool()
