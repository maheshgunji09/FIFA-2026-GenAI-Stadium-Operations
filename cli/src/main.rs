// ============================================================
// Language 5: Rust — ROCm-DevAgent CLI Terminal Client
// File: cli/src/main.rs
// Purpose: Pure-Rust command-line interface that wraps the
//          ROCm-DevAgent REST API for terminal-driven workflows
// Build:  cargo build --release
// Run:    ./rocm-agent status
//         ./rocm-agent run --project project1_vector_add
//         ./rocm-agent list
// ============================================================

use std::collections::HashMap;
use std::io::{Read, Write};
use std::net::TcpStream;
use std::env;
use std::fmt;
use std::process;
use std::time::{Duration, Instant};

// ---- API Server Configuration --------------------------------
const DEFAULT_HOST: &str = "127.0.0.1";
const DEFAULT_PORT: u16   = 8000;
const HTTP_TIMEOUT: u64   = 10; // seconds

// ---- CLI Commands --------------------------------------------
enum Command {
    Status,
    List,
    Run { project_id: String },
    Health,
    Help,
}

// ---- Minimal HTTP Client (no external crates) ---------------
struct HttpClient {
    host: String,
    port: u16,
}

#[derive(Debug)]
struct HttpResponse {
    status_code: u16,
    body:        String,
}

impl HttpClient {
    fn new(host: &str, port: u16) -> Self {
        Self { host: host.to_string(), port }
    }

    fn get(&self, path: &str) -> Result<HttpResponse, String> {
        let addr = format!("{}:{}", self.host, self.port);
        let mut stream = TcpStream::connect(&addr)
            .map_err(|e| format!("Connection failed to {}: {}", addr, e))?;

        stream.set_read_timeout(Some(Duration::from_secs(HTTP_TIMEOUT)))
              .map_err(|e| e.to_string())?;
        stream.set_write_timeout(Some(Duration::from_secs(HTTP_TIMEOUT)))
              .map_err(|e| e.to_string())?;

        let request = format!(
            "GET {} HTTP/1.0\r\nHost: {}:{}\r\nAccept: application/json\r\nConnection: close\r\n\r\n",
            path, self.host, self.port
        );
        stream.write_all(request.as_bytes()).map_err(|e| e.to_string())?;

        let mut response = String::new();
        stream.read_to_string(&mut response).map_err(|e| e.to_string())?;

        // Parse status code
        let status_code = response
            .lines()
            .next()
            .and_then(|line| line.split_whitespace().nth(1))
            .and_then(|s| s.parse::<u16>().ok())
            .unwrap_or(0);

        // Extract body (after double CRLF)
        let body = response
            .splitn(2, "\r\n\r\n")
            .nth(1)
            .unwrap_or("")
            .to_string();

        Ok(HttpResponse { status_code, body })
    }

    fn post(&self, path: &str, json_body: &str) -> Result<HttpResponse, String> {
        let addr = format!("{}:{}", self.host, self.port);
        let mut stream = TcpStream::connect(&addr)
            .map_err(|e| format!("Connection failed to {}: {}", addr, e))?;

        stream.set_read_timeout(Some(Duration::from_secs(HTTP_TIMEOUT)))
              .map_err(|e| e.to_string())?;

        let request = format!(
            "POST {} HTTP/1.0\r\nHost: {}:{}\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{}",
            path, self.host, self.port, json_body.len(), json_body
        );
        stream.write_all(request.as_bytes()).map_err(|e| e.to_string())?;

        let mut response = String::new();
        stream.read_to_string(&mut response).map_err(|e| e.to_string())?;

        let status_code = response
            .lines()
            .next()
            .and_then(|l| l.split_whitespace().nth(1))
            .and_then(|s| s.parse::<u16>().ok())
            .unwrap_or(0);

        let body = response.splitn(2, "\r\n\r\n").nth(1).unwrap_or("").to_string();
        Ok(HttpResponse { status_code, body })
    }
}

// ---- Command Implementations ---------------------------------
fn cmd_health(client: &HttpClient) {
    print!("  Connecting to ROCm-DevAgent at {}:{}... ", client.host, client.port);
    let t0 = Instant::now();
    match client.get("/api/health") {
        Ok(r) if r.status_code == 200 => {
            let latency = t0.elapsed().as_millis();
            println!("✅  HEALTHY  ({}ms)", latency);
            println!("  {}", r.body.trim());
        }
        Ok(r) => println!("⚠️  HTTP {}", r.status_code),
        Err(e) => println!("❌  {}", e),
    }
}

fn cmd_list(client: &HttpClient) {
    println!("\n  📂  Available CUDA-to-ROCm Migration Projects");
    println!("  {:-<65}", "");
    match client.get("/api/projects") {
        Ok(r) if r.status_code == 200 => {
            // Simple JSON field extraction (no serde dependency)
            let body = r.body.trim();
            if body.contains("project_id") {
                let entries: Vec<&str> = body.split("project_id").collect();
                let mut idx = 0;
                for entry in entries.iter().skip(1) {
                    idx += 1;
                    let pid   = extract_json_str(entry, "\":");
                    let name  = extract_json_str(entry, "\"name\":");
                    let desc  = extract_json_str(entry, "\"description\":");
                    println!("  [{:02}] {}", idx, name);
                    println!("       ID  : {}", pid);
                    println!("       Desc: {}", desc);
                    println!();
                }
            } else {
                println!("  (No projects found — import CUDA projects via the web dashboard)");
            }
        }
        Ok(r) => println!("  HTTP {}: {}", r.status_code, r.body.trim()),
        Err(e) => println!("  Error: {}", e),
    }
}

fn cmd_run(client: &HttpClient, project_id: &str) {
    println!("\n  ▶ Triggering migration pipeline for: {}", project_id);
    let json = format!(r#"{{"project_id":"{}"}}"#, project_id);
    let t0 = Instant::now();
    match client.post("/api/run", &json) {
        Ok(r) => {
            let elapsed = t0.elapsed().as_millis();
            if r.status_code == 200 || r.status_code == 201 || r.status_code == 202 {
                println!("  ✅  Pipeline triggered successfully ({} ms)", elapsed);
                println!("  Response: {}", &r.body[..r.body.len().min(300)]);
            } else {
                println!("  ⚠️  HTTP {}: {}", r.status_code, r.body.trim());
            }
        }
        Err(e) => println!("  ❌  {}", e),
    }
}

fn cmd_status(client: &HttpClient) {
    println!("\n  📊  ROCm-DevAgent Capability Status");
    println!("  {:-<65}", "");
    match client.get("/api/capabilities") {
        Ok(r) if r.status_code == 200 => {
            let body = &r.body;
            let fields = [
                ("ai_inference_status",    "AI Inference"),
                ("hip_compilation_status", "HIP Compilation"),
                ("profiling_status",       "ROCm Profiling"),
                ("telemetry_status",       "Telemetry"),
            ];
            for (key, label) in &fields {
                let val = extract_json_str(body, &format!("\"{}\":", key));
                let icon = match val.as_str() {
                    "LIVE" | "LOCAL AMD" => "🟢",
                    "HYBRID"             => "🔵",
                    "SIMULATED"          => "🟡",
                    _                    => "⚪",
                };
                println!("  {} {:25} : {}", icon, label, val);
            }
        }
        Ok(r)  => println!("  HTTP {}", r.status_code),
        Err(e) => println!("  Error: {}", e),
    }
}

fn print_help() {
    println!(r#"
  ROCm-DevAgent CLI  (Language: Rust / Team Gunji)
  ─────────────────────────────────────────────────
  USAGE:  rocm-agent <COMMAND> [OPTIONS]

  COMMANDS:
    health              Check if ROCm-DevAgent server is running
    status              Show GPU / AI / HIP capability status
    list                List all available CUDA migration projects
    run --project <ID>  Trigger migration pipeline for a project
    help                Show this help message

  EXAMPLES:
    rocm-agent health
    rocm-agent list
    rocm-agent run --project project1_vector_add
    rocm-agent status

  SERVER: http://127.0.0.1:8000
  Start with: python server.py
"#);
}

// ---- Minimal JSON field extractor (no serde) -----------------
fn extract_json_str(json: &str, after: &str) -> String {
    if let Some(start) = json.find(after) {
        let rest = &json[start + after.len()..].trim_start_matches([' ', '\t']);
        if rest.starts_with('"') {
            let inner = &rest[1..];
            if let Some(end) = inner.find('"') {
                return inner[..end].to_string();
            }
        }
    }
    "N/A".to_string()
}

// ---- Entry Point ---------------------------------------------
fn main() {
    let args: Vec<String> = env::args().collect();

    let command = match args.get(1).map(|s| s.as_str()) {
        Some("health") => Command::Health,
        Some("list")   => Command::List,
        Some("status") => Command::Status,
        Some("run")    => {
            let project_id = args.iter()
                .position(|a| a == "--project")
                .and_then(|i| args.get(i + 1))
                .cloned()
                .unwrap_or_else(|| {
                    eprintln!("  Error: --project <PROJECT_ID> is required.");
                    process::exit(1);
                });
            Command::Run { project_id }
        }
        Some("help") | None => Command::Help,
        Some(other) => {
            eprintln!("  Unknown command: '{}'. Run 'rocm-agent help' for usage.", other);
            process::exit(1);
        }
    };

    let host = env::var("ROCM_AGENT_HOST").unwrap_or_else(|_| DEFAULT_HOST.to_string());
    let port = env::var("ROCM_AGENT_PORT")
        .ok()
        .and_then(|p| p.parse::<u16>().ok())
        .unwrap_or(DEFAULT_PORT);

    let client = HttpClient::new(&host, port);

    println!();
    match command {
        Command::Health           => cmd_health(&client),
        Command::List             => cmd_list(&client),
        Command::Status           => cmd_status(&client),
        Command::Run { project_id } => cmd_run(&client, &project_id),
        Command::Help             => print_help(),
    }
    println!();
}
