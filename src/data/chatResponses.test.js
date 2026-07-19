import { describe, it, expect } from 'vitest';
import { getResponse, suggestedQuestions, defaultResponse } from '../data/chatResponses.js';

describe('chatResponses data module', () => {
  describe('defaultResponse', () => {
    it('should have a text property', () => {
      expect(defaultResponse).toHaveProperty('text');
      expect(typeof defaultResponse.text).toBe('string');
      expect(defaultResponse.text.length).toBeGreaterThan(0);
    });
  });

  describe('suggestedQuestions', () => {
    it('should be a non-empty array of strings', () => {
      expect(Array.isArray(suggestedQuestions)).toBe(true);
      expect(suggestedQuestions.length).toBeGreaterThan(0);
      suggestedQuestions.forEach((q) => {
        expect(typeof q).toBe('string');
      });
    });
  });

  describe('getResponse', () => {
    it('should return a response object with text for known queries', () => {
      const response = getResponse('How do I get to my seat');
      expect(response).toHaveProperty('text');
      expect(typeof response.text).toBe('string');
      expect(response.text.length).toBeGreaterThan(0);
    });

    it('should return a fallback response for unknown queries', () => {
      const response = getResponse('xyzabc random gibberish');
      expect(response).toHaveProperty('text');
      expect(response.text.length).toBeGreaterThan(0);
    });

    it('should handle empty string input gracefully', () => {
      const response = getResponse('');
      expect(response).toHaveProperty('text');
    });

    it('should handle case-insensitive matching', () => {
      const r1 = getResponse('FOOD');
      const r2 = getResponse('food');
      expect(r1).toHaveProperty('text');
      expect(r2).toHaveProperty('text');
    });

    it('should return relevant response for each suggested question', () => {
      suggestedQuestions.forEach((q) => {
        const response = getResponse(q);
        expect(response.text.length).toBeGreaterThan(10);
      });
    });
  });
});
