import React from 'react';
import './ProjectDemoVisual.css';

interface Props { projectId: string; }

export const ProjectDemoVisual: React.FC<Props> = ({ projectId }) => {
  switch (projectId) {
    case 'volunteer-management-system':
      return (
        <div className="demo-visual demo-volunteer">
          <div className="demo-top-bar">
            <span className="demo-dot r" /><span className="demo-dot y" /><span className="demo-dot g" />
            <span className="demo-url">volunteers.system.app/verify</span>
            <span className="demo-live-badge"><span className="live-pulse" /> LIVE DEMO</span>
          </div>

          <div className="demo-body-volunteer">
            <div className="v-scan-box">
              <div className="scan-line" />
              <div className="otp-status">
                <span className="otp-icon">🔒</span>
                <div>
                  <div className="otp-title">OTP Identity Verification</div>
                  <div className="otp-val">CODE: 849201 <span className="badge-ok">VERIFIED ✓</span></div>
                </div>
              </div>
            </div>

            <div className="v-metrics-row">
              <div className="v-metric">
                <span className="v-metric-num">1,248</span>
                <span className="v-metric-lbl">Active Volunteers</span>
              </div>
              <div className="v-metric">
                <span className="v-metric-num text-green">98.4%</span>
                <span className="v-metric-lbl">Verified Check-ins</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'student-management-system':
      return (
        <div className="demo-visual demo-student">
          <div className="demo-top-bar">
            <span className="demo-dot r" /><span className="demo-dot y" /><span className="demo-dot g" />
            <span className="demo-url">edutrack.app/cohorts/progress</span>
            <span className="demo-live-badge"><span className="live-pulse" /> LIVE SYNC</span>
          </div>

          <div className="demo-body-student">
            <div className="student-progress-box">
              <div className="sp-header">
                <span>Cohort Progression (Fall 2026)</span>
                <span className="sp-pct">92.8% Completed</span>
              </div>
              <div className="sp-track">
                <div className="sp-bar" />
              </div>
            </div>

            <div className="student-chart-row">
              {[65, 80, 72, 95, 88].map((val, i) => (
                <div key={i} className="chart-bar-wrap">
                  <div className="chart-bar" style={{ height: `${val}%`, animationDelay: `${i * 0.15}s` }} />
                  <span className="chart-lbl">M{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'corporate-booking-system':
      return (
        <div className="demo-visual demo-corporate">
          <div className="demo-top-bar">
            <span className="demo-dot r" /><span className="demo-dot y" /><span className="demo-dot g" />
            <span className="demo-url">corporate.csr-inbox.com/approvals</span>
            <span className="demo-live-badge"><span className="live-pulse" /> AUTO FLOW</span>
          </div>

          <div className="demo-body-corporate">
            <div className="inbox-item active-anim">
              <div className="inbox-head">
                <span className="req-id">#TR-10234</span>
                <span className="status-badge approved">APPROVED ✓</span>
              </div>
              <div className="req-desc">Global Volunteering Drive — London Team</div>
            </div>

            <div className="inbox-item">
              <div className="inbox-head">
                <span className="req-id">#TR-10235</span>
                <span className="status-badge pending">PENDING REVIEW</span>
              </div>
              <div className="req-desc">CSR Mentorship Booking — 50 Staff</div>
            </div>
          </div>
        </div>
      );

    case 'third-party-integration-hub':
      return (
        <div className="demo-visual demo-hub">
          <div className="demo-top-bar">
            <span className="demo-dot r" /><span className="demo-dot y" /><span className="demo-dot g" />
            <span className="demo-url">hub.integrations.io/nodes</span>
            <span className="demo-live-badge"><span className="live-pulse" /> 99.98% UPTIME</span>
          </div>

          <div className="demo-body-hub">
            <div className="hub-center">
              <div className="hub-core">ZOHO</div>
              <div className="packet p1" />
              <div className="packet p2" />
              <div className="packet p3" />
            </div>

            <div className="node-grid">
              <div className="node-chip">📊 Airtable</div>
              <div className="node-chip">💬 WhatsApp</div>
              <div className="node-chip">💳 Razorpay</div>
              <div className="node-chip">📅 Calendar</div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
