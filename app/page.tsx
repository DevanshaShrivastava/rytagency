import Link from 'next/link';
import { ArrowRight, TrendingUp, Target, Zap, BarChart2, Globe, Shield, ChevronRight, Star, Play, CheckCircle } from 'lucide-react';
import Partners from '@/components/sections/Partners';
import Stats from '@/components/sections/Stats';

const services = [
  { icon: TrendingUp, title: 'Paid Media', desc: 'Data-driven paid advertising across Google, Meta, TikTok and 20+ platforms.', color: '#FF5C28', tag: 'Most Popular' },
  { icon: Target, title: 'PPC Marketing', desc: 'Strategic Pay-Per-Click campaigns designed to generate quality leads and sales.', color: '#3B82F6' },
  { icon: Zap, title: 'SEO Services', desc: 'Comprehensive technical, on-page and local SEO for dominant organic rankings.', color: '#10B981', tag: 'High Demand' },
  { icon: BarChart2, title: 'Marketing Automation', desc: 'Automate lead nurturing and sales processes using CRM platforms.', color: '#F59E0B', tag: 'High Demand' },
  { icon: Globe, title: 'Mobile Performance', desc: 'High-converting user acquisition and app engagement campaigns.', color: '#8B5CF6' },
  { icon: Shield, title: 'Content Marketing', desc: 'SEO-friendly content that attracts, engages and converts your audience.', color: '#EC4899' },
];

const testimonials = [
  { name: 'Devansha', role: 'CMO, TechScale Inc.', text: 'RYT Agency tripled our qualified leads in 6 months. Their data-driven approach is unlike anything we experienced before.', rating: 5 },
  { name: 'Aryan', role: 'CEO, GrowthLoop', text: 'The iGaming SEO campaign they ran for us resulted in a 280% traffic increase. Exceptional work.', rating: 5 },
  { name: 'Raj Patel', role: 'Head of Marketing, Velora', text: 'Best marketing ROI we have ever seen. Their automation setup alone saved us 40 hours per month.', rating: 5 },
  { name: 'Raj Patel', role: 'Head of Marketing, Velora', text: 'Best marketing ROI we have ever seen. Their automation setup alone saved us 40 hours per month.', rating: 5 },
  
];

const igamingTags = ['iGaming SEO', 'Casino PPC', 'Player Acquisition', 'Affiliate Marketing', 'CRM Automation'];

export default function Home() {
  return (
    <main>

      {/* ── HERO ── */}
      <section className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '130px 28px 90px', position: 'relative', overflow: 'hidden', background: '#FFFFFF' }}>
        {/* Subtle grid bg */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(13,17,23,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(13,17,23,0.035) 1px, transparent 1px)', backgroundSize: '48px 48px', pointerEvents: 'none' }} />
        {/* Warm accent blob */}
        <div style={{ position: 'absolute', top: -120, right: -80, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,92,40,0.10) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -100, left: -80, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

        {/* Floating badges */}
        <div className="float-1" style={{ position: 'absolute', top: '22%', right: '8%', background: '#fff', border: '1px solid #E2E6EC', borderRadius: 14, padding: '14px 18px', boxShadow: '0 8px 32px rgba(13,17,23,0.10)', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={16} color="#10B981" />
            </div>
            <div>
              <div style={{ color: '#0D1117', fontWeight: 800, fontSize: 17, fontFamily: 'Manrope, sans-serif' }}>+340%</div>
              <div style={{ color: '#8896AB', fontSize: 11, fontWeight: 500 }}>ROI This Month</div>
            </div>
          </div>
        </div>
        <div className="float-2" style={{ position: 'absolute', bottom: '28%', right: '10%', background: '#fff', border: '1px solid #E2E6EC', borderRadius: 12, padding: '12px 16px', boxShadow: '0 8px 32px rgba(13,17,23,0.10)', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {[0,1,2,3,4].map(i => <Star key={i} size={11} color="#F59E0B" fill="#F59E0B" />)}
            </div>
            <div style={{ color: '#4A5568', fontSize: 12, fontWeight: 500 }}>500+ Happy Clients</div>
          </div>
        </div>
        <div className="float-3" style={{ position: 'absolute', top: '58%', right: '5%', background: '#fff', border: '1px solid #E2E6EC', borderRadius: 10, padding: '9px 14px', boxShadow: '0 8px 32px rgba(13,17,23,0.08)', zIndex: 2 }}>
          <div style={{ color: '#10B981', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
            Live Campaigns Running
          </div>
        </div>

        <div style={{ maxWidth: 1240, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 760 }}>
            <span className="tag" style={{ marginBottom: 26, display: 'inline-flex' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FF5C28', display: 'inline-block' }} />
              Performance-Driven Digital Marketing
            </span>
            <h1 className="font-display" style={{ fontSize: 'clamp(38px, 5.5vw, 74px)', fontWeight: 800, lineHeight: 1.05, marginBottom: 26, letterSpacing: '-2px', color: '#0D1117' }}>
              We Turn Clicks Into<br /><span className="text-gradient">Customers &amp; Revenue</span>
            </h1>
            <p
  style={{
    fontSize: 18,
    color: '#4A5568',
    lineHeight: 1.75,
    marginBottom: 40,
    maxWidth: 580,
  }}
>
  RYT Agency empowers brands with intelligent, performance-driven digital
  marketing solutions. From Paid Media, PPC Marketing, SEO Services, Mobile
  Marketing, Content Marketing, and Programmatic Advertising to DSP Real-Time
  Bidding, we create data-backed strategies that accelerate customer
  acquisition, maximize return on ad spend, and deliver measurable,
  sustainable growth for businesses across global markets.
</p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              <Link href="/contact" className="btn-primary" style={{ fontSize: 15 }}>
                Get Free Consultation
                <ArrowRight size={15} />
              </Link>
              <Link href="/resources" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'rgba(255,92,40,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Play size={11} color="#FF5C28" fill="#FF5C28" />
                </div>
                View Case Studies
              </Link>
            </div>

            {/* Mini stats */}
            <div style={{ display: 'flex', gap: 40, marginTop: 56, flexWrap: 'wrap', paddingTop: 40, borderTop: '1px solid #E2E6EC' }}>
              {[['500+','Global Clients'],['$2.4B','Revenue Generated'],['98%','Retention Rate']].map(([v,l]) => (
                <div key={l}>
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 26, color: '#0D1117' }}>{v}</div>
                  <div style={{ color: '#8896AB', fontSize: 13, marginTop: 3, fontWeight: 500 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <Stats />

      {/* ── SERVICES ── */}
      <section className="section" style={{ padding: '100px 28px', background: '#0D1117', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative', zIndex: 1 }}>

          {/* Header */}
          <div style={{ marginBottom: 60 }}>
            <span className="tag" style={{ marginBottom: 18, display: 'inline-flex', background: 'rgba(255,92,40,0.12)', borderColor: 'rgba(255,92,40,0.3)', color: '#FF7A50' }}>What We Do</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
              <div>
                <h2 className="font-display" style={{ fontSize: 'clamp(26px, 3.5vw, 46px)', fontWeight: 800, color: '#fff', maxWidth: 520, lineHeight: 1.15 }}>
                  Services Built for <span className="text-gradient">Measurable Growth</span>
                </h2>
                <div style={{ width: 48, height: 3, background: '#FF5C28', borderRadius: 2, marginTop: 16 }} />
              </div>
              <Link href="/services" className="btn-outline-inv" style={{ fontSize: 14 }}>All Services <ChevronRight size={14} /></Link>
            </div>
          </div>

          {/* Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0 }}>
            {services.map((s, i) => {
              const Icon = s.icon;
              const isMiddle = i === 1 || i === 4;
              return (
                <div key={i} style={{
                  background: isMiddle ? '#EBEBEB' : '#fff',
                  padding: '40px 36px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  borderRight: i % 3 !== 2 ? '1px solid #E2E6EC' : 'none',
                  borderBottom: i < 3 ? '1px solid #E2E6EC' : 'none',
                  position: 'relative',
                }}>
                  {/* Orange bracket icon frame */}
                  <div style={{ position: 'relative', width: 72, height: 72, marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Top-left bracket */}
                    <div style={{ position: 'absolute', top: 0, left: 0, width: 18, height: 18, borderTop: '2.5px solid #FF5C28', borderLeft: '2.5px solid #FF5C28' }} />
                    {/* Bottom-right bracket */}
                    <div style={{ position: 'absolute', bottom: 0, right: 0, width: 18, height: 18, borderBottom: '2.5px solid #FF5C28', borderRight: '2.5px solid #FF5C28' }} />
                    <Icon size={28} color="#1A1A1A" strokeWidth={1.5} />
                  </div>
                  <h3 style={{ color: '#0D1117', fontWeight: 700, fontSize: 17, marginBottom: 12 }}>{s.title}</h3>
                  <p style={{ color: '#4A5568', fontSize: 14, lineHeight: 1.75 }}>{s.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── iGAMING SPOTLIGHT ── */}
      <section className="section" style={{ padding: '80px 28px', background: '#F6F7F9' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <div style={{ borderRadius: 24, overflow: 'hidden', background: '#0D1117', position: 'relative', padding: 'clamp(40px, 5vw, 68px)' }}>
            {/* glow */}
            <div style={{ position: 'absolute', top: -80, right: -80, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,92,40,0.18) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span className="tag" style={{ marginBottom: 18, display: 'inline-flex', background: 'rgba(255,92,40,0.12)', borderColor: 'rgba(255,92,40,0.3)', color: '#FF7A50' }}>iGaming Solutions</span>
              <h2 className="font-display" style={{ fontSize: 'clamp(26px, 3.5vw, 50px)', fontWeight: 800, color: '#fff', marginBottom: 14, maxWidth: 580, lineHeight: 1.12 }}>
                Dominate the iGaming Market with <span className="text-gradient">Precision Marketing</span>
              </h2>
              <p style={{ color: '#8896AB', fontSize: 16, marginBottom: 30, maxWidth: 520, lineHeight: 1.7 }}>
                Specialized strategies for casinos, sportsbooks, poker platforms, and fantasy sports operators. Compliance-aware, performance-focused.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
                {igamingTags.map(tag => (
                  <span key={tag} style={{ background: 'rgba(255,92,40,0.1)', border: '1px solid rgba(255,92,40,0.2)', color: '#FF7A50', padding: '5px 14px', borderRadius: 100, fontSize: 13, fontWeight: 600 }}>{tag}</span>
                ))}
              </div>
              <Link href="/igaming" className="btn-primary">
                Explore iGaming Solutions
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section" style={{ padding: '100px 28px', background: '#fff' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="tag" style={{ marginBottom: 18, display: 'inline-flex' }}>Client Success</span>
            <h2 className="font-display" style={{ fontSize: 'clamp(26px, 3.5vw, 46px)', fontWeight: 800, color: '#0D1117', lineHeight: 1.2 }}>
              Results That Speak <span className="text-gradient">for Themselves</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 22 }}>
            {testimonials.map((t, i) => (
              <div key={i} className="card" style={{ borderRadius: 18, padding: 30 }}>
                <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                  {[0,1,2,3,4].map(j => <Star key={j} size={13} color="#F59E0B" fill="#F59E0B" />)}
                </div>
                <p style={{ color: '#4A5568', fontSize: 15, lineHeight: 1.75, marginBottom: 22, fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: 18, borderTop: '1px solid #F0F2F5' }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#FF5C28', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 14, fontFamily: 'Manrope, sans-serif', flexShrink: 0 }}>{t.name[0]}</div>
                  <div>
                    <div style={{ color: '#0D1117', fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                    <div style={{ color: '#8896AB', fontSize: 12 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <Partners />

      {/* ── CTA ── */}
      <section className="section" style={{ padding: '100px 28px', background: '#fff' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <span className="tag" style={{ marginBottom: 22, display: 'inline-flex' }}>Get Started Today</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(30px, 4.5vw, 58px)', fontWeight: 800, color: '#0D1117', marginBottom: 18, lineHeight: 1.1, letterSpacing: '-1px' }}>
            Ready to <span className="text-gradient">Grow Your Business?</span>
          </h2>
          <p style={{ color: '#4A5568', fontSize: 17, marginBottom: 40, lineHeight: 1.7 }}>
          Ready to take your business to the next level? Connect with our experts for a complimentary consultation and receive a fully customized digital marketing strategy aligned with your unique goals. From performance-driven Paid Media and PPC campaigns to SEO, Content Marketing, Mobile Marketing, and Marketing Automation, we combine creativity, technology, and data to build strategies that deliver measurable growth and lasting business impact.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ fontSize: 16, padding: '15px 34px' }}>
              Get Free Consultation
              <ArrowRight size={15} />
            </Link>
            <Link href="/contact" className="btn-outline" style={{ fontSize: 16, padding: '15px 34px' }}>Request a Proposal</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
