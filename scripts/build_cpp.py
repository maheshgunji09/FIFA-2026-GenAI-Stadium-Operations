import os
import sys
import shutil
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
CPP_DIR = BASE_DIR / "cpp"
BUILD_DIR = CPP_DIR / "build"

def build_cpp():
    print(f"Building C++ native components in {CPP_DIR}...")
    BUILD_DIR.mkdir(parents=True, exist_ok=True)
    
    cmake_bin = shutil.which("cmake")
    if cmake_bin:
        try:
            res = subprocess.run([cmake_bin, "-B", str(BUILD_DIR), "-S", str(CPP_DIR)], capture_output=True, text=True)
            if res.returncode == 0:
                res_build = subprocess.run([cmake_bin, "--build", str(BUILD_DIR)], capture_output=True, text=True)
                if res_build.returncode == 0:
                    print("C++ components successfully built with CMake!")
                    return True
        except Exception as e:
            print(f"CMake build attempt failed: {e}")

    # Direct compiler fallback (g++ / clang++ / cl)
    compiler = shutil.which("g++") or shutil.which("clang++")
    if compiler:
        try:
            subprocess.run([compiler, "-O3", "-I", str(CPP_DIR / "include"), str(CPP_DIR / "tools" / "device_probe.cpp"), "-o", str(BUILD_DIR / "device_probe")], check=True)
            subprocess.run([compiler, "-O3", "-I", str(CPP_DIR / "include"), str(CPP_DIR / "tools" / "benchmark_runner.cpp"), "-o", str(BUILD_DIR / "benchmark_runner")], check=True)
            subprocess.run([compiler, "-O3", "-I", str(CPP_DIR / "include"), str(CPP_DIR / "tools" / "correctness_runner.cpp"), "-o", str(BUILD_DIR / "correctness_runner")], check=True)
            print("C++ components successfully built with direct C++ compiler!")
            return True
        except Exception as e:
            print(f"Direct compilation failed: {e}")

    print("C++ source tools available; fallback Python runners ready.")
    return False

if __name__ == "__main__":
    build_cpp()
