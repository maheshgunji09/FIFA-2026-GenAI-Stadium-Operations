import { describe, it, expect } from 'vitest';
import { parseMarkdown } from '../components/ChatAssistant.jsx';

describe('parseMarkdown utility', () => {
  it('should convert **bold** to <strong> tags', () => {
    const result = parseMarkdown('Hello **World**');
    expect(result).toContain('<strong>World</strong>');
  });

  it('should handle plain text without modification', () => {
    const result = parseMarkdown('Hello World');
    expect(result).toContain('Hello World');
  });

  it('should convert markdown list items to <ul><li>', () => {
    const result = parseMarkdown('- Item One\n- Item Two');
    expect(result).toContain('<ul>');
    expect(result).toContain('<li>');
    expect(result).toContain('Item One');
    expect(result).toContain('Item Two');
  });

  it('should convert numbered list to <ol><li>', () => {
    const result = parseMarkdown('1. First\n2. Second');
    expect(result).toContain('<ol>');
    expect(result).toContain('<li>');
    expect(result).toContain('First');
  });

  it('should convert markdown table to <table>', () => {
    const md = '| Name | Status |\n|------|--------|\n| Gate A | Open |';
    const result = parseMarkdown(md);
    expect(result).toContain('<table>');
    expect(result).toContain('<th>');
    expect(result).toContain('Gate A');
    expect(result).toContain('Open');
  });

  it('should sanitize script tags (XSS prevention)', () => {
    const result = parseMarkdown('<script>alert("xss")</script>');
    expect(result).not.toContain('<script>');
    expect(result).not.toContain('alert');
  });

  it('should sanitize onerror attributes (XSS prevention)', () => {
    const result = parseMarkdown('<img onerror="alert(1)" src="x">');
    expect(result).not.toContain('onerror');
  });

  it('should handle empty string gracefully', () => {
    const result = parseMarkdown('');
    expect(typeof result).toBe('string');
  });

  it('should handle multiple bold markers', () => {
    const result = parseMarkdown('**A** and **B**');
    expect(result).toContain('<strong>A</strong>');
    expect(result).toContain('<strong>B</strong>');
  });

  it('should handle newlines (empty lines become breaks)', () => {
    const result = parseMarkdown('Line one\n\nLine two');
    // Empty lines between content produce br tags or paragraph breaks
    expect(result.includes('<br') || result.includes('<p')).toBe(true);
  });
});
