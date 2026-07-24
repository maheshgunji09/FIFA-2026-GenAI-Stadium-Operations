import os
import json
import shutil
import subprocess
from pathlib import Path
from typing import Dict, Any, List, Optional, Tuple
from app.core.logging import logger

class CompilationDatabaseTool:
    def __init__(self, project_path: Path):
        self.project_path = project_path

    def locate_or_generate_compilation_db(self) -> Tuple[bool, Optional[Path], List[str]]:
        db_path = self.project_path / "compile_commands.json"
        if db_path.exists():
            logger.info(f"Found existing compile_commands.json at {db_path}")
            return True, db_path, ["-Iinclude", "-Isrc"]

        # Check for CMake
        cmake_file = self.project_path / "CMakeLists.txt"
        if cmake_file.exists() and shutil.which("cmake"):
            try:
                build_dir = self.project_path / "build"
                build_dir.mkdir(exist_ok=True)
                res = subprocess.run(
                    ["cmake", "-DCMAKE_EXPORT_COMPILE_COMMANDS=ON", "-B", str(build_dir), "-S", str(self.project_path)],
                    capture_output=True, text=True, timeout=15
                )
                generated_db = build_dir / "compile_commands.json"
                if generated_db.exists():
                    logger.info(f"Generated compile_commands.json via CMake at {generated_db}")
                    return True, generated_db, ["-Iinclude", "-Isrc"]
            except Exception as e:
                logger.warning(f"CMake compile_commands.json generation failed: {e}")

        # Fallback default include paths
        default_includes = ["-Iinclude", "-Isrc", "-I.", "-D__CUDACC__"]
        logger.info("Using default compilation context flags for HIPIFY AST parsing.")
        return False, None, default_includes

compilation_db_tool = CompilationDatabaseTool
