from typing import Dict, Any, Tuple
from app.core.logging import logger

class RegressionJudgeAgent:
    def evaluate_candidate_optimization(
        self,
        baseline_metrics: Dict[str, Any],
        candidate_metrics: Dict[str, Any],
        correctness_report: Dict[str, Any]
    ) -> Tuple[bool, str, Dict[str, Any]]:

        # 1. Mandatory Correctness Check
        if not correctness_report.get("correctness_passed", False):
            return False, "REJECTED: Numerical correctness tests failed.", {
                "decision": "REJECTED",
                "reason": "Numerical correctness tests failed",
                "rollback_required": True
            }

        # 2. Benchmark Stability Check (CV <= 5%)
        cand_cv = candidate_metrics.get("coefficient_of_variation_percent", 0.0)
        if cand_cv > 5.0:
            return False, f"REJECTED: Benchmark runtime variance (CV: {cand_cv}%) exceeded maximum allowed limit of 5.0%.", {
                "decision": "REJECTED",
                "reason": f"Runtime variance CV {cand_cv}% > 5.0%",
                "rollback_required": True
            }

        # 3. Peak Device Memory Regression Check (Memory increase <= 10%)
        base_mem = baseline_metrics.get("peak_device_memory_bytes", 1)
        cand_mem = candidate_metrics.get("peak_device_memory_bytes", 1)
        mem_increase_pct = ((cand_mem - base_mem) / base_mem) * 100.0

        if mem_increase_pct > 10.0:
            return False, f"REJECTED: Measured peak device memory increase ({mem_increase_pct:.2f}%) exceeded maximum limit of 10.0%.", {
                "decision": "REJECTED",
                "reason": f"Peak memory increase {mem_increase_pct:.2f}% > 10.0%",
                "rollback_required": True
            }

        # 4. Performance Speedup Evaluation
        base_time = baseline_metrics.get("median_ms", 1.0)
        cand_time = candidate_metrics.get("median_ms", 1.0)
        speedup_pct = ((base_time - cand_time) / base_time) * 100.0

        if speedup_pct < 5.0:
            return False, f"REJECTED: Measured performance speedup ({speedup_pct:.2f}%) did not meet minimum 5.0% speedup threshold.", {
                "decision": "REJECTED",
                "reason": f"Speedup {speedup_pct:.2f}% < 5.0%",
                "rollback_required": True
            }

        # ACCEPTED!
        decision_details = {
            "decision": "ACCEPTED",
            "baseline_median_ms": base_time,
            "candidate_median_ms": cand_time,
            "speedup_percent": round(speedup_pct, 2),
            "memory_increase_percent": round(mem_increase_pct, 2),
            "coefficient_of_variation_percent": cand_cv,
            "rollback_required": False
        }

        return True, f"ACCEPTED: Optimization verified! {speedup_pct:.2f}% speedup achieved with 0 correctness errors.", decision_details

judge_agent = RegressionJudgeAgent()
