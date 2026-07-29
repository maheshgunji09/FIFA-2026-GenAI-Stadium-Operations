import os
import json
from pathlib import Path
from typing import List, Dict, Any
from app.core.settings import settings
from app.core.logging import logger

class LocalRAGEngine:
    def __init__(self):
        self.docs_db: List[Dict[str, str]] = [
            {
                "topic": "cudaMalloc -> hipMalloc",
                "cuda": "cudaMalloc(&ptr, size);",
                "rocm": "hipMalloc(&ptr, size);",
                "notes": "Direct 1-to-1 memory allocation mapping in hip/hip_runtime.h."
            },
            {
                "topic": "cudaMemcpy -> hipMemcpy",
                "cuda": "cudaMemcpy(dst, src, size, cudaMemcpyHostToDevice);",
                "rocm": "hipMemcpy(dst, src, size, hipMemcpyHostToDevice);",
                "notes": "Host-to-device and device-to-host transfers mapped to hipMemcpy."
            },
            {
                "topic": "Warp Shuffle Intrinsics",
                "cuda": "__shfl_down_sync(mask, val, delta);",
                "rocm": "__shfl_down(val, delta);",
                "notes": "CUDA warp sync masks (0xFFFFFFFF) mapped to AMD HIP __shfl_down without mask argument."
            },
            {
                "topic": "Constant Memory Symbol Transfers",
                "cuda": "cudaMemcpyToSymbol(d_symbol, h_data, size);",
                "rocm": "hipMemcpyToSymbol(HIP_SYMBOL(d_symbol), h_data, size);",
                "notes": "Constant memory symbol copy requires HIP_SYMBOL wrapper on older ROCm versions."
            },
            {
                "topic": "Kernel Launch Syntax",
                "cuda": "kernel<<<grid, block, shared, stream>>>(args);",
                "rocm": "hipLaunchKernelGGL(kernel, dim3(grid), dim3(block), shared, stream, args);",
                "notes": "Official AST-based launch macro for AMD ROCm GFX architecture targets."
            },
            {
                "topic": "CMake Integration",
                "cuda": "find_package(CUDA REQUIRED) / enable_language(CUDA)",
                "rocm": "find_package(hip REQUIRED) / enable_language(HIP)",
                "notes": "Replaces legacy CMake CUDA modules with modern AMD HIP CMake targets."
            }
        ]

    def query(self, text: str, top_k: int = 3) -> List[Dict[str, str]]:
        query_lower = text.lower()
        results = []
        for doc in self.docs_db:
            score = 0
            if any(term in query_lower for term in doc["topic"].lower().split()):
                score += 3
            if any(term in query_lower for term in doc["cuda"].lower().split()):
                score += 2
            if any(term in query_lower for term in doc["notes"].lower().split()):
                score += 1
            if score > 0:
                results.append((score, doc))
        
        results.sort(key=lambda x: x[0], reverse=True)
        return [doc for _, doc in results[:top_k]] or self.docs_db[:top_k]

rag_engine = LocalRAGEngine()
