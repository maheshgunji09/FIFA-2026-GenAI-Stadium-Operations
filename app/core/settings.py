import os
from pathlib import Path
from dataclasses import dataclass

BASE_DIR = Path(__file__).resolve().parent.parent.parent

@dataclass
class Settings:
    APP_NAME: str = "ROCm-DevAgent"
    VERSION: str = "0.1.0"
    HOST: str = os.getenv("HOST", "127.0.0.1")
    PORT: int = int(os.getenv("PORT", 8000))
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "INFO")

    # Paths
    BASE_DIR: Path = BASE_DIR
    DATA_DIR: Path = BASE_DIR / "data"
    SAMPLES_DIR: Path = BASE_DIR / "samples"
    EVALUATION_DIR: Path = BASE_DIR / "evaluation"
    WEB_DIR: Path = BASE_DIR / "web"
    DATABASE_PATH: Path = BASE_DIR / "data" / "rocm_devagent.db"

    # Binary Commands
    HIPIFY_CLANG_CMD: str = os.getenv("HIPIFY_CLANG_CMD", "hipify-clang")
    HIPIFY_PERL_CMD: str = os.getenv("HIPIFY_PERL_CMD", "hipify-perl")
    HIPCC_CMD: str = os.getenv("HIPCC_CMD", "hipcc")
    ROCPROF_CMD: str = os.getenv("ROCPROF_CMD", "rocprofv3")
    AMDSMI_CMD: str = os.getenv("AMDSMI_CMD", "amd-smi")

    # AI Model Settings
    LOCAL_AI_ENDPOINT: str = os.getenv("LOCAL_AI_ENDPOINT", "http://localhost:11434/api/generate")
    LOCAL_AI_MODEL: str = os.getenv("LOCAL_AI_MODEL", "llama3.2")

settings = Settings()

# Ensure required directories exist
settings.DATA_DIR.mkdir(parents=True, exist_ok=True)
settings.SAMPLES_DIR.mkdir(parents=True, exist_ok=True)
settings.EVALUATION_DIR.mkdir(parents=True, exist_ok=True)
settings.WEB_DIR.mkdir(parents=True, exist_ok=True)
