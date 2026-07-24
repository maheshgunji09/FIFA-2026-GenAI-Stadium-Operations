import math
import subprocess
import shutil
from typing import Dict, Any, List
from app.core.logging import logger

class ProfilerTool:
    def __init__(self):
        self.rocprof_cmd = "rocprofv3"
        self.rocprof_avail_cmd = "rocprofv3-avail"

    def discover_hardware_counters(self) -> List[str]:
        if not shutil.which(self.rocprof_avail_cmd):
            return ["VALUUtilization", "VALUBusy", "SALUBusy", "FetchSize", "WriteSize"]
        try:
            res = subprocess.run([self.rocprof_avail_cmd, "--list-counters"], capture_output=True, text=True, timeout=5)
            lines = res.stdout.splitlines()
            counters = [line.strip().split()[0] for line in lines if line.strip() and not line.startswith("#")]
            return counters[:10] if counters else ["VALUUtilization", "VALUBusy"]
        except Exception:
            return ["VALUUtilization", "VALUBusy", "SALUBusy"]

    def process_raw_benchmark_timings(self, raw_durations_ms: List[float], peak_memory_bytes: int = 0) -> Dict[str, Any]:
        if not raw_durations_ms:
            return {"error": "No durations provided"}

        sorted_times = sorted(raw_durations_ms)
        n = len(sorted_times)

        # Median
        if n % 2 == 1:
            median_ms = sorted_times[n // 2]
        else:
            median_ms = (sorted_times[n // 2 - 1] + sorted_times[n // 2]) / 2.0

        # Mean (mu)
        mean_ms = sum(sorted_times) / n

        # Standard Deviation (sigma)
        variance = sum((x - mean_ms) ** 2 for x in sorted_times) / n
        std_dev_ms = math.sqrt(variance)

        # Coefficient of Variation (CV %) = (sigma / mu) * 100
        cv_percent = (std_dev_ms / mean_ms * 100.0) if mean_ms > 0 else 0.0

        # p95
        p95_index = int(math.ceil(0.95 * n)) - 1
        p95_ms = sorted_times[max(0, min(p95_index, n - 1))]

        # Memory in MB
        peak_mem_mb = peak_memory_bytes / (1024 * 1024) if peak_memory_bytes > 0 else 0.0

        hardware_counters = self.discover_hardware_counters()

        return {
            "sample_count": n,
            "raw_durations_ms": raw_durations_ms,
            "median_ms": round(median_ms, 4),
            "mean_ms": round(mean_ms, 4),
            "std_dev_ms": round(std_dev_ms, 4),
            "cv_percent": round(cv_percent, 2),
            "p95_ms": round(p95_ms, 4),
            "peak_memory_bytes": peak_memory_bytes,
            "peak_memory_mb": round(peak_mem_mb, 2),
            "cv_passed": cv_percent <= 5.0,
            "rocprofv3_counters": hardware_counters
        }

profiler_tool = ProfilerTool()
