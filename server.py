import os
import sys
import json
import asyncio
import urllib.parse
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

# Add project root to sys.path
BASE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BASE_DIR))

from app.core.settings import settings
from app.core.logging import logger
from app.telemetry.capability_detector import detect_capabilities
from app.storage.project_store import project_store
from app.storage.run_store import run_store
from app.orchestration.state_machine import orchestrator

class ROCmDevAgentHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(settings.WEB_DIR), **kwargs)

    def _send_json(self, data, status=200):
        body = json.dumps(data, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed_path = urllib.parse.urlparse(self.path)
        path = parsed_path.path

        if path == "/api/health":
            self._send_json({
                "status": "healthy",
                "app": settings.APP_NAME,
                "version": settings.VERSION,
                "environment": settings.ENVIRONMENT
            })
            return

        elif path == "/api/capabilities":
            report = detect_capabilities()
            self._send_json(report.to_dict())
            return

        elif path == "/api/projects":
            projects = project_store.list_projects()
            self._send_json(projects)
            return

        elif path.startswith("/api/projects/") and not path.endswith("/run"):
            project_id = path.replace("/api/projects/", "")
            project = project_store.get_project(project_id)
            if project:
                self._send_json(project)
            else:
                self._send_json({"error": "Project not found"}, status=404)
            return

        elif path.startswith("/api/runs/"):
            run_id = path.replace("/api/runs/", "")
            run = run_store.get_run(run_id)
            if run:
                self._send_json(run)
            else:
                self._send_json({"error": "Run not found"}, status=404)
            return

        # Serve Web UI files
        if path == "/" or path == "/index.html":
            self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        parsed_path = urllib.parse.urlparse(self.path)
        path = parsed_path.path
        logger.info(f"POST request received for path: {path}")

        content_length = int(self.headers.get("Content-Length", 0))
        body_data = self.rfile.read(content_length).decode("utf-8") if content_length > 0 else "{}"
        
        try:
            data = json.loads(body_data)
        except Exception:
            data = {}

        if path == "/api/projects/import":
            project_id = data.get("project_id", "project-104")
            name = data.get("name", "Custom CUDA Project")
            description = data.get("description", "Imported CUDA Repository")
            files = data.get("files", {})
            project = project_store.create_project(project_id, name, description, files)
            self._send_json(project, status=201)
            return

        elif path.startswith("/api/projects/") and path.endswith("/run"):
            parts = path.split("/")
            # Parts: ['', 'api', 'projects', '<id>', 'run']
            project_id = parts[3] if len(parts) >= 5 else "project1_vector_add"
            
            project_data = project_store.get_project(project_id)
            if not project_data:
                project_data = {
                    "project_id": project_id,
                    "name": f"CUDA Project ({project_id})",
                    "files": {
                        "vector_add.cu": "__global__ void vectorAdd(float *a, float *b, float *c, int n) { int i = blockIdx.x * blockDim.x + threadIdx.x; if(i<n) c[i] = a[i] + b[i]; }\nint main() { float *d_a, *d_b, *d_c; cudaMalloc(&d_a, 100); vectorAdd<<<1, 256>>>(d_a, d_b, d_c, 100); cudaDeviceSynchronize(); }"
                    }
                }
            import time
            run_id = f"run-{int(time.time() * 1000)}"
            run_store.create_run(run_id, project_id)
            
            # Execute migration pipeline synchronously
            result_run = asyncio.run(orchestrator.run_migration_pipeline(run_id, project_data))
            self._send_json(result_run, status=200)
            return

        self._send_json({"error": f"Endpoint not found: {path}"}, status=404)

def run_server():
    server_address = (settings.HOST, settings.PORT)
    httpd = HTTPServer(server_address, ROCmDevAgentHandler)
    logger.info(f"ROCm-DevAgent Server running on http://{settings.HOST}:{settings.PORT}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        logger.info("Server stopped by user.")

if __name__ == "__main__":
    run_server()
