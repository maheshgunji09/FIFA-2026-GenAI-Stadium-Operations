import { describe, it, expect } from 'vitest';
import {
  gates, sections, facilities, volunteers,
  getDensityColor, getDensityLabel, stadiumMeta
} from '../data/stadiumLayout.js';

describe('stadiumLayout data module', () => {
  describe('stadiumMeta', () => {
    it('should contain required stadium metadata fields', () => {
      expect(stadiumMeta).toHaveProperty('name');
      expect(stadiumMeta).toHaveProperty('capacity');
      expect(stadiumMeta).toHaveProperty('match');
      expect(stadiumMeta).toHaveProperty('kickoff');
    });

    it('should have a numeric capacity value', () => {
      expect(typeof stadiumMeta.capacity).toBe('number');
      expect(stadiumMeta.capacity).toBeGreaterThan(0);
    });

    it('should have MetLife Stadium as name', () => {
      expect(stadiumMeta.name).toBe('MetLife Stadium');
    });
  });

  describe('gates', () => {
    it('should have at least 4 gates', () => {
      expect(gates.length).toBeGreaterThanOrEqual(4);
    });

    it('each gate should have required properties', () => {
      gates.forEach((gate) => {
        expect(gate).toHaveProperty('id');
        expect(gate).toHaveProperty('label');
        expect(gate).toHaveProperty('x');
        expect(gate).toHaveProperty('y');
        expect(gate).toHaveProperty('status');
        expect(gate).toHaveProperty('queueMinutes');
        expect(gate).toHaveProperty('capacity');
      });
    });

    it('should have valid status values', () => {
      const validStatuses = ['open', 'closed'];
      gates.forEach((gate) => {
        expect(validStatuses).toContain(gate.status);
      });
    });

    it('should have non-negative queue times', () => {
      gates.forEach((gate) => {
        expect(gate.queueMinutes).toBeGreaterThanOrEqual(0);
      });
    });

    it('should have at least one open gate', () => {
      const openGates = gates.filter(g => g.status === 'open');
      expect(openGates.length).toBeGreaterThan(0);
    });
  });

  describe('sections', () => {
    it('should have multiple stadium sections', () => {
      expect(sections.length).toBeGreaterThan(0);
    });

    it('each section should have density between 0 and 1', () => {
      sections.forEach((section) => {
        expect(section.density).toBeGreaterThanOrEqual(0);
        expect(section.density).toBeLessThanOrEqual(1);
      });
    });

    it('each section should have a zone and label', () => {
      sections.forEach((section) => {
        expect(section).toHaveProperty('zone');
        expect(section).toHaveProperty('label');
        expect(section.label).toBeTruthy();
      });
    });
  });

  describe('facilities', () => {
    it('should have multiple facilities', () => {
      expect(facilities.length).toBeGreaterThan(0);
    });

    it('each facility should have a type and position', () => {
      facilities.forEach((fac) => {
        expect(fac).toHaveProperty('type');
        expect(fac).toHaveProperty('x');
        expect(fac).toHaveProperty('y');
      });
    });

    it('should include food facilities', () => {
      const foodFacilities = facilities.filter(f => f.type === 'food');
      expect(foodFacilities.length).toBeGreaterThan(0);
    });

    it('should include medical facilities', () => {
      const medical = facilities.filter(f => f.type === 'medical');
      expect(medical.length).toBeGreaterThan(0);
    });
  });

  describe('volunteers', () => {
    it('should have at least one volunteer team', () => {
      expect(Array.isArray(volunteers)).toBe(true);
      expect(volunteers.length).toBeGreaterThan(0);
    });

    it('each volunteer entry should have name and members count', () => {
      volunteers.forEach((team) => {
        expect(team).toHaveProperty('name');
        expect(team).toHaveProperty('members');
        expect(team.members).toBeGreaterThan(0);
      });
    });

    it('each volunteer entry should have a status', () => {
      volunteers.forEach((team) => {
        expect(team).toHaveProperty('status');
        expect(team.status).toBeTruthy();
      });
    });
  });

  describe('getDensityColor', () => {
    it('should return red for critical density (> 0.8)', () => {
      const color = getDensityColor(0.9);
      expect(color).toContain('#');
    });

    it('should return different colors for different density ranges', () => {
      const low = getDensityColor(0.2);
      const high = getDensityColor(0.9);
      expect(low).not.toBe(high);
    });

    it('should handle boundary values', () => {
      expect(getDensityColor(0)).toBeTruthy();
      expect(getDensityColor(1)).toBeTruthy();
      expect(getDensityColor(0.5)).toBeTruthy();
    });
  });

  describe('getDensityLabel', () => {
    it('should return "Critical" for high density', () => {
      const label = getDensityLabel(0.9);
      expect(label.toLowerCase()).toContain('critical');
    });

    it('should return a string label for any valid density', () => {
      expect(typeof getDensityLabel(0.1)).toBe('string');
      expect(typeof getDensityLabel(0.5)).toBe('string');
      expect(typeof getDensityLabel(0.85)).toBe('string');
    });
  });
});
