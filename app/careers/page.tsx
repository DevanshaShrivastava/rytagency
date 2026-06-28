import Link from 'next/link';
import { ArrowRight, MapPin, Clock, Briefcase, Heart, Zap, Globe, TrendingUp, DollarSign } from 'lucide-react';

const openRoles = [
  { title: 'Senior Paid Media Manager', dept: 'Performance', location: 'New York / Remote', type: 'Full-time', color: '#FF5C28' },
  { title: 'iGaming SEO Specialist', dept: 'SEO', location: 'London / Remote', type: 'Full-time', color: '#3B82F6' },
  { title: 'Marketing Automation Lead', dept: 'CRM', location: 'Remote', type: 'Full-time', color: '#10B981' },
  { title: 'PPC Account Manager', dept: 'Paid Media', location: 'Dubai / Remote', type: 'Full-time', color: '#8B5CF6' },
  { title: 'Content Marketing Strategist', dept: 'Content', location: 'Remote', type: 'Contract', color: '#F59E0B' },
  { title: 'Analytics & Insights Analyst', dept: 'Data', location: 'New York', type: 'Full-time', color: '#EC4899' },
];

const perks = [
  { icon: DollarSign, title: 'Competitive Pay', desc: 'Top-of-market salaries plus performance bonuses.', color: '#FF5C28' },
  { icon: Globe, title: 'Remote-First', desc: 'Work from anywhere with flexible hours. Offices in 3 cities.', color: '#3B82F6' },
  { icon: TrendingUp, title: 'Career Growth', desc: 'Clear promotion tracks, mentorship, and L&D budget.', color: '#10B981' },
  { icon: Heart, title: 'Health Benefits', desc: 'Comprehensive health, dental, and vision coverage.', color: '#EC4899' },
  { icon: Zap, title: 'Cutting-Edge Tools', desc: 'Access to the best marketing tech stack in the industry.', color: '#8B5CF6' },
  { icon: Briefcase, title: 'Global Clients', desc: 'Work on campaigns for leading global brands.', color: '#F59E0B' },
];

export default function CareersPage() {
  return (
    <main style={{ background: '#fff' }}>

      {/* Hero */}
      <section className="section" style={{ padding: '140px 28px 90px', background: '#F6F7F9', position: 'relative', overflow: 'hidden' }}>
        <div className="bg-dots" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
        <div style={{ position: 'absolute', top: -80, right: -80, width: 480, height: 480, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,92,40,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <span className="tag" style={{ marginBottom: 22, display: 'inline-flex', color: '#10B981', background: 'rgba(16,185,129,0.08)', borderColor: 'rgba(16,185,129,0.25)' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
            We&apos;re Hiring
          </span>
          <h1 className="font-display" style={{ fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 800, color: '#0D1117', marginBottom: 18, lineHeight: 1.07, letterSpacing: '-1.5px' }}>
            Join a Team Obsessed <span className="text-gradient">With Performance</span>
          </h1>
          <p style={{ color: '#4A5568', fontSize: 18, maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.75 }}>
            We're building the world's most performance-obsessed digital marketing agency. Come help us grow.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="#roles" className="btn-primary" style={{ fontSize: 15 }}>View Open Roles <ArrowRight size={15} /></a>
            <Link href="/about" className="btn-outline" style={{ fontSize: 15 }}>About Us</Link>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="section" style={{ padding: '90px 28px', background: '#fff' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <span className="tag" style={{ marginBottom: 18, display: 'inline-flex' }}>Benefits</span>
            <h2 className="font-display" style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', fontWeight: 800, color: '#0D1117' }}>
              Why Work at <span className="text-gradient">RYT AGENCY?</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 22 }}>
            {perks.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className="card" style={{ borderRadius: 18, padding: 26 }}>
                  <div className="icon-box" style={{ background: `${p.color}10`, border: `1px solid ${p.color}20`, marginBottom: 16 }}>
                    <Icon size={20} color={p.color} />
                  </div>
                  <h3 style={{ color: '#0D1117', fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ color: '#4A5568', fontSize: 14, lineHeight: 1.7 }}>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="section" id="roles" style={{ padding: '80px 28px 100px', background: '#F6F7F9' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="tag" style={{ marginBottom: 18, display: 'inline-flex' }}>Open Positions</span>
            <h2 className="font-display" style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', fontWeight: 800, color: '#0D1117' }}>
              Current <span className="text-gradient">Openings</span>
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {openRoles.map((r, i) => (
              <div key={i} className="card" style={{ borderRadius: 16, padding: '22px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: r.color, flexShrink: 0 }} />
                  <div>
                    <div style={{ color: '#0D1117', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{r.title}</div>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#8896AB', fontSize: 13 }}><Briefcase size={12} /> {r.dept}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#8896AB', fontSize: 13 }}><MapPin size={12} /> {r.location}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#8896AB', fontSize: 13 }}><Clock size={12} /> {r.type}</span>
                    </div>
                  </div>
                </div>
                <Link href="/contact" className="btn-outline" style={{ fontSize: 13, padding: '8px 18px' }}>
                  Apply <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48, padding: '32px', background: '#fff', borderRadius: 18, border: '1.5px dashed #E2E6EC' }}>
            <p style={{ color: '#4A5568', fontSize: 16, marginBottom: 16 }}>Don't see your role? We're always looking for talented people.</p>
            <Link href="/contact" className="btn-primary" style={{ fontSize: 14 }}>
              Send Open Application <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
