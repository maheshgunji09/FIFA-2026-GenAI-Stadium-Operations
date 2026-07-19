import { describe, it, expect } from 'vitest';
import {
  incidents, crowdTimeline, zoneMetrics, kpiData, aiCommandResponses
} from '../data/simulatedFeed.js';

describe('simulatedFeed data module', () => {
  describe('incidents', () => {
    it('should be a non-empty array', () => {
      expect(Array.isArray(incidents)).toBe(true);
      expect(incidents.length).toBeGreaterThan(0);
    });

    it('each incident should have required fields', () => {
      incidents.forEach((inc) => {
        expect(inc).toHaveProperty('id');
        expect(inc).toHaveProperty('severity');
        expect(inc).toHaveProperty('title');
        expect(inc).toHaveProperty('location');
        expect(inc).toHaveProperty('timestamp');
        expect(inc).toHaveProperty('status');
      });
    });

    it('severity should be a valid level', () => {
      const valid = ['critical', 'warning', 'info'];
      incidents.forEach((inc) => {
        expect(valid).toContain(inc.severity);
      });
    });

    it('should have at least one critical incident', () => {
      const critical = incidents.filter(i => i.severity === 'critical');
      expect(critical.length).toBeGreaterThan(0);
    });

    it('each incident should have AI recommendation', () => {
      incidents.forEach((inc) => {
        expect(inc).toHaveProperty('aiRecommendation');
        expect(inc.aiRecommendation.length).toBeGreaterThan(0);
      });
    });
  });

  describe('crowdTimeline', () => {
    it('should be a non-empty array', () => {
      expect(Array.isArray(crowdTimeline)).toBe(true);
      expect(crowdTimeline.length).toBeGreaterThan(0);
    });

    it('each entry should have time and fans count', () => {
      crowdTimeline.forEach((entry) => {
        expect(entry).toHaveProperty('time');
        expect(entry).toHaveProperty('fans');
        expect(typeof entry.fans).toBe('number');
      });
    });

    it('fans count should be non-negative', () => {
      crowdTimeline.forEach((entry) => {
        expect(entry.fans).toBeGreaterThanOrEqual(0);
      });
    });

    it('should show increasing crowd over time', () => {
      const first = crowdTimeline[0].fans;
      const last = crowdTimeline[crowdTimeline.length - 1].fans;
      expect(last).toBeGreaterThan(first);
    });
  });

  describe('zoneMetrics', () => {
    it('should be a non-empty array', () => {
      expect(Array.isArray(zoneMetrics)).toBe(true);
      expect(zoneMetrics.length).toBeGreaterThan(0);
    });

    it('each zone should have zone name and density', () => {
      zoneMetrics.forEach((zone) => {
        expect(zone).toHaveProperty('zone'); // actual field is 'zone' not 'name'
        expect(zone).toHaveProperty('density');
        expect(zone.density).toBeGreaterThanOrEqual(0);
        expect(zone.density).toBeLessThanOrEqual(1);
      });
    });

    it('each zone should have fans count', () => {
      zoneMetrics.forEach((zone) => {
        expect(zone).toHaveProperty('fans');
        expect(zone.fans).toBeGreaterThan(0);
      });
    });

    it('should have at least one high density zone', () => {
      const high = zoneMetrics.filter(z => z.density > 0.7);
      expect(high.length).toBeGreaterThan(0);
    });
  });

  describe('kpiData', () => {
    it('should have required KPI fields', () => {
      expect(kpiData).toHaveProperty('totalFans');
      expect(kpiData).toHaveProperty('stadiumCapacity');
      expect(kpiData).toHaveProperty('activeIncidents');
      expect(kpiData).toHaveProperty('avgWaitTime');
    });

    it('totalFans should not exceed stadiumCapacity', () => {
      expect(kpiData.totalFans).toBeLessThanOrEqual(kpiData.stadiumCapacity);
    });

    it('numeric values should be positive', () => {
      expect(kpiData.totalFans).toBeGreaterThan(0);
      expect(kpiData.stadiumCapacity).toBeGreaterThan(0);
    });

    it('should have sustainability metrics', () => {
      expect(kpiData).toHaveProperty('wasteRecycled');
      expect(kpiData).toHaveProperty('energyUsage');
      expect(kpiData).toHaveProperty('waterSaved');
    });
  });

  describe('aiCommandResponses', () => {
    it('should be a non-empty object', () => {
      expect(typeof aiCommandResponses).toBe('object');
      expect(Object.keys(aiCommandResponses).length).toBeGreaterThan(0);
    });

    it('each response should be a non-empty string', () => {
      Object.values(aiCommandResponses).forEach((response) => {
        expect(typeof response).toBe('string');
        expect(response.length).toBeGreaterThan(0);
      });
    });

    it('responses should contain markdown formatting', () => {
      Object.values(aiCommandResponses).forEach((response) => {
        // Should use ## headings or ** bold formatting
        const hasMarkdown = response.includes('##') || response.includes('**');
        expect(hasMarkdown).toBe(true);
      });
    });
  });
});
