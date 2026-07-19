import { describe, it, expect } from 'vitest';
import {
  transportOptions, carbonComparison, sustainabilityMetrics, sustainabilityAlerts
} from '../data/transportSchedule.js';

describe('transportSchedule data module', () => {
  describe('transportOptions', () => {
    it('should be a non-empty array', () => {
      expect(Array.isArray(transportOptions)).toBe(true);
      expect(transportOptions.length).toBeGreaterThan(0);
    });

    it('each option should have required fields', () => {
      transportOptions.forEach((opt) => {
        expect(opt).toHaveProperty('id');
        expect(opt).toHaveProperty('name');
        expect(opt).toHaveProperty('mode');    // actual field is 'mode'
        expect(opt).toHaveProperty('co2Kg');   // actual field is 'co2Kg'
      });
    });

    it('co2Kg values should be non-negative numbers', () => {
      transportOptions.forEach((opt) => {
        expect(typeof opt.co2Kg).toBe('number');
        expect(opt.co2Kg).toBeGreaterThanOrEqual(0);
      });
    });

    it('should include at least one green/low-emission option (co2Kg < 1)', () => {
      const lowEmission = transportOptions.filter((opt) => opt.co2Kg < 1);
      expect(lowEmission.length).toBeGreaterThan(0);
    });

    it('should have valid mode types', () => {
      transportOptions.forEach((opt) => {
        expect(typeof opt.mode).toBe('string');
        expect(opt.mode.length).toBeGreaterThan(0);
      });
    });

    it('should include rail mode', () => {
      const railOpts = transportOptions.filter(opt => opt.mode === 'rail');
      expect(railOpts.length).toBeGreaterThan(0);
    });
  });

  describe('carbonComparison', () => {
    it('should be a non-empty array', () => {
      expect(Array.isArray(carbonComparison)).toBe(true);
      expect(carbonComparison.length).toBeGreaterThan(0);
    });

    it('each entry should have mode and co2 fields', () => {
      carbonComparison.forEach((entry) => {
        expect(entry).toHaveProperty('mode');  // actual field is 'mode'
        expect(entry).toHaveProperty('co2');   // actual field is 'co2'
        expect(typeof entry.co2).toBe('number');
      });
    });

    it('co2 values should be non-negative', () => {
      carbonComparison.forEach((entry) => {
        expect(entry.co2).toBeGreaterThanOrEqual(0);
      });
    });
  });

  describe('sustainabilityMetrics', () => {
    it('should be a non-empty array', () => {
      expect(Array.isArray(sustainabilityMetrics)).toBe(true);
      expect(sustainabilityMetrics.length).toBeGreaterThan(0);
    });

    it('each metric entry should have time and numeric values', () => {
      sustainabilityMetrics.forEach((m) => {
        expect(m).toHaveProperty('time');
        expect(m).toHaveProperty('waste');
        expect(m).toHaveProperty('recycled');
        expect(typeof m.waste).toBe('number');
        expect(typeof m.recycled).toBe('number');
      });
    });

    it('recycled should not exceed waste', () => {
      sustainabilityMetrics.forEach((m) => {
        expect(m.recycled).toBeLessThanOrEqual(m.waste);
      });
    });
  });

  describe('sustainabilityAlerts', () => {
    it('should be a non-empty array', () => {
      expect(Array.isArray(sustainabilityAlerts)).toBe(true);
      expect(sustainabilityAlerts.length).toBeGreaterThan(0);
    });

    it('each alert should have message and priority', () => {
      sustainabilityAlerts.forEach((alert) => {
        expect(alert).toHaveProperty('message');
        expect(alert).toHaveProperty('priority');
        expect(alert.message.length).toBeGreaterThan(0);
      });
    });

    it('should have at least one high-priority alert', () => {
      const high = sustainabilityAlerts.filter(a => a.priority === 'high');
      expect(high.length).toBeGreaterThan(0);
    });
  });
});
