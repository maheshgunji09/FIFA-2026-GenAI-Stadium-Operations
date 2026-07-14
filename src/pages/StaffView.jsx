import { Users, AlertTriangle, Clock, Leaf } from 'lucide-react';
import MetricCard from '../components/MetricCard.jsx';
import OpsOverview from '../components/OpsOverview.jsx';
import CrowdHeatmap from '../components/CrowdHeatmap.jsx';
import IncidentFeed from '../components/IncidentFeed.jsx';
import AICommandQuery from '../components/AICommandQuery.jsx';
import SustainabilityTracker from '../components/SustainabilityTracker.jsx';
import { kpiData } from '../data/simulatedFeed.js';
import './StaffView.css';

function SectionHeader({ id, title }) {
  return (
    <div className="staff-view__section-header" id={id}>
      <span className="staff-view__section-dot" />
      <span className="staff-view__section-title">{title}</span>
      <span className="staff-view__section-line" />
    </div>
  );
}

export default function StaffView() {
  const capacityPct = ((kpiData.totalFans / kpiData.stadiumCapacity) * 100).toFixed(1);

  return (
    <div className="staff-view">
      {/* KPI Cards */}
      <div className="staff-view__kpi-grid stagger-children">
        <MetricCard
          icon={Users}
          label="Total Fans Inside"
          value={kpiData.totalFans}
          suffix={`/ ${kpiData.stadiumCapacity.toLocaleString()}`}
          trend="up"
          trendValue={`${capacityPct}%`}
          color="primary"
        />
        <MetricCard
          icon={AlertTriangle}
          label="Active Incidents"
          value={kpiData.activeIncidents}
          suffix={`/ ${kpiData.resolvedIncidents} resolved`}
          trend="down"
          trendValue="-2"
          color="danger"
        />
        <MetricCard
          icon={Clock}
          label="Avg Wait Time"
          value={kpiData.avgWaitTime}
          suffix="min"
          trend="up"
          trendValue="+1.2"
          color="warning"
        />
        <MetricCard
          icon={Leaf}
          label="Sustainability Score"
          value={kpiData.sustainabilityScore}
          suffix="/100"
          trend="up"
          trendValue="+3"
          color="success"
        />
      </div>

      {/* Crowd section */}
      <SectionHeader id="crowd" title="Crowd Management" />
      <div className="staff-view__row staff-view__row--crowd">
        <OpsOverview />
        <CrowdHeatmap />
      </div>

      {/* Incidents section */}
      <SectionHeader id="incidents" title="Incident Management" />
      <div className="staff-view__full">
        <IncidentFeed />
      </div>

      {/* AI & Sustainability section */}
      <SectionHeader id="ai" title="AI Command Center" />
      <div className="staff-view__row" id="sustainability">
        <AICommandQuery />
        <SustainabilityTracker />
      </div>
    </div>
  );
}
