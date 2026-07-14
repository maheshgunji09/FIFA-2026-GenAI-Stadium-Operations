/* Simulated real-time incident and crowd feed data */

export const incidents = [
  {
    id: 'inc-001',
    timestamp: '19:42',
    severity: 'critical',
    title: 'Crowd Congestion — Gate A',
    location: 'Gate A, North Entrance',
    description: 'CCTV Edge Node detected crowd density of 4.2 people/m² at Gate A turnstiles. One scanner appears to be malfunctioning, reducing throughput by 40%.',
    aiRecommendation: 'Deploy Volunteer Team Alpha to manually verify tickets at Gate A. Redirect signage to Gate F (3 min walk, current wait: 6 min). Dispatch maintenance to repair scanner.',
    sopReference: 'SOP 4.2 — Turnstile Malfunction / Crowd Accumulation',
    nearestStaff: 'Team Alpha (42m away)',
    status: 'pending',
  },
  {
    id: 'inc-002',
    timestamp: '19:38',
    severity: 'warning',
    title: 'Medical Assistance Request',
    location: 'Section 101, Row G, Seat 14',
    description: 'Fan reported feeling dizzy via the StadiumAI app. User profile indicates age 67 with accessibility flag enabled.',
    aiRecommendation: 'Alert Medical Center team. Dispatch nearest wheelchair-equipped volunteer (Team Bravo, 55m away). Prepare low-crowd exit route via Concourse East elevator.',
    sopReference: 'SOP 7.1 — Fan Medical Incident Response',
    nearestStaff: 'Team Bravo (55m away)',
    status: 'in-progress',
  },
  {
    id: 'inc-003',
    timestamp: '19:35',
    severity: 'info',
    title: 'Restroom Queue Alert',
    location: 'Restroom South (Near Section 103)',
    description: 'Queue wait time at Restroom South has exceeded 6 minutes. Restroom East has only 2 minutes wait.',
    aiRecommendation: 'Push notification to fans in Sections 102-103 recommending Restroom East as an alternative. No staff dispatch required.',
    sopReference: 'SOP 3.4 — Queue Management',
    nearestStaff: 'N/A',
    status: 'auto-resolved',
  },
  {
    id: 'inc-004',
    timestamp: '19:30',
    severity: 'warning',
    title: 'Excessive Waste Accumulation',
    location: 'Food Court A, North Concourse',
    description: 'Waste sensors indicate bins at Food Court A are 92% full. Recycling station nearby is underutilized.',
    aiRecommendation: 'Dispatch sanitation crew to Food Court A. Update digital displays near food court to direct fans to recycling station (15m walk). Consider redistributing surplus food from Counter 7 (40% remaining) to Counter 3 (sold out).',
    sopReference: 'SOP 9.2 — Waste Management Protocol',
    nearestStaff: 'Sanitation Crew (on schedule)',
    status: 'pending',
  },
  {
    id: 'inc-005',
    timestamp: '19:22',
    severity: 'critical',
    title: 'Gate E Emergency Closure',
    location: 'Gate E, West Entrance',
    description: 'Gate E has been closed due to a structural concern flagged by maintenance. All fan traffic must be rerouted.',
    aiRecommendation: 'Close Gate E in navigation system. Redirect all Gate E ticket holders to Gate F (6 min walk) or Gate D (8 min walk). Push multilingual announcement. Deploy Team Echo for crowd guidance.',
    sopReference: 'SOP 2.1 — Emergency Gate Closure',
    nearestStaff: 'Team Echo (30m away)',
    status: 'in-progress',
  },
];

export const crowdTimeline = [
  { time: '17:00', fans: 2400, entryRate: 120 },
  { time: '17:30', fans: 8200, entryRate: 380 },
  { time: '18:00', fans: 22100, entryRate: 620 },
  { time: '18:30', fans: 41500, entryRate: 850 },
  { time: '19:00', fans: 62300, entryRate: 720 },
  { time: '19:15', fans: 69800, entryRate: 540 },
  { time: '19:30', fans: 74200, entryRate: 320 },
  { time: '19:45', fans: 77600, entryRate: 180 },
];

export const kpiData = {
  totalFans: 77600,
  stadiumCapacity: 82500,
  entryRatePerMin: 180,
  activeIncidents: 3,
  resolvedIncidents: 12,
  volunteersDeployed: 26,
  totalVolunteers: 35,
  avgWaitTime: 5.4,
  sustainabilityScore: 78,
  wasteRecycled: 64,
  energyUsage: 72,
  waterSaved: 45,
};

export const zoneMetrics = [
  { zone: 'North', density: 0.85, fans: 18200, incidents: 2, trend: 'up' },
  { zone: 'East', density: 0.62, fans: 15800, incidents: 1, trend: 'stable' },
  { zone: 'South', density: 0.41, fans: 12400, incidents: 0, trend: 'down' },
  { zone: 'West', density: 0.54, fans: 14100, incidents: 1, trend: 'up' },
  { zone: 'Upper North', density: 0.55, fans: 8200, incidents: 0, trend: 'stable' },
  { zone: 'Upper East', density: 0.78, fans: 4800, incidents: 0, trend: 'up' },
  { zone: 'Upper South', density: 0.32, fans: 2100, incidents: 0, trend: 'down' },
  { zone: 'Upper West', density: 0.48, fans: 2000, incidents: 0, trend: 'stable' },
];

export const aiCommandResponses = {
  'Which entrance has the highest crowd density?': `## Gate A — North Entrance\n\n**Current Density:** 4.2 people/m² *(threshold: 3.5)*\n**Wait Time:** 12 minutes\n**Trend:** ↑ Increasing\n\n### Root Cause\nOne of three turnstile scanners is malfunctioning, reducing throughput by approximately 40%.\n\n### Recommended Actions\n1. Deploy **Team Alpha** for manual ticket verification\n2. Redirect overflow to **Gate F** (6 min wait)\n3. Dispatch maintenance to repair scanner\n\n*Source: CCTV Edge Node N-4, Turnstile Telemetry*`,

  'Summarize incidents reported during the last 30 minutes': `## Incident Summary (19:15 — 19:45)\n\n| # | Time | Severity | Location | Status |\n|---|------|----------|----------|--------|\n| 1 | 19:42 | 🔴 Critical | Gate A | Pending |\n| 2 | 19:38 | 🟡 Warning | Sec 101 | In Progress |\n| 3 | 19:35 | 🔵 Info | Restroom South | Auto-Resolved |\n| 4 | 19:30 | 🟡 Warning | Food Court A | Pending |\n| 5 | 19:22 | 🔴 Critical | Gate E | In Progress |\n\n### Key Findings\n- **2 critical incidents** require immediate attention\n- Gate A congestion is compounding due to scanner failure\n- Gate E closure is rerouting ~3,200 fans to adjacent gates\n- Sustainability team needed at Food Court A for waste overflow\n\n*Auto-generated by StadiumAI Safety Agent*`,

  'Where should we send additional volunteers?': `## Volunteer Deployment Recommendation\n\n### Priority 1: Gate A — North Entrance\n**Need:** 4 additional volunteers for crowd management\n**Nearest Available:** Team Alpha (42m, 4 members)\n**Action:** Manual ticket check + crowd guidance to Gate F\n\n### Priority 2: Gate E → Gate F Reroute\n**Need:** 3 volunteers for wayfinding assistance\n**Nearest Available:** Team Echo (30m, 4 members)\n**Action:** Guide Gate E ticket holders to Gate F/D\n\n### Priority 3: Section 101 Medical\n**Need:** 1 wheelchair-equipped volunteer\n**Nearest Available:** Team Bravo (55m, 3 members)\n**Action:** Escort elderly fan to Medical Center\n\n### Current Deployment\n- **Deployed:** 26/35 (74%)\n- **Available:** 3 teams (13 members)\n- **On-Task:** 2 teams (9 members)\n\n*Based on real-time positioning and incident priority scoring*`,

  'What is causing delays at the north entrance?': `## North Entrance Delay Analysis\n\n### Primary Cause: Turnstile Scanner Malfunction\n- **Scanner 2 of 3** at Gate A is non-responsive since 19:38\n- Throughput reduced from ~180 fans/min to ~110 fans/min\n- Current queue has accumulated **~320 fans** with a **12 minute wait**\n\n### Contributing Factors\n1. **High arrival volume** — Pre-match peak hour (19:30-20:00)\n2. **Gate E closure** — Redirected ~800 fans to North/West gates\n3. **Food Court A proximity** — Fans queuing for food are blocking corridor flow\n\n### Recommended Actions\n1. ⚡ **Immediate**: Deploy Team Alpha for manual ticket checks\n2. 📢 **Redirect**: Push fans to Gate B (4 min wait) and Gate F (6 min wait)\n3. 🔧 **Repair**: Maintenance ETA for scanner: 8 minutes\n\n*Sources: CCTV N-4, Turnstile API, Kafka Event Stream*`,
};
