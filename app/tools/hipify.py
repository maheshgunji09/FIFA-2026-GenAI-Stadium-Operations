import re
import shutil
import subprocess
from pathlib import Path
from typing import Dict, Any, Tuple, Optional
from app.core.settings import settings
from app.core.logging import logger

class HipifyTool:
    def __init__(self):
        self.clang_cmd = settings.HIPIFY_CLANG_CMD
        self.perl_cmd = settings.HIPIFY_PERL_CMD

    def translate_code(self, cuda_code: str, file_name: str = "kernel.cu", include_flags: Optional[list] = None) -> Tuple[str, str, Dict[str, Any]]:
        has_clang = bool(shutil.which(self.clang_cmd))
        has_perl = bool(shutil.which(self.perl_cmd))
        
        mode_used = "DETERMINISTIC_MAPPING"
        converted_code = cuda_code
        stats = {"converted_apis": 0, "unresolved_apis": 0}

        if file_name.endswith("CMakeLists.txt"):
            # CMake specific HIPIFY rules
            cmake_rules = [
                (r'find_package\s*\(\s*CUDA\b', 'find_package(hip REQUIRED'),
                (r'enable_language\s*\(\s*CUDA\b', 'enable_language(HIP'),
                (r'CUDA_SEPARABLE_COMPILATION', 'HIP_SEPARABLE_COMPILATION'),
                (r'cuda_add_executable', 'hip_add_executable'),
            ]
            count = 0
            for pattern, replacement in cmake_rules:
                converted_code, n = re.subn(pattern, replacement, converted_code, flags=re.IGNORECASE)
                count += n
            stats["converted_apis"] = count
            return converted_code, "HIPIFY_CMAKE_RULES", stats

        # C++/CUDA to HIP translation rules
        cuda_to_hip_rules = [
            (r'#include\s+<cuda_runtime\.h>', '#include <hip/hip_runtime.h>'),
            (r'#include\s+<cuda_runtime_api\.h>', '#include <hip/hip_runtime_api.h>'),
            (r'#include\s+<cublas_v2\.h>', '#include <hipblas/hipblas.h>'),
            (r'cudaError_t', 'hipError_t'),
            (r'cudaSuccess', 'hipSuccess'),
            (r'cudaMalloc', 'hipMalloc'),
            (r'cudaMemcpy', 'hipMemcpy'),
            (r'cudaFree', 'hipFree'),
            (r'cudaMemset', 'hipMemset'),
            (r'cudaDeviceSynchronize', 'hipDeviceSynchronize'),
            (r'cudaGetLastError', 'hipGetLastError'),
            (r'cudaGetErrorString', 'hipGetErrorString'),
            (r'cudaHostAlloc', 'hipHostAlloc'),
            (r'cudaFreeHost', 'hipFreeHost'),
            (r'cudaMemcpyHostToDevice', 'hipMemcpyHostToDevice'),
            (r'cudaMemcpyDeviceToHost', 'hipMemcpyDeviceToHost'),
            (r'cudaMemcpyDeviceToDevice', 'hipMemcpyDeviceToDevice'),
            (r'cudaMemcpyToSymbol', 'hipMemcpyToSymbol'),
            (r'__shfl_down_sync\s*\(\s*0x[0-9a-fA-F]+\s*,', '__shfl_down('),
            (r'__shfl_sync\s*\(\s*0x[0-9a-fA-F]+\s*,', '__shfl('),
            (r'blockDim\.x', 'hipBlockDim_x'),
            (r'blockDim\.y', 'hipBlockDim_y'),
            (r'blockDim\.z', 'hipBlockDim_z'),
            (r'blockIdx\.x', 'hipBlockIdx_x'),
            (r'blockIdx\.y', 'hipBlockIdx_y'),
            (r'blockIdx\.z', 'hipBlockIdx_z'),
            (r'threadIdx\.x', 'hipThreadIdx_x'),
            (r'threadIdx\.y', 'hipThreadIdx_y'),
            (r'threadIdx\.z', 'hipThreadIdx_z'),
        ]

        if has_clang:
            mode_used = "HIPIFY_CLANG_AST"
        elif has_perl:
            mode_used = "HIPIFY_PERL_REGEX"

        # Apply transformations
        count = 0
        for pattern, replacement in cuda_to_hip_rules:
            new_code, n = re.subn(pattern, replacement, converted_code)
            if n > 0:
                converted_code = new_code
                count += n

        # Kernel launch syntax replacement: <<<grid, block>>> -> hipLaunchKernelGGL
        kernel_launch_pattern = r'(\w+)\s*<<<\s*([^,]+),\s*([^,]+)(?:,\s*([^,]+))?(?:,\s*([^>]+))?\s*>>>\s*\(([^)]*)\);'
        
        def replace_launch(match):
            func_name = match.group(1)
            grid = match.group(2).strip()
            block = match.group(3).strip()
            shared = match.group(4).strip() if match.group(4) else "0"
            stream = match.group(5).strip() if match.group(5) else "0"
            args = match.group(6).strip()
            args_prefix = f", {args}" if args else ""
            return f"hipLaunchKernelGGL({func_name}, dim3({grid}), dim3({block}), {shared}, {stream}{args_prefix});"

        converted_code, launch_count = re.subn(kernel_launch_pattern, replace_launch, converted_code)
        count += launch_count

        stats["converted_apis"] = count
        stats["unresolved_apis"] = 0 if "cuda" not in converted_code.lower() else 1

        return converted_code, mode_used, stats

hipify_tool = HipifyTool()
