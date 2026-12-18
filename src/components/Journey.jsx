import React from 'react';
import { Briefcase, GraduationCap, Languages } from 'lucide-react';

const education = [
  { title: 'MCA', place: 'Gobi Arts & Science College', years: '2025 – 2027', score: '90% (till 2nd Semester)' },
  { title: 'BCA', place: 'Gobi Arts & Science College', years: '2022 – 2025', score: '85%' },
  { title: 'HSC', place: 'Palaniammal Girls Hr Sec School', years: '2021 – 2022', score: '80%' },
  { title: 'SSLC', place: 'Palaniammal Girls Hr Sec School', years: '2019 – 2020', score: '85%' },
];

const iconBox = { width: 40, height: 40, borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-secondary)', color: 'var(--accent-pink)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 };

export default function Journey() {
  return (
    <section id="journey" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">My Journey</span>
          <h2 className="section-title">Experience &amp; Education</h2>
          <p className="section-desc">Where I've worked, and where I've learned.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
          <div className="glass-card" style={{ padding: '32px', textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 20 }}>
              <div style={iconBox}><Briefcase size={18} /></div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1.2rem' }}>Experience</h3>
            </div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '1.05rem', fontWeight: 700 }}>Full Stack Developer Intern</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--accent-pink)', fontWeight: 700, margin: '4px 0 14px' }}>FarBx Innovation Solutions · 3 Months (Completed)</p>
            <ul style={{ paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li>Worked in a team to build a full-stack Talent Portal connecting candidates with job/internship postings and employers.</li>
              <li>Contributed to frontend and backend using HTML, CSS, JavaScript, PHP and MySQL, covering registration, search and database modules.</li>
            </ul>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 28, paddingTop: 20, borderTop: '1px solid var(--border-color)' }}>
              <div style={iconBox}><Languages size={18} /></div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}><strong style={{ color: 'var(--text-primary)' }}>Languages:</strong> Tamil, English</p>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '32px', textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 20 }}>
              <div style={iconBox}><GraduationCap size={18} /></div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1.2rem' }}>Education</h3>
            </div>
            <div style={{ borderLeft: '2px dashed var(--border-hover)', marginLeft: 8, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 22 }}>
              {education.map((e) => (
                <div key={e.title} style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: -29, top: 6, width: 12, height: 12, borderRadius: '50%', backgroundColor: 'var(--accent-pink)' }} />
                  <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1.02rem' }}>{e.title} <span style={{ fontWeight: 500, color: 'var(--text-light)', fontSize: '0.85rem' }}>· {e.years}</span></h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{e.place}</p>
                  <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-sage)' }}>{e.score}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
