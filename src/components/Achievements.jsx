import React from 'react';
import { Award, Brain, GraduationCap, Cpu } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    { title: 'Infosys Springboard', platform: 'Professional Certification', detail: 'Professional Certification Course — completed.', icon: <Award size={24} />, badgeColor: 'linear-gradient(135deg, #F9D066 0%, #D29A44 100%)', textColor: '#D29A44', shadow: 'rgba(210, 154, 68, 0.2)' },
    { title: 'AI: Concepts & Technologies', platform: 'SWAYAM (NPTEL)', detail: 'Artificial Intelligence: Concepts and Technologies — in progress.', icon: <Brain size={24} />, badgeColor: 'linear-gradient(135deg, #F4A3B3 0%, #DE6E86 100%)', textColor: '#DE6E86', shadow: 'rgba(222, 110, 134, 0.2)' },
    { title: 'National Workshop', platform: 'UGC Sponsored · IIC', detail: '"Open Online Resource and Technologies for Scholarly Information", Gobi Arts & Science College (11.02.2023).', icon: <GraduationCap size={24} />, badgeColor: 'linear-gradient(135deg, #8FB5A3 0%, #5F7A6E 100%)', textColor: '#5F7A6E', shadow: 'rgba(95, 122, 110, 0.2)' },
    { title: 'Earthquake Detector', platform: 'Science Expo 2024', detail: 'Project presented at Science Expo 2024, conducted by IIC, Gobi Arts & Science College (4–16 Jan 2024).', icon: <Cpu size={24} />, badgeColor: 'linear-gradient(135deg, #6C86A3 0%, #2D3E50 100%)', textColor: '#2D3E50', shadow: 'rgba(45, 62, 80, 0.2)' },
  ];

  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Achievements</span>
          <h2 className="section-title">Certifications &amp; Learning</h2>
          <p className="section-desc">
            Courses, workshops and events that keep me learning beyond the classroom.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            marginTop: '40px',
          }}
        >
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className="glass-card achievement-card"
              style={{
                padding: '36px 24px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              }}
            >
              {/* Medal Ring Graphic */}
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: 'var(--radius-full)',
                  background: ach.badgeColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  boxShadow: `0 8px 24px ${ach.shadow}`,
                  marginBottom: '8px',
                  position: 'relative',
                  zIndex: 2,
                }}
                className="medal-icon-container"
              >
                {ach.icon}
              </div>

              <div style={{ position: 'relative', zIndex: 2 }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    marginBottom: '4px',
                  }}
                >
                  {ach.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: ach.textColor,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '12px',
                  }}
                >
                  {ach.platform}
                </p>
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                  }}
                >
                  {ach.detail}
                </p>
              </div>

              {/* Decorative radial background flare */}
              <div
                style={{
                  position: 'absolute',
                  width: '120px',
                  height: '120px',
                  borderRadius: 'var(--radius-full)',
                  background: `radial-gradient(circle, ${ach.shadow} 0%, transparent 70%)`,
                  bottom: '-30px',
                  right: '-30px',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .achievement-card:hover {
          transform: translateY(-5px);
          border-color: var(--border-hover);
        }
        .achievement-card:hover .medal-icon-container {
          transform: scale(1.08) rotate(5deg);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15) !important;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>
    </section>
  );
}
