import React, { useState, useEffect } from 'react';
import { Server, Layout, Cpu, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = [
  { id: 'frontend', label: 'Frontend', icon: <Layout size={16} /> },
  { id: 'backend', label: 'Backend & Database', icon: <Server size={16} /> },
  { id: 'tools', label: 'Languages & Tools', icon: <Cpu size={16} /> },
  { id: 'soft', label: 'Soft Skills', icon: <Users size={16} /> },
];

const skillsData = {
  frontend: [
    { name: 'HTML', badge: 'Internship', usage: 'Page Structure', desc: 'Markup for the Talent Portal and Movie Ticket Booking pages.' },
    { name: 'CSS', badge: 'All Projects', usage: 'Styling & Layout', desc: 'Styling registration, listing and booking screens.' },
    { name: 'JavaScript', badge: 'All Projects', usage: 'Client Logic', desc: 'Search, filtering and the real-time seat selection flow.' },
    { name: 'React JS', badge: 'SmartLeave Pro', usage: 'Interactive Dashboards', desc: 'Role-based dashboards for Employee, Team Leader, Manager and HR.' },
  ],
   backend: [
    { name: 'PHP', badge: 'Internship', usage: 'Server-side Logic', desc: 'Backend for the Talent Portal and the Movie Ticket Booking site.' },
    { name: 'Node.js & Express.js', badge: 'SmartLeave Pro', usage: 'API & Routing', desc: 'Server side of the leave management app, including approval routing.' },
    { name: 'Python', badge: 'Learning', usage: 'Programming', desc: 'Programming language, alongside my AI course on NPTEL.' },
    { name: 'MySQL', badge: 'Internship', usage: 'Relational Data', desc: 'Registration, search and booking data modules.' },
    { name: 'MongoDB', badge: 'SmartLeave Pro', usage: 'Document Data', desc: 'Data storage for the leave management system.' },
  ],
  tools: [
    { name: 'VS Code', badge: 'Daily Use', usage: 'Editor', desc: 'My main code editor for development.' },
    { name: 'MS Office', badge: 'Tool', usage: 'Documentation', desc: 'Documents, sheets and presentations.' },
    { name: 'Debugging & Problem Solving', badge: 'Core', usage: 'Concepts', desc: 'Tracing issues down to the root cause and fixing them cleanly.' },
  ],
  soft: [
    { name: 'Leadership', badge: 'Soft Skill', usage: 'Guiding Teams', desc: 'Comfortable taking charge and guiding teammates.' },
    { name: 'Time Management', badge: 'Soft Skill', usage: 'Delivery', desc: 'Planning work so it gets done on time.' },
    { name: 'Team Work', badge: 'Soft Skill', usage: 'Collaboration', desc: 'Worked in a team during my internship.' },
    { name: 'Multitasking', badge: 'Soft Skill', usage: 'Productivity', desc: 'Handling several tasks at once without losing track.' },
    { name: 'Quick Learner', badge: 'Soft Skill', usage: 'Growth', desc: 'Picks up new tools and frameworks fast.' },
  ],
};

// counts up from 0 to `value` whenever the card mounts (i.e. every tab switch)
function CountUp({ value }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 700;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{n}%</>;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function SkillsDirectory() {
  const [activeTab, setActiveTab] = useState('frontend');
  const activeCategory = categories.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* faint oversized icon watermark, swaps per category */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
          animate={{ opacity: 0.05, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.9, rotate: 8 }}
          transition={{ duration: 0.5 }}
          style={{ position: 'absolute', top: '-40px', right: '-40px', color: 'var(--accent-rust)', pointerEvents: 'none' }}
        >
          {React.cloneElement(activeCategory.icon, { size: 260 })}
        </motion.div>
      </AnimatePresence>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section-header">
          <span className="section-subtitle">Expertise Directory</span>
          <h2 className="section-title">Tools &amp; Technologies</h2>
          <p className="section-desc">
            A comprehensive overview of my technical toolkit, structured by specialization.
          </p>
        </div>

        {/* Tab Headers with sliding pill indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {categories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className="tab-button"
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--accent-rust)' : 'var(--border-color)',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--bg-card)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  overflow: 'hidden',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(var(--accent-rust-rgb), 0.08)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: isActive ? 'var(--accent-rust)' : 'var(--text-secondary)',
                  }}
                >
                  {cat.icon}
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', minHeight: '280px' }}
          >
            {skillsData[activeTab].map((skill) => (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                whileHover={{ y: -6, boxShadow: '0 22px 40px rgba(0,0,0,0.08)' }}
                transition={{ boxShadow: { duration: 0.25 }, y: { duration: 0.25 } }}
                className="glass-card"
                style={{ padding: '28px 24px', textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-primary)' }}>
                      {skill.name}
                    </h3>
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: 'var(--accent-rust)',
                        backgroundColor: 'rgba(var(--accent-rust-rgb), 0.08)',
                        padding: '2px 8px',
                        borderRadius: 'var(--radius-xs)',
                        textAlign: 'right',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {skill.badge}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, color: 'var(--text-light)', marginBottom: '10px' }}>
                    {skill.usage}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{skill.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        .tab-button:hover { border-color: var(--accent-rust) !important; }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>
    </section>
  );
}