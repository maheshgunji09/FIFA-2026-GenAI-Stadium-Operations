import asyncio
from typing import Dict, Any, Callable, Awaitable, Optional
from app.core.logging import logger

class JobQueue:
    def __init__(self):
        self.active_jobs: Dict[str, asyncio.Task] = {}

    def submit_job(self, run_id: str, coro: Awaitable[Any]):
        task = asyncio.create_task(coro)
        self.active_jobs[run_id] = task
        logger.info(f"Job submitted for run {run_id}")

    def cancel_job(self, run_id: str) -> bool:
        if run_id in self.active_jobs:
            task = self.active_jobs[run_id]
            task.cancel()
            del self.active_jobs[run_id]
            logger.info(f"Job cancelled for run {run_id}")
            return True
        return False

    def is_running(self, run_id: str) -> bool:
        return run_id in self.active_jobs and not self.active_jobs[run_id].done()

job_queue = JobQueue()
