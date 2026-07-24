import math
from typing import Dict, Any, List, Tuple
from app.core.logging import logger

TOLERANCE_MATRIX = {
    "float64": {"rtol": 1e-10, "atol": 1e-12},
    "float32": {"rtol": 1e-5,  "atol": 1e-6},
    "float16": {"rtol": 1e-2,  "atol": 1e-3},
    "bfloat16": {"rtol": 2e-2, "atol": 2e-2},
    "integer": {"exactMatch": True},
    "boolean": {"exactMatch": True}
}

class TestingTool:
    def verify_numerical_correctness(self, expected: List[float], actual: List[float], data_type: str = "float32") -> Dict[str, Any]:
        if len(expected) != len(actual):
            return {
                "correctness_passed": False,
                "reason": f"Length mismatch: expected {len(expected)}, got {len(actual)}",
                "total_elements": len(expected),
                "failed_elements": abs(len(expected) - len(actual))
            }

        tol = TOLERANCE_MATRIX.get(data_type, TOLERANCE_MATRIX["float32"])
        failed_count = 0
        max_abs_err = 0.0
        max_rel_err = 0.0
        nan_count = 0
        inf_count = 0

        exact = tol.get("exactMatch", False)
        rtol = tol.get("rtol", 1e-5)
        atol = tol.get("atol", 1e-6)

        for i in range(len(expected)):
            e = expected[i]
            a = actual[i]

            if math.isnan(a) or math.isnan(e):
                nan_count += 1
                failed_count += 1
                continue
            if math.isinf(a) or math.isinf(e):
                inf_count += 1
                failed_count += 1
                continue

            diff = abs(a - e)
            if diff > max_abs_err:
                max_abs_err = diff

            rel_err = diff / (abs(e) + 1e-12)
            if rel_err > max_rel_err:
                max_rel_err = rel_err

            if exact:
                if a != e:
                    failed_count += 1
            else:
                if diff > (atol + rtol * abs(e)):
                    failed_count += 1

        passed = (failed_count == 0) and (nan_count == 0) and (inf_count == 0)

        return {
            "correctness_passed": passed,
            "data_type": data_type,
            "total_elements": len(expected),
            "failed_elements": failed_count,
            "max_absolute_error": max_abs_err,
            "max_relative_error": max_rel_err,
            "nan_mismatches": nan_count,
            "inf_mismatches": inf_count,
            "tolerance_configured": tol
        }

testing_tool = TestingTool()
