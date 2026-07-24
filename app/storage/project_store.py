import json
from pathlib import Path
from typing import Dict, Any, List, Optional
from datetime import datetime
from app.core.settings import settings
from app.core.logging import logger

class ProjectStore:
    def __init__(self):
        self.projects_dir = settings.DATA_DIR / "projects"
        self.projects_dir.mkdir(parents=True, exist_ok=True)
        self.seed_default_samples()

    def _get_project_file(self, project_id: str) -> Path:
        return self.projects_dir / f"{project_id}.json"

    def seed_default_samples(self):
        samples_dir = settings.BASE_DIR / "samples"
        if not samples_dir.exists():
            return

        sample_configs = [
            ("project1_vector_add", "01_vector_add", "Project 1: Vector Addition", "Mechanical Translation Baseline CUDA kernel."),
            ("project2_reduction", "02_reduction", "Project 2: Parallel Reduction", "Parallel sum reduction with warp shuffle intrinsics."),
            ("project3_matrix_mul", "03_matrix_mul", "Project 3: Matrix Multiplication", "Architecture-aware tiled matrix multiplication."),
            ("project4_convolution", "04_convolution", "Project 4: 2D Convolution", "2D Image convolution with constant memory and shared memory halos."),
            ("project5_multifile_cmake", "05_multifile_cmake", "Project 5: Multi-File CMake Project", "Multi-file CMake CUDA build system migration.")
        ]

        for pid, folder_name, name, desc in sample_configs:
            folder_path = samples_dir / folder_name
            if folder_path.exists():
                files = {}
                for fpath in folder_path.rglob("*"):
                    if fpath.is_file():
                        rel_path = str(fpath.relative_to(folder_path)).replace("\\", "/")
                        try:
                            files[rel_path] = fpath.read_text(encoding="utf-8")
                        except Exception:
                            pass
                if files:
                    self.create_project(pid, name, desc, files)

    def create_project(self, project_id: str, name: str, description: str, files: Dict[str, str]) -> Dict[str, Any]:
        project_data = {
            "project_id": project_id,
            "name": name,
            "description": description,
            "created_at": datetime.utcnow().isoformat() + "Z",
            "files": files,
            "file_count": len(files),
            "status": "IMPORTED"
        }
        
        file_path = self._get_project_file(project_id)
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump(project_data, f, indent=2)
            
        logger.info(f"Project '{name}' ({project_id}) created with {len(files)} files.")
        return project_data

    def get_project(self, project_id: str) -> Optional[Dict[str, Any]]:
        file_path = self._get_project_file(project_id)
        if not file_path.exists():
            return None
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception as e:
            logger.error(f"Error loading project {project_id}: {e}")
            return None

    def list_projects(self) -> List[Dict[str, Any]]:
        projects = []
        for file_path in self.projects_dir.glob("*.json"):
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    p = json.load(f)
                    projects.append({
                        "project_id": p.get("project_id"),
                        "name": p.get("name"),
                        "description": p.get("description"),
                        "file_count": p.get("file_count", 0),
                        "created_at": p.get("created_at"),
                        "status": p.get("status", "IMPORTED")
                    })
            except Exception:
                pass
        return sorted(projects, key=lambda x: x.get("project_id", ""))

project_store = ProjectStore()
