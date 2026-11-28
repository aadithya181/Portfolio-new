import React, { useState, useRef, useEffect } from 'react';
import { personalInfo } from '../../data/portfolioData';
import './PortfolioChatbot.css';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  action?: {
    label: string;
    type: 'scroll' | 'download' | 'email';
    target: string;
  };
}

const QUICK_QUESTIONS = [
  '💼 Core Skills & Tech',
  '🚀 Top Projects Built',
  '⚡ Zoho & Deluge Experience',
  '📞 How to Contact',
  '📄 Download Resume',
];

const BOT_KNOWLEDGE = [
  {
    keywords: ['skill', 'tech', 'stack', 'know', 'language', 'framework', 'react', 'js'],
    response: "Aadithya specializes in Web Application Development & Low-Code Automations! His core stack includes Zoho Creator, Deluge Scripting, JavaScript (React.js), HTML5/CSS3, REST APIs, Git, and workflow automation systems.",
    action: { label: "View Skills Section ↓", type: "scroll", target: "skills" }
  },
  {
    keywords: ['project', 'built', 'work', 'volunteer', 'student', 'corporate', 'booking', 'integration', 'hub'],
    response: "Aadithya has built 4 key enterprise web applications:\n1. 🤝 Volunteer Management System\n2. 🎓 Student Management System\n3. 🏢 Corporate Booking System\n4. 🔌 Third-Party & Integration Hub (Airtable, WhatsApp, Zoho CRM)",
    action: { label: "Explore Projects ↓", type: "scroll", target: "projects" }
  },
  {
    keywords: ['zoho', 'creator', 'deluge', 'low code', 'automation'],
    response: "Aadithya is a Zoho Creator & Deluge Scripting expert with 2+ years building enterprise applications, custom workflow scripts, record management systems, and automated email/SMS dispatchers at Team Everest.",
    action: { label: "View Experience ↓", type: "scroll", target: "experience" }
  },
  {
    keywords: ['contact', 'email', 'reach', 'hire', 'mail', 'phone', 'location', 'place', 'chennai'],
    response: `You can reach Aadithya directly at ${personalInfo.email}. He is based in Chennai, Tamil Nadu, India, and open to full-time web developer & application specialist roles!`,
    action: { label: "Send Email ✉️", type: "email", target: personalInfo.email }
  },
  {
    keywords: ['resume', 'cv', 'download', 'pdf', 'hire'],
    response: "You can download Aadithya's updated resume directly as a PDF document!",
    action: { label: "Download Resume PDF ↓", type: "download", target: personalInfo.resumeUrl }
  },
  {
    keywords: ['experience', 'year', 'work', 'team everest', 'job', 'company'],
    response: "Aadithya has 2+ years of full-time professional software development experience at Team Everest, managing the full development lifecycle for operational tools and web business applications.",
    action: { label: "View Timeline ↓", type: "scroll", target: "experience" }
  },
  {
    keywords: ['hi', 'hello', 'hey', 'start', 'greet'],
    response: `Hello! 👋 I am Aadithya's AI Portfolio Assistant. How can I help you today? Ask me about his projects, technical skills, Zoho Creator expertise, or contact details!`,
  }
];

export const PortfolioChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Hi there! 👋 I'm Aadithya's AI Assistant. Ask me anything about his skills, 2+ years experience, or top projects!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, isTyping]);

  const handleSend = async (userText: string) => {
    const trimmed = userText.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const recentHistory = messages.slice(-8);
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const lower = trimmed.toLowerCase();
    const matched = BOT_KNOWLEDGE.find(item =>
      item.keywords.some(kw => lower.includes(kw))
    );

    let botText = '';
    let botAction = matched?.action;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: recentHistory.map(m => ({ sender: m.sender, text: m.text })),
        }),
      });

      const rawText = await res.text();
      let data: { reply?: string; error?: string; message?: string } = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(`HTTP ${res.status}: Backend returned non-JSON response`);
      }

      if (!res.ok || !data.reply) {
        throw new Error(data.message || data.error || `HTTP ${res.status}`);
      }
      botText = data.reply;
    } catch (err: any) {
      console.warn('AI chat fallback:', err);
      botText = matched
        ? matched.response
        : `AI service unavailable (${err?.message || 'connection error'}). Meanwhile, ask me about Aadithya's Zoho Creator work, React projects, skills, or resume!`;
    } finally {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        action: botAction as Message['action'],
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }
  };

  const handleActionClick = (action: NonNullable<Message['action']>) => {
    if (action.type === 'scroll') {
      document.getElementById(action.target)?.scrollIntoView({ behavior: 'smooth' });
    } else if (action.type === 'download') {
      const link = document.createElement('a');
      link.href = action.target;
      link.download = 'Aadithya_R_Resume.pdf';
      link.click();
    } else if (action.type === 'email') {
      window.location.href = `mailto:${action.target}`;
    }
  };

  return (
    <div className="chatbot-wrapper">
      {/* Floating Toggle Button */}
      <button
        className={`chatbot-toggle-btn ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Assistant Chat"
      >
        <span className="chatbot-icon">{isOpen ? '❌' : '🤖'}</span>
        {!isOpen && <span className="chatbot-badge">AI Chat</span>}
      </button>

      {/* Chat Drawer Window */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-title">
              <span className="bot-avatar-emoji">🤖</span>
              <div>
                <h4>Aadithya's AI Assistant</h4>
                <span className="bot-status"><span className="status-dot" /> Online &amp; Ready</span>
              </div>
            </div>
            <button className="chatbot-close-btn" onClick={() => setIsOpen(false)}>×</button>
          </div>

          {/* Quick Question Chips */}
          <div className="chatbot-chips">
            {QUICK_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                className="chat-chip"
                onClick={() => handleSend(q.replace(/^[^\s]+\s/, ''))}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages Body */}
          <div className="chatbot-body">
            {messages.map(msg => (
              <div key={msg.id} className={`chat-bubble-wrap ${msg.sender}`}>
                <div className="chat-bubble">
                  <div className="msg-text">{msg.text}</div>
                  {msg.action && (
                    <button
                      className="chat-action-btn"
                      onClick={() => handleActionClick(msg.action!)}
                    >
                      {msg.action.label}
                    </button>
                  )}
                  <span className="msg-time">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-bubble-wrap bot">
                <div className="chat-bubble typing">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form
            className="chatbot-footer"
            onSubmit={e => { e.preventDefault(); handleSend(input); }}
          >
            <input
              type="text"
              placeholder="Ask about skills, projects, experience..."
              value={input}
              onChange={e => setInput(e.target.value)}
              className="chat-input"
            />
            <button type="submit" className="chat-send-btn" aria-label="Send message">
              ➔
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
