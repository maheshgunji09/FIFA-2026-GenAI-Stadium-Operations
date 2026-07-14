import { BarChart3, TrendingUp } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { crowdTimeline, kpiData } from '../data/simulatedFeed.js';
import './OpsOverview.css';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="ops-tooltip">
      <div className="ops-tooltip__label">{label}</div>
      {payload.map((entry, i) => (
        <div className="ops-tooltip__row" key={i}>
          <span className="ops-tooltip__dot" style={{ background: entry.color }} />
          <span className="ops-tooltip__value">
            {entry.value.toLocaleString()}
          </span>
          <span className="ops-tooltip__unit">
            {entry.dataKey === 'fans' ? 'fans' : 'fans/min'}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function OpsOverview() {
  const capacityPct = ((kpiData.totalFans / kpiData.stadiumCapacity) * 100).toFixed(1);

  return (
    <div className="ops-overview">
      <div className="ops-overview__header">
        <div className="ops-overview__title-group">
          <div className="ops-overview__icon">
            <BarChart3 size={20} />
          </div>
          <h3 className="ops-overview__title">Crowd Entry Timeline</h3>
        </div>
        <div className="ops-overview__live-badge">
          <span className="ops-overview__live-dot" />
          Live
        </div>
      </div>

      <div className="ops-overview__stats">
        <div className="ops-stat">
          <div className="ops-stat__value ops-stat__value--blue">
            {kpiData.totalFans.toLocaleString()}
          </div>
          <div className="ops-stat__label">Total Fans</div>
        </div>
        <div className="ops-stat">
          <div className="ops-stat__value ops-stat__value--green">
            {kpiData.entryRatePerMin}
          </div>
          <div className="ops-stat__label">Entry Rate / min</div>
        </div>
        <div className="ops-stat">
          <div className="ops-stat__value ops-stat__value--amber">
            {kpiData.avgWaitTime}
          </div>
          <div className="ops-stat__label">Avg Wait (min)</div>
        </div>
      </div>

      <div className="ops-overview__capacity">
        <div className="capacity-bar__header">
          <span className="capacity-bar__label">Stadium Capacity</span>
          <span className="capacity-bar__percent">{capacityPct}%</span>
        </div>
        <div className="capacity-bar__track">
          <div
            className="capacity-bar__fill"
            style={{ width: `${capacityPct}%` }}
          />
        </div>
      </div>

      <div className="ops-overview__chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={crowdTimeline} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="fanGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="fanStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#64748b', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="fans"
              stroke="url(#fanStroke)"
              strokeWidth={2.5}
              fill="url(#fanGradient)"
              animationDuration={1200}
              animationEasing="ease-out"
              dot={{ fill: '#3b82f6', strokeWidth: 0, r: 3 }}
              activeDot={{
                fill: '#3b82f6',
                stroke: 'rgba(59,130,246,0.4)',
                strokeWidth: 6,
                r: 5,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
