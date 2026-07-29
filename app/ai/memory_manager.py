import json
from pathlib import Path
from typing import List, Dict, Any, Optional
from datetime import datetime
from app.core.settings import settings
from app.core.logging import logger

class MemoryManager:
    def __init__(self):
        self.memory_dir = settings.DATA_DIR / "memory"
        self.memory_dir.mkdir(parents=True, exist_ok=True)

    def _get_memory_file(self, run_id: str) -> Path:
        return self.memory_dir / f"{run_id}_memory.json"

    def record_turn(self, run_id: str, role: str, message: str, metadata: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
        history = self.get_history(run_id)
        turn = {
            "turn_id": len(history) + 1,
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "role": role,
            "message": message,
            "metadata": metadata or {}
        }
        history.append(turn)
        
        file_path = self._get_memory_file(run_id)
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump(history, f, indent=2)
            
        return history

    def get_history(self, run_id: str) -> List[Dict[str, Any]]:
        file_path = self._get_memory_file(run_id)
        if not file_path.exists():
            return []
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []

memory_manager = MemoryManager()
