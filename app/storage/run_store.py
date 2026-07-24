import json
from pathlib import Path
from typing import Dict, Any, List, Optional
from datetime import datetime
from app.core.settings import settings
from app.core.logging import logger

class RunStore:
    def __init__(self):
        self.runs_dir = settings.DATA_DIR / "runs"
        self.runs_dir.mkdir(parents=True, exist_ok=True)

    def _get_run_file(self, run_id: str) -> Path:
        return self.runs_dir / f"{run_id}.json"

    def create_run(self, run_id: str, project_id: str, mode: str = "FULL_MIGRATION") -> Dict[str, Any]:
        run_data = {
            "run_id": run_id,
            "project_id": project_id,
            "status": "RUNNING",
            "mode": mode,
            "created_at": datetime.utcnow().isoformat() + "Z",
            "completed_at": None,
            "confidence_score": 0,
            "confidence_status": "INCOMPLETE",
            "events": [],
            "evidence": [],
            "artifacts": {}
        }
        file_path = self._get_run_file(run_id)
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump(run_data, f, indent=2)
        return run_data

    def add_event(self, run_id: str, event_type: str, agent: str, message: str, details: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        run_data = self.get_run(run_id)
        if not run_data:
            return {}
        event = {
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "event_type": event_type,
            "agent": agent,
            "message": message,
            "details": details or {}
        }
        run_data["events"].append(event)
        
        file_path = self._get_run_file(run_id)
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump(run_data, f, indent=2)
        return event

    def update_run_status(self, run_id: str, status: str, confidence_score: int = 0, confidence_status: str = "INCOMPLETE", artifacts: Optional[Dict[str, Any]] = None):
        run_data = self.get_run(run_id)
        if not run_data:
            return
        run_data["status"] = status
        run_data["confidence_score"] = confidence_score
        run_data["confidence_status"] = confidence_status
        if status in ["COMPLETED", "FAILED"]:
            run_data["completed_at"] = datetime.utcnow().isoformat() + "Z"
        if artifacts:
            run_data["artifacts"].update(artifacts)
            
        file_path = self._get_run_file(run_id)
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump(run_data, f, indent=2)

    def get_run(self, run_id: str) -> Optional[Dict[str, Any]]:
        file_path = self._get_run_file(run_id)
        if not file_path.exists():
            return None
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return None

run_store = RunStore()
