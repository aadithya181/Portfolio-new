import React, { useState, useEffect } from 'react';
import './InteractiveShowcase.css';

const LOGS = [
  '⚡ [SYSTEM]: Initializing Zoho Creator Application Engine...',
  '🔄 [DELUGE]: Executing workflow: ON_RECORD_CREATE(Volunteer_Attendance)...',
  '🔐 [SECURITY]: Triggering SMS OTP Verification API via Turn.io Webhook...',
  '✅ [AUTH]: OTP Verified successfully for Volunteer ID #VOL-9402.',
  '📊 [DATABASE]: Syncing record to Airtable workspace base: "Program_Logs_2026"...',
  '🚀 [STATUS]: HTTP 200 OK — Execution completed in 42ms.',
];

export const InteractiveShowcase: React.FC = () => {
  const [tab, setTab] = useState<'terminal' | 'pipeline' | 'matrix' | 'analytics'>('terminal');
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % LOGS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section showcase-section">
      <div className="container">
        <div className="reveal">
          <span className="s-label">Interactive System Showcase</span>
          <h2 className="s-title">Live Application &amp; Workflow Demos</h2>
          <p className="s-sub">
            Real-time simulated animated visualizers showing how application logic, API pipelines, and automated workflows execute.
          </p>
        </div>

        {/* Showcase Box */}
        <div className="showcase-box card-animated-border reveal delay-1">
          {/* Navigation Tabs */}
          <div className="showcase-tabs">
            <button
              className={`sc-tab${tab === 'terminal' ? ' active' : ''}`}
              onClick={() => setTab('terminal')}
            >
              💻 Terminal Execution GIF
            </button>
            <button
              className={`sc-tab${tab === 'pipeline' ? ' active' : ''}`}
              onClick={() => setTab('pipeline')}
            >
              ⚡ Automation Workflow GIF
            </button>
            <button
              className={`sc-tab${tab === 'matrix' ? ' active' : ''}`}
              onClick={() => setTab('matrix')}
            >
              🌐 API Data Hub GIF
            </button>
            <button
              className={`sc-tab${tab === 'analytics' ? ' active' : ''}`}
              onClick={() => setTab('analytics')}
            >
              📊 Live Metrics Matrix GIF
            </button>
          </div>

          {/* Tab Content */}
          <div className="showcase-body">
            {tab === 'terminal' && (
              <div className="sc-demo sc-terminal">
                <div className="term-bar">
                  <span className="term-dot r" /><span className="term-dot y" /><span className="term-dot g" />
                  <span className="term-title">deluge-executor@zoho-creator:~/scripts$</span>
                </div>
                <div className="term-content">
                  <div className="term-line prompt">&gt; deluge.execute_workflow("Attendance_OTP_Verify")</div>
                  {LOGS.slice(0, logIndex + 1).map((log, i) => (
                    <div key={i} className="term-line log">
                      {log}
                    </div>
                  ))}
                  <div className="term-line cursor-line">
                    <span className="term-prompt">&gt;</span> <span className="term-blink-block" />
                  </div>
                </div>
              </div>
            )}

            {tab === 'pipeline' && (
              <div className="sc-demo sc-pipeline">
                <div className="pipe-nodes">
                  <div className="pipe-node active-node">
                    <span className="node-icon">📝</span>
                    <span className="node-lbl">Form Submit</span>
                    <span className="node-status">TRIGGERED</span>
                  </div>

                  <div className="pipe-connector">
                    <div className="pipe-pulse" />
                  </div>

                  <div className="pipe-node active-node">
                    <span className="node-icon">⚙️</span>
                    <span className="node-lbl">Deluge Logic</span>
                    <span className="node-status">EXECUTING</span>
                  </div>

                  <div className="pipe-connector">
                    <div className="pipe-pulse delay-pulse" />
                  </div>

                  <div className="pipe-node active-node">
                    <span className="node-icon">🔐</span>
                    <span className="node-lbl">OTP Verification</span>
                    <span className="node-status">VERIFIED</span>
                  </div>

                  <div className="pipe-connector">
                    <div className="pipe-pulse" />
                  </div>

                  <div className="pipe-node active-node">
                    <span className="node-icon">💬</span>
                    <span className="node-lbl">WhatsApp Dispatch</span>
                    <span className="node-status">SENT ✓</span>
                  </div>
                </div>
              </div>
            )}

            {tab === 'matrix' && (
              <div className="sc-demo sc-matrix">
                <div className="matrix-hub">
                  <div className="matrix-center">
                    <div className="center-orb">CREATOR</div>
                    <div className="orbit-ring ring-1" />
                    <div className="orbit-ring ring-2" />
                    <div className="orb-packet op1" />
                    <div className="orb-packet op2" />
                    <div className="orb-packet op3" />
                  </div>

                  <div className="matrix-satellites">
                    <div className="sat-card"><span className="sat-icon">📊</span> Airtable Sync (Live)</div>
                    <div className="sat-card"><span className="sat-icon">💬</span> Turn.io WhatsApp API</div>
                    <div className="sat-card"><span className="sat-icon">💳</span> Razorpay Banking API</div>
                    <div className="sat-card"><span className="sat-icon">📅</span> Google Calendar Sync</div>
                  </div>
                </div>
              </div>
            )}

            {tab === 'analytics' && (
              <div className="sc-demo sc-analytics">
                <div className="an-grid">
                  <div className="an-card">
                    <div className="an-title">System Execution Speed</div>
                    <div className="an-val text-blue">42 ms <span className="an-tag">FAST</span></div>
                    <div className="an-wave-row">
                      {[40, 70, 50, 90, 60, 100, 80, 45, 85].map((h, i) => (
                        <div key={i} className="an-wave-bar" style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }} />
                      ))}
                    </div>
                  </div>

                  <div className="an-card">
                    <div className="an-title">API Success Rate</div>
                    <div className="an-val text-green">99.98% <span className="an-tag tag-green">STABLE</span></div>
                    <div className="an-ring-gauge">
                      <div className="ring-fill" />
                      <span className="ring-txt">HEALTHY</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
