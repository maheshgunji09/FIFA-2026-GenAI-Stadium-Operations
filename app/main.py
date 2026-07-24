import json
import asyncio
from pathlib import Path
from typing import List, Dict, Any, Optional

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect, BackgroundTasks
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from app.core.settings import settings
from app.core.logging import logger
from app.telemetry.capability_detector import detect_capabilities
from app.storage.project_store import project_store
from app.storage.run_store import run_store
from app.jobs.queue import job_queue

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.VERSION,
    description="Autonomous, Evidence-Driven CUDA-to-ROCm Migration and Optimization Platform"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Active WebSocket connections
active_connections: List[WebSocket] = []

async def broadcast_event(event_data: Dict[str, Any]):
    for connection in active_connections:
        try:
            await connection.send_text(json.dumps(event_data))
        except Exception:
            pass

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "version": settings.VERSION,
        "environment": settings.ENVIRONMENT
    }

@app.get("/api/capabilities")
async def get_capabilities():
    report = detect_capabilities()
    return report.to_dict()

@app.get("/api/projects")
async def list_projects():
    return project_store.list_projects()

@app.get("/api/projects/{project_id}")
async def get_project(project_id: str):
    project = project_store.get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@app.post("/api/projects/import")
async def import_project(data: Dict[str, Any]):
    project_id = data.get("project_id", f"project-{int(asyncio.get_event_loop().time() * 1000)}")
    name = data.get("name", "CUDA Project")
    description = data.get("description", "Imported CUDA repository")
    files = data.get("files", {})
    
    if not files:
        raise HTTPException(status_code=400, detail="No project files provided")
        
    project = project_store.create_project(project_id, name, description, files)
    return project

@app.get("/api/runs/{run_id}")
async def get_run(run_id: str):
    run = run_store.get_run(run_id)
    if not run:
        raise HTTPException(status_code=404, detail="Run not found")
    return run

@app.websocket("/ws/runs/{run_id}")
async def websocket_endpoint(websocket: WebSocket, run_id: str):
    await websocket.accept()
    active_connections.append(websocket)
    logger.info(f"WebSocket client connected for run {run_id}")
    try:
        while True:
            data = await websocket.receive_text()
    except WebSocketDisconnect:
        active_connections.remove(websocket)
        logger.info(f"WebSocket client disconnected for run {run_id}")

# Serve static web files
if settings.WEB_DIR.exists():
    app.mount("/web", StaticFiles(directory=str(settings.WEB_DIR), html=True), name="web")

@app.get("/")
async def root():
    index_file = settings.WEB_DIR / "index.html"
    if index_file.exists():
        return FileResponse(index_file)
    return {"message": f"Welcome to {settings.APP_NAME}. Web interface directory created."}
