# StadiumAI — Architecture & GenAI Integration Map

## Problem Statement Alignment

This document maps every component and feature of StadiumAI to the specific FIFA World Cup 2026 venue operation challenges identified in the problem statement.

### Pillar 1: Navigation & Real-Time Crowd Management

| Component | File | How It Addresses the Problem |
|-----------|------|------------------------------|
| **StadiumMap** | `src/components/StadiumMap.jsx` | Interactive SVG-based stadium visualization with real-time density color-coding (green/yellow/red) per section. Fans can locate seats, gates, and facilities instantly. In production, density data is fed from **edge VLM** (YOLOv8 on CCTV feeds) via Kafka. |
| **QueueStatus** | `src/components/QueueStatus.jsx` | Live gate queue wait times with trend arrows and "Best Gate" recommendations. Helps fans avoid congestion by routing to the least crowded entry point. |
| **CrowdHeatmap** | `src/components/CrowdHeatmap.jsx` | Staff-facing zone density grid with critical-zone pulse animation. Enables venue managers to visualize congestion patterns and deploy resources proactively. |
| **OpsOverview** | `src/components/OpsOverview.jsx` | Recharts-based crowd entry timeline showing fan ingress velocity. Helps ops teams predict peak loads and adjust staffing. |

**GenAI Role:** The Crowd Flow Agent uses historical crowd patterns and real-time sensor fusion to predict congestion 15 minutes ahead. RAG retrieves relevant SOPs (e.g., "Gate surge protocol") when thresholds are exceeded.

---

### Pillar 2: Multilingual Assistance & Accessibility

| Component | File | How It Addresses the Problem |
|-----------|------|------------------------------|
| **ChatAssistant** | `src/components/ChatAssistant.jsx` | Multilingual AI chat interface supporting 30+ languages. Fans ask questions in natural language and receive personalized, context-aware responses about navigation, food, transport, and more. |
| **AccessibilityBar** | `src/components/AccessibilityBar.jsx` | Toggle controls for wheelchair-optimized routing, audio descriptions, high contrast mode, and large text. Makes the platform usable for people with diverse abilities. |
| **Header (Language Selector)** | `src/components/Header.jsx` | Quick language switching between 8 primary tournament languages (EN, ES, FR, PT, AR, JA, DE, TE). |

**GenAI Role:** The Fan Experience Agent handles multilingual NLU and translation. RAG grounds responses in stadium-specific data (accessibility routes, halal food locations, prayer room schedules). Translation uses a fine-tuned multilingual LLM.

---

### Pillar 3: Transportation & Sustainability

| Component | File | How It Addresses the Problem |
|-----------|------|------------------------------|
| **TransportPanel** | `src/components/TransportPanel.jsx` | Integrated transit departure schedules for rail, shuttle, bus, and rideshare. Each mode shows walk time, CO₂ emissions, and "Green Choice" highlighting. |
| **SustainabilityTracker** | `src/components/SustainabilityTracker.jsx` | SVG circular gauge indicators tracking waste recycling (64%), energy efficiency (72%), and water savings (45%). Actionable AI-generated alerts for resource optimization. |

**GenAI Role:** The Transit Coordination Agent integrates GTFS-RT feeds and generates personalized post-match departure plans. The Sustainability Agent analyzes resource consumption patterns and generates recommendations.

---

### Pillar 4: Safety & Incident Management

| Component | File | How It Addresses the Problem |
|-----------|------|------------------------------|
| **IncidentFeed** | `src/components/IncidentFeed.jsx` | Real-time incident cards with severity badges, AI-generated descriptions, SOP references, nearest staff recommendations, and one-click "Approve Dispatch" actions. |
| **Header (Notifications)** | `src/components/Header.jsx` | Push notification dropdown with severity-colored alerts for gate closures, medical dispatches, and congestion warnings. |

**GenAI Role:** The Safety & Incident Agent detects anomalies from sensor feeds, classifies incidents by severity, retrieves the relevant SOP via RAG, recommends response actions, and drafts dispatch orders for staff approval.

---

### Pillar 5: Operational Intelligence (Staff Command Center)

| Component | File | How It Addresses the Problem |
|-----------|------|------------------------------|
| **StaffView** | `src/pages/StaffView.jsx` | Unified dashboard layout with KPI cards, crowd analytics, incident management, AI command, and sustainability tracking. |
| **AICommandQuery** | `src/components/AICommandQuery.jsx` | Natural language query interface allowing staff to ask complex operational questions like "Where should we send volunteers?" or "Predict crowd flow for the next 30 minutes." |
| **MetricCard** | `src/components/MetricCard.jsx` | Reusable KPI visualization with trend indicators showing total fans, active incidents, average wait time, and sustainability score. |

**GenAI Role:** The Orchestration Agent routes staff queries to specialized sub-agents. Text-to-SQL generates analytics from the operational database. RAG provides SOP context for decision support.

---

## GenAI Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                            │
│  Landing Page │ Fan Companion (PWA) │ Staff Command Dashboard    │
└─────────────────────────┬────────────────────────────────────────┘
                          │ WebSocket / REST
┌─────────────────────────▼────────────────────────────────────────┐
│                  ORCHESTRATION LAYER                              │
│              LangGraph Multi-Agent Router                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐│
│  │   Fan    │ │  Crowd   │ │  Safety  │ │ Transit  │ │ Sustain││
│  │ Experi-  │ │  Flow    │ │ Incident │ │  Coord-  │ │ ability││
│  │  ence    │ │  Agent   │ │  Agent   │ │ ination  │ │ Agent  ││
│  │  Agent   │ │          │ │          │ │  Agent   │ │        ││
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬───┘│
└───────┼────────────┼────────────┼────────────┼────────────┼─────┘
        │            │            │            │            │
┌───────▼────────────▼────────────▼────────────▼────────────▼─────┐
│                      DATA & AI LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  Gemini 1.5 │  │  Pinecone   │  │  Neo4j Spatial Graph    │  │
│  │  Pro / Flash│  │  Vector DB  │  │  (Stadium Layout +      │  │
│  │  (LLM)     │  │  (RAG)      │  │   Dynamic Weights)      │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  Apache     │  │  Redis      │  │  YOLOv8 + Gemini Flash  │  │
│  │  Kafka      │  │  Semantic   │  │  (Edge VLM for CCTV     │  │
│  │  (Streams)  │  │  Cache      │  │   crowd detection)      │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

## Security Architecture

| Layer | Mechanism | Implementation |
|-------|-----------|----------------|
| **Input Sanitization** | DOMPurify | All LLM-generated HTML is sanitized before rendering (`ChatAssistant.jsx`, `AICommandQuery.jsx`) |
| **Input Validation** | Length limits | User inputs capped at 500 characters to prevent abuse |
| **Content Security Policy** | HTTP headers | CSP meta tag in `index.html` restricts script/style/font sources |
| **XSS Prevention** | Allowlisted tags | Only safe HTML tags (`p`, `strong`, `table`, `li`) are permitted through DOMPurify |
| **Frame Protection** | X-Frame-Options | `DENY` header prevents clickjacking |
| **Referrer Policy** | strict-origin | Prevents leaking referrer data to external origins |
| **Error Handling** | ErrorBoundary | React error boundary catches and isolates component crashes |

## Accessibility Compliance (WCAG 2.1 AA)

| Feature | Implementation |
|---------|---------------|
| **Screen Reader Support** | `aria-label`, `aria-live="polite"`, `role="log"`, `role="status"` on dynamic content |
| **Keyboard Navigation** | `focus-visible` outlines, proper `tabindex`, Enter/Space handlers |
| **Skip Navigation** | Skip-to-content link in `index.html` |
| **Reduced Motion** | `@media (prefers-reduced-motion: reduce)` disables animations |
| **High Contrast** | `@media (prefers-contrast: high)` increases border visibility |
| **Form Labels** | All inputs have associated `<label>` elements (sr-only where visual is not needed) |
| **Semantic HTML** | `<section>`, `<nav>`, `<main>`, `<article>`, `<header>`, `<footer>` used throughout |
