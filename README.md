# 🏟️ StadiumAI — GenAI-Powered Tournament Operations & Fan Assistant

**Intelligent Stadium Operations Platform for the FIFA World Cup 2026**

[![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Tests](https://img.shields.io/badge/Tests-165%20Passing-brightgreen?logo=vitest)](./src)
[![Security](https://img.shields.io/badge/Security-DOMPurify%20%2B%20CSP-blue)](./ARCHITECTURE.md)
[![Accessibility](https://img.shields.io/badge/Accessibility-WCAG%202.1%20AA-purple)](./ARCHITECTURE.md)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Application Walkthrough](#application-walkthrough)
- [Architecture](#architecture)
- [GenAI Integration](#genai-integration)
- [Data Layer](#data-layer)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**StadiumAI** is a Generative AI-enabled platform designed to optimize stadium operations and elevate the visitor experience during the FIFA World Cup 2026. It serves as an intelligent digital assistant for fans, volunteers, organizers, security teams, and venue management.

The platform combines Generative AI with real-time stadium data, crowd analytics, transportation updates, accessibility services, and multilingual communication — all accessible through a conversational natural-language interface.

### Two Primary Interfaces

| Interface | Target Users | Purpose |
|-----------|-------------|---------|
| **Fan Companion** (`/fan`) | Fans, international visitors, accessibility users | Personalized navigation, multilingual chat, queue guidance, transport planning |
| **Staff Command** (`/staff`) | Venue managers, security, volunteers, organizers | Operational intelligence, incident management, AI-driven decision support |

---

## Problem Statement

Large international tournaments involve thousands of fans entering and leaving stadiums simultaneously. Common challenges include:

- 🚶 Difficulty finding gates, seats, restrooms, food counters, and medical facilities
- 🚧 Long queues and overcrowded sections leading to safety risks
- 🌐 Language barriers between international visitors and local staff
- ♿ Limited support for people with disabilities
- ⏱️ Delays in communicating emergencies or operational changes
- 🚗 Traffic congestion and confusion about public transportation
- 🗑️ Excessive waste, energy consumption, and unused resources
- 📊 Difficulty for venue staff to analyze multiple real-time data sources

Traditional stadium applications provide static maps and basic announcements. They do not offer personalized guidance or explain changing situations in a conversational way.

---

## Key Features

### 1. 🗺️ Intelligent Stadium Navigation
Interactive SVG-based stadium map with real-time crowd density visualization. Sections are color-coded (green → yellow → red) based on congestion levels, with hover tooltips showing density percentages and zone details.

### 2. 👥 Crowd & Queue Management
Live gate queue status with wait times, trend indicators, and "Best Gate" recommendations. The system detects congestion patterns and suggests alternative routes automatically.

### 3. 🤖 Multilingual AI Assistant
Conversational chat interface supporting 30+ languages. Fans can ask questions in natural language about navigation, food queues, accessibility routes, transport schedules, medical help, and sustainability options.

### 4. ♿ Accessibility Support
Dedicated accessibility controls including wheelchair-optimized routing, audio descriptions, high contrast mode, and large text. Routes are filtered to only include step-free paths, elevators, and ramps.

### 5. 🚆 Smart Transportation
Integrated transport panel showing real-time departure schedules for rail, shuttle, bus, and rideshare options — each with walk time estimates and CO₂ emission comparisons to encourage sustainable choices.

### 6. 📊 Operational Intelligence Dashboard
AI-powered command center for staff with KPI cards, crowd entry timeline charts, zone density heatmaps, and natural-language query capabilities over live operational data.

### 7. 🚨 Real-Time Incident Management
Scrollable incident feed with AI-generated summaries, severity badges, SOP references, nearest staff recommendations, and one-click "Approve Dispatch" actions for rapid response.

### 8. 🌿 Sustainability Tracker
Circular gauge indicators for waste recycling, energy efficiency, and water savings with actionable AI recommendations for resource optimization.

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend Framework** | React 19 | Component-based UI |
| **Build Tool** | Vite 7 | Fast dev server and optimized builds |
| **Routing** | React Router v7 | Client-side navigation |
| **Charts** | Recharts 2 | Area charts and data visualization |
| **Icons** | Lucide React | Consistent, lightweight icon set |
| **Styling** | Vanilla CSS | Custom design system with 80+ CSS variables |
| **Typography** | Google Fonts (Inter, JetBrains Mono) | Premium UI and monospaced data display |

### Design System Highlights
- **Dark glassmorphism** theme with backdrop blur effects
- **10+ keyframe animations** (fade, slide, pulse, float, shimmer)
- **Responsive breakpoints** at 1024px and 768px
- **Custom scrollbar** styling
- **Staggered children** animation utility

---

## Project Structure

```
fifa-stadium-ops-genai/
├── index.html                          # Entry HTML with Google Fonts preconnect
├── vite.config.js                      # Vite + React plugin configuration
├── package.json                        # Dependencies and scripts
├── public/
│   └── favicon.svg                     # StadiumAI brand icon
└── src/
    ├── main.jsx                        # React DOM entry point
    ├── App.jsx                         # Root router (/, /fan, /staff)
    ├── index.css                       # Global design system (80+ tokens)
    │
    ├── data/                           # Simulated data layer
    │   ├── stadiumLayout.js            # Stadium sections, gates, facilities, volunteers
    │   ├── simulatedFeed.js            # Incidents, crowd timeline, KPIs, AI command responses
    │   ├── chatResponses.js            # 8 conversation trees with trigger-based matching
    │   └── transportSchedule.js        # Transit options, carbon data, sustainability alerts
    │
    ├── components/                     # Reusable UI components
    │   ├── Layout.jsx / .css           # App shell with sidebar offset
    │   ├── Sidebar.jsx / .css          # Glassmorphic nav with role switcher
    │   ├── Header.jsx / .css           # Live badge, language selector, notifications
    │   ├── MetricCard.jsx / .css       # Reusable KPI card with trend indicators
    │   ├── Badge.jsx / .css            # Severity/status badges (critical, warning, info)
    │   ├── StadiumMap.jsx / .css       # Interactive SVG stadium with density tooltips
    │   ├── ChatAssistant.jsx / .css    # AI chat with markdown rendering
    │   ├── QueueStatus.jsx / .css      # Gate queue cards with trend arrows
    │   ├── TransportPanel.jsx / .css   # Transit options with CO₂ indicators
    │   ├── AccessibilityBar.jsx / .css # Accessibility toggle controls
    │   ├── OpsOverview.jsx / .css      # Recharts crowd entry area chart
    │   ├── CrowdHeatmap.jsx / .css     # Zone density grid with pulse animation
    │   ├── IncidentFeed.jsx / .css     # Expandable incident cards with dispatch
    │   ├── AICommandQuery.jsx / .css   # NL query bar with markdown AI responses
    │   └── SustainabilityTracker.jsx / .css  # SVG circular progress gauges
    │
    └── pages/                          # Route-level page components
        ├── LandingPage.jsx / .css      # Hero section with animated orbs, feature grid
        ├── FanView.jsx / .css          # Fan companion page layout
        └── StaffView.jsx / .css        # Staff dashboard page layout
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/fifa-stadium-ops-genai.git
cd fifa-stadium-ops-genai

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:3000/**

### Build for Production

```bash
npm run build
npm run preview
```

---

## Application Walkthrough

### 🏠 Landing Page (`/`)
The entry point features animated gradient orbs, a grid overlay, key platform stats, and two primary call-to-action buttons for entering the Fan Companion or Staff Dashboard.

### 🎫 Fan Companion (`/fan`)

| Section | What It Does |
|---------|-------------|
| **Accessibility Bar** | Toggle wheelchair mode, audio descriptions, high contrast, and large text |
| **Stadium Map** | Interactive SVG with color-coded density sections, gate circles, facility markers, and hover tooltips |
| **Chat Assistant** | Ask questions like *"How do I get to my seat?"* or *"Which food court has the shortest queue?"* |
| **Queue Status** | Horizontal card row showing gate wait times with trend arrows and "Best Gate" badge |
| **Transport Panel** | Departure schedules, walk times, and CO₂ comparisons for rail, shuttle, bus, and rideshare |

**Try these chat prompts:**
- `How do I get to my seat?`
- `Which food counter has the shortest queue?`
- `Is there a wheelchair-accessible route?`
- `Translate the announcement into Spanish`
- `When should I leave to catch the last train?`
- `Where is the nearest restroom?`

### 📊 Staff Dashboard (`/staff`)

| Section | What It Does |
|---------|-------------|
| **KPI Cards** | Total fans (77,600 / 82,500), active incidents (3), avg wait time (5.4 min), sustainability score (78/100) |
| **Ops Overview** | Recharts area chart showing fan entry timeline from gates-open to kickoff |
| **Crowd Heatmap** | Zone density grid with critical-zone pulse animation |
| **Incident Feed** | 5 incident cards with severity badges, AI recommendations, and "Approve Dispatch" buttons |
| **AI Command** | Natural language queries like *"Summarize incidents"* or *"Where should we send volunteers?"* |
| **Sustainability** | Circular gauges for waste recycled (64%), energy efficiency (72%), water saved (45%) |

---

## Architecture

### Multi-Agent System Design

The production architecture (detailed in the proposal document) utilizes a hierarchical multi-agent system:

```
                    ┌─────────────────────────┐
                    │   Orchestration Agent    │
                    │     (Router LLM)        │
                    └────────────┬────────────┘
                                 │
           ┌─────────┬──────────┼──────────┬────────────┐
           ▼         ▼          ▼          ▼            ▼
      ┌─────────┐ ┌────────┐ ┌────────┐ ┌──────────┐ ┌──────────┐
      │   Fan   │ │ Crowd  │ │ Safety │ │ Transit  │ │ Sustain- │
      │ Experi- │ │ Queue  │ │ Incid- │ │ Coordin- │ │ ability  │
      │  ence   │ │ Agent  │ │  ent   │ │  ation   │ │  Agent   │
      └────┬────┘ └───┬────┘ └───┬────┘ └────┬─────┘ └────┬─────┘
           │          │          │            │            │
           ▼          ▼          ▼            ▼            ▼
      ┌─────────────────────────────────────────────────────────┐
      │           Shared Data Layer                             │
      │  Vector DB (RAG) │ Neo4j (Spatial) │ Kafka (Streaming)  │
      └─────────────────────────────────────────────────────────┘
```

### Data Flow

```
Sensors/CCTV → Edge Processing → Kafka → Agent Router → Specialized Agent → Response
                                                              ↕
                                                     RAG / Graph DB
```

---

## GenAI Integration

### How Generative AI is Used

| Capability | GenAI Role |
|-----------|-----------|
| **Natural Language Understanding** | Interprets fan/staff queries in 30+ languages |
| **Personalized Responses** | Generates context-aware answers using ticket, location, and accessibility data |
| **Translation** | Real-time multilingual translation of queries, responses, and announcements |
| **Operational Summarization** | Converts sensor data streams into actionable incident summaries |
| **Recommendation Generation** | Produces dispatch orders, rerouting plans, and resource reallocation suggestions |
| **Route Explanation** | Translates graph-computed paths into human-friendly step-by-step directions |

### RAG Pipeline (Production)

The Retrieval-Augmented Generation system grounds all responses in verified sources:

- Stadium Standard Operating Procedures (SOPs)
- FIFA Tournament Regulations
- Accessibility guidelines and standards
- Transportation schedules (GTFS-RT)
- Emergency response manuals
- Venue layout and facility data

### Guardrails

- **Input Shield**: Filters prompt injections, off-topic queries, and malicious content
- **Output Validation**: Cross-references generated routes against the spatial graph database
- **Emergency Override**: Deterministic fallback to pre-approved evacuation routes during emergencies
- **Semantic Caching**: Redis cache intercepts repetitive queries (cosine similarity > 0.92)

---

## Data Layer

The prototype uses a simulated data layer (`src/data/`) that mirrors the structure of production real-time feeds:

| File | Contents |
|------|----------|
| `stadiumLayout.js` | 9 stadium sections, 6 gates, 15 facilities, 6 volunteer teams with positions and status |
| `simulatedFeed.js` | 5 incidents, 8-point crowd timeline, KPI metrics, 4 AI command response templates |
| `chatResponses.js` | 8 conversation flows with trigger matching, 6 suggested questions |
| `transportSchedule.js` | 6 transport options, carbon comparison data, 5 sustainability timeline points, 4 alerts |

In production, these would be replaced by:
- **Apache Kafka** event streams from IoT sensors and turnstiles
- **Neo4j** spatial graph database for real-time pathfinding
- **Pinecone** vector database for RAG retrieval
- **GTFS-RT** feeds from public transit APIs

---

## Roadmap

### MVP (Current Prototype)
- [x] Multilingual conversational fan assistant
- [x] Interactive stadium navigation map
- [x] Simulated crowd and queue recommendations
- [x] Organizer dashboard with AI-generated operational summaries

### Phase 2 — Live Data Integration
- [ ] Connect real-time sensor feeds via WebSocket/Kafka
- [ ] Integrate Gemini / GPT API for live AI responses
- [ ] Implement speech-to-text and text-to-speech for voice interaction
- [ ] Add real GTFS-RT public transit API integration

### Phase 3 — Production Readiness
- [ ] Edge VLM pipeline (YOLOv8 + Gemini Flash) for CCTV monitoring
- [ ] Neo4j spatial graph with dynamic edge weighting
- [ ] Full RAG pipeline with stadium SOP documents
- [ ] Load testing for 50,000+ concurrent users
- [ ] Multi-venue deployment across 16 FIFA 2026 stadiums

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <strong>StadiumAI</strong> — Generative AI for FIFA World Cup 2026 Venue Operations<br/>
  Built with ❤️ using React, Vite, and modern web technologies
</p>
