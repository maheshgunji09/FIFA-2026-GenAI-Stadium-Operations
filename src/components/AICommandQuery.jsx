import { useState } from 'react';
import { Bot, Send, Sparkles } from 'lucide-react';
import { aiCommandResponses } from '../data/simulatedFeed.js';
import './AICommandQuery.css';

const suggestions = Object.keys(aiCommandResponses);

/* Simple markdown-to-JSX parser */
function renderMarkdown(md) {
  // Normalize escaped newlines
  const text = md.replace(/\\n/g, '\n');
  const lines = text.split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip empty lines
    if (!line.trim()) { i++; continue; }

    // Heading ##
    if (line.startsWith('### ')) {
      elements.push(<h3 key={i}>{parseBold(line.slice(4))}</h3>);
      i++; continue;
    }
    if (line.startsWith('## ')) {
      elements.push(<h2 key={i}>{parseBold(line.slice(3))}</h2>);
      i++; continue;
    }

    // Table
    if (line.includes('|') && lines[i + 1]?.includes('---')) {
      const headers = line.split('|').map(h => h.trim()).filter(Boolean);
      i += 2; // skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].includes('|')) {
        const cells = lines[i].split('|').map(c => c.trim()).filter(Boolean);
        rows.push(cells);
        i++;
      }
      elements.push(
        <table key={`table-${i}`}>
          <thead>
            <tr>{headers.map((h, hi) => <th key={hi}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => <td key={ci}>{parseBold(cell)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ''));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`}>
          {items.map((item, ii) => <li key={ii}>{parseBold(item)}</li>)}
        </ol>
      );
      continue;
    }

    // Unordered list
    if (line.startsWith('- ')) {
      const items = [];
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`}>
          {items.map((item, ii) => <li key={ii}>{parseBold(item)}</li>)}
        </ul>
      );
      continue;
    }

    // Paragraph
    elements.push(<p key={i}>{parseBold(line)}</p>);
    i++;
  }

  return elements;
}

function parseBold(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    // Italic
    const italicParts = part.split(/(\*[^*]+\*)/g);
    if (italicParts.length > 1) {
      return italicParts.map((ip, j) => {
        if (ip.startsWith('*') && ip.endsWith('*') && !ip.startsWith('**')) {
          return <em key={`${i}-${j}`}>{ip.slice(1, -1)}</em>;
        }
        return ip;
      });
    }
    return part;
  });
}

export default function AICommandQuery() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState(null);
  const [isThinking, setIsThinking] = useState(false);

  const handleSubmit = (q) => {
    const input = q || query;
    if (!input.trim()) return;

    setIsThinking(true);
    setResponse(null);
    setQuery(input);

    setTimeout(() => {
      const answer = aiCommandResponses[input] ||
        aiCommandResponses[Object.keys(aiCommandResponses).find(
          k => k.toLowerCase().includes(input.toLowerCase().split(' ').slice(0, 3).join(' '))
        )] ||
        `## No Match Found\n\nI couldn't find a specific answer for that query. Try one of the suggested questions below.\n\n*StadiumAI is analyzing real-time data from 47 sensor nodes.*`;

      setResponse(answer);
      setIsThinking(false);
    }, 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="ai-command">
      <div className="ai-command__header">
        <div className="ai-command__icon">
          <Bot size={20} />
        </div>
        <h3 className="ai-command__title">AI Command</h3>
      </div>

      <div className="ai-command__bar">
        <div className="ai-command__input-wrapper">
          <Bot size={18} className="ai-command__input-icon" />
          <input
            type="text"
            className="ai-command__input"
            placeholder="Ask StadiumAI..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="ai-command__submit"
            onClick={() => handleSubmit()}
            disabled={!query.trim() || isThinking}
          >
            <Send size={14} />
          </button>
        </div>
      </div>

      <div className="ai-command__suggestions">
        {suggestions.map((s, i) => (
          <button
            key={i}
            className="ai-command__chip"
            onClick={() => handleSubmit(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {isThinking && (
        <div className="ai-command__thinking">
          <Sparkles size={16} />
          StadiumAI is thinking
          <div className="ai-command__thinking-dots">
            <span className="ai-command__thinking-dot" />
            <span className="ai-command__thinking-dot" />
            <span className="ai-command__thinking-dot" />
          </div>
        </div>
      )}

      {response && !isThinking && (
        <div className="ai-command__response">
          <div className="ai-command__response-header">
            <Sparkles size={12} />
            StadiumAI Response
          </div>
          <div className="ai-response-md">
            {renderMarkdown(response)}
          </div>
        </div>
      )}
    </div>
  );
}
