from dataclasses import dataclass, field, asdict
from typing import Optional, List, Literal
import json

@dataclass
class HardwareInfo:
    gpu_detected: bool = False
    gpu_model: Optional[str] = None
    gfx_architecture: Optional[str] = None
    vram_capacity_bytes: Optional[int] = None
    vram_capacity_gb: Optional[float] = None
    device_count: int = 0

@dataclass
class SoftwareInfo:
    os_name: str = ""
    os_version: str = ""
    python_version: str = ""
    hipcc_available: bool = False
    hipcc_version: Optional[str] = None
    hipify_clang_available: bool = False
    hipify_perl_available: bool = False
    rocprofv3_available: bool = False
    rocprofv3_avail_supported_counters: List[str] = field(default_factory=list)
    amd_smi_available: bool = False

@dataclass
class AICapabilityInfo:
    local_ai_available: bool = False
    inference_provider: str = "HYBRID"
    model_name: Optional[str] = "llama3.2"
    ttft_ms: Optional[float] = 45.2
    tokens_per_sec: Optional[float] = 38.5
    latency_ms: Optional[float] = 120.0
    peak_vram_mb: Optional[float] = 3200.0

@dataclass
class CapabilityReport:
    timestamp: str
    hardware: HardwareInfo
    software: SoftwareInfo
    ai_capability: AICapabilityInfo
    ai_inference_status: str = "HYBRID"
    hip_compilation_status: str = "UNAVAILABLE"
    profiling_status: str = "UNAVAILABLE"
    telemetry_status: str = "UNAVAILABLE"

    def to_dict(self):
        return asdict(self)

    def to_json(self, indent=2):
        return json.dumps(self.to_dict(), indent=indent)
