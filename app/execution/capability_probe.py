from pathlib import Path
from app.telemetry.capability_detector import detect_capabilities
from app.core.settings import settings
from app.core.logging import logger

def probe_and_save_capability_report() -> Path:
    report = detect_capabilities()
    output_path = settings.DATA_DIR / "capability-report.json"
    
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(report.to_json(indent=2))
        
    logger.info(f"Capability report generated successfully at {output_path}")
    return output_path

if __name__ == "__main__":
    probe_and_save_capability_report()
