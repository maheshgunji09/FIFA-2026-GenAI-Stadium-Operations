import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { getResponse, suggestedQuestions, defaultResponse } from '../data/chatResponses.js';
import './ChatAssistant.css';

/**
 * Parse a simplified markdown string into HTML.
 * Supports: **bold**, \n, markdown tables, and - list items.
 */
function parseMarkdown(text) {
  // Split into lines
  const lines = text.split('\\n').flatMap((l) => l.split('\n'));

  let html = '';
  let inTable = false;
  let inList = false;
  let isFirstTableRow = true;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Table separator row (|---|---|)
    if (/^\|[\s\-:|]+\|$/.test(line)) {
      continue;
    }

    // Table row
    if (line.startsWith('|') && line.endsWith('|')) {
      if (inList) { html += '</ul>'; inList = false; }
      const cells = line
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());

      if (!inTable) {
        html += '<table>';
        inTable = true;
        isFirstTableRow = true;
      }

      if (isFirstTableRow) {
        html += '<thead><tr>' + cells.map((c) => `<th>${boldify(c)}</th>`).join('') + '</tr></thead><tbody>';
        isFirstTableRow = false;
      } else {
        html += '<tr>' + cells.map((c) => `<td>${boldify(c)}</td>`).join('') + '</tr>';
      }
      continue;
    }

    // Close table if open
    if (inTable) {
      html += '</tbody></table>';
      inTable = false;
    }

    // List item (- or numbered)
    if (/^[-•]\s/.test(line)) {
      if (!inList) { html += '<ul>'; inList = true; }
      html += `<li>${boldify(line.replace(/^[-•]\s*/, ''))}</li>`;
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      if (!inList) { html += '<ol>'; inList = true; }
      html += `<li>${boldify(line.replace(/^\d+\.\s*/, ''))}</li>`;
      continue;
    }

    // Close list if open
    if (inList) {
      html += '</ul>';
      inList = false;
    }

    // Empty line → break
    if (line === '') {
      html += '<br/>';
      continue;
    }

    // Regular line
    html += `<p style="margin:2px 0">${boldify(line)}</p>`;
  }

  if (inTable) html += '</tbody></table>';
  if (inList) html += '</ul>';

  return html;
}

function boldify(str) {
  return str.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

export default function ChatAssistant() {
  const [messages, setMessages] = useState([
    { id: 'welcome', role: 'ai', text: defaultResponse.text },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    const userText = text || input.trim();
    if (!userText) return;

    const userMsg = { id: Date.now(), role: 'user', text: userText };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(userText);
      const aiMsg = { id: Date.now() + 1, role: 'ai', text: response.text };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-assistant">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-avatar">🤖</div>
        <div className="chat-header-info">
          <h3>StadiumAI Assistant</h3>
          <span>Online — FIFA World Cup 2026</span>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-message ${msg.role}`}>
            <div className="chat-msg-avatar">
              {msg.role === 'ai' ? '🤖' : '👤'}
            </div>
            <div
              className="chat-bubble"
              dangerouslySetInnerHTML={{ __html: parseMarkdown(msg.text) }}
            />
          </div>
        ))}

        {isTyping && (
          <div className="typing-indicator">
            <div className="chat-msg-avatar" style={{
              width: 28,
              height: 28,
              borderRadius: 'var(--radius-sm)',
              background: 'var(--gradient-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
            }}>
              🤖
            </div>
            <div className="typing-dots">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested questions */}
      <div className="chat-suggestions">
        {suggestedQuestions.map((q) => (
          <button
            key={q}
            className="chat-suggestion-chip"
            onClick={() => handleSend(q)}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="chat-input-area">
        <input
          ref={inputRef}
          type="text"
          className="chat-input"
          placeholder="Ask about your seat, food, transport..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="chat-send-btn" onClick={() => handleSend()}>
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
