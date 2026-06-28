'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Shield, Target, TrendingUp, Globe, BarChart2, Zap, CheckCircle2, FileText } from 'lucide-react';

const services = [
  { 
    icon: Target, 
    title: 'iGaming SEO', 
    desc: 'Rank for competitive casino, betting, and poker keywords with compliant, high-authority link-building strategies.',
    longDesc: 'Our specialized iGaming search engine optimization framework is built to navigate the world of high-competition keywords across global casino, sports betting, and poker markets. We meticulously design link-building schemes using only premium, compliance-vetted domains that align with local regulatory frameworks. By prioritizing deep user intent alongside specialized on-page content structures, we guarantee steady organic placement growth. Our technical squads continuously resolve complex indexation architectures to turn highly volatile visibility markers into a highly predictable customer acquisition pipeline.',
    color: '#FF5C28' 
  },
  { 
    icon: TrendingUp, 
    title: 'Casino PPC', 
    desc: 'Precision Pay-Per-Click campaigns across Google and Bing for regulated markets, built for maximum conversion.',
    longDesc: 'We build high-performance Pay-Per-Click systems calculated carefully to thrive inside heavily restricted search engine advertising ecosystems. By combining rigorous keyword bidding architectures with localized geofencing criteria, your ad budgets target exactly where gaming licenses are active. Our copywriters craft custom ad variants built to maximize click-through rates while fully satisfying strict marketing compliance parameters. We continuously deploy predictive bid adjusters based on real-time conversions to bypass artificial price spikes. This results in lowered player acquisition costs and optimal continuous search visibility.',
    color: '#3B82F6' 
  },
  { 
    icon: Globe, 
    title: 'Player Acquisition', 
    desc: 'Full-funnel campaigns engineered to attract high-value players with strong LTV and retention rates.',
    longDesc: 'This strategic full-funnel player acquisition system uses advanced predictive audience analysis to locate, win over, and hold onto premium players. We align dynamic creative assets across multiple digital discovery channels to scale signups from players with higher lifetime values (LTV). By monitoring programmatic cross-device interactions, we isolate exactly when prospect friction occurs during platform registration. We build comprehensive behavioral models to match localized player demands with custom onboarding paths. This immediate focus balances raw registration volume with long-term financial engagement and low churn rates.',
    color: '#10B981' 
  },
  { 
    icon: BarChart2, 
    title: 'Affiliate Marketing', 
    desc: 'Build and manage a high-performing affiliate network to scale player acquisition through trusted publishers.',
    longDesc: 'Our structural affiliate network administration transforms third-party marketing channels into completely controllable, scaling assets for your platform. We source, onboard, and audit high-intent publishers to keep your brand represented on elite iGaming reviews and odds portals. Through custom smart contract templates and tracking links, your team monitors multi-tier cost-per-acquisition (CPA) or revenue-share agreements in real time. We deploy proactive anti-fraud filters that look at tracking data to instantly stop traffic anomalies. This expands your programmatic reach without risking financial exposure to low-quality bot networks.',
    color: '#8B5CF6' 
  },
  { 
    icon: Zap, 
    title: 'CRM Automation', 
    desc: 'Engage and retain players with personalized lifecycle campaigns, VIP programs, and automated win-back flows.',
    longDesc: 'Keep player engagement active using an event-driven customer relationship management matrix designed for rapid retention scaling. We engineer precise multi-channel automation sequences using instant push alerts, email campaigns, and SMS touchpoints timed directly around on-platform events. By dividing user segments based on clear behavioral triggers, high-value VIP players receive personalized promotions tailored to their preferences. We integrate predictive win-back programs that identify drop-off cues early, rolling out automated retention mechanics. This maximizes ongoing player deposit cycles and platform loyalty.',
    color: '#F59E0B' 
  },
  { 
    icon: Shield, 
    title: 'Compliance Marketing', 
    desc: 'All campaigns built within regulatory requirements for licensed operators across jurisdictions.',
    longDesc: 'Protect your operator licenses using a compliance-first marketing infrastructure deployed across all digital channels. Our legal and marketing experts build proactive guardrails that update campaign components based on regional legislative shifts automatically. Whether managing UKGC standards, MGA compliance, or evolving US state mandates, every localized landing page uses appropriate self-exclusion and dynamic risk statements. We continuously audit user targeting filters to ensure zero exposure to underage groups. This layer protects your brand equity while establishing transparent relationships with regulatory frameworks.',
    color: '#EC4899' 
  },
];

const markets = ['UK (UKGC)', 'Malta (MGA)', 'US States', 'Canada', 'Germany', 'Netherlands', 'Australia', 'LatAm'];
const features = ['Compliance-first strategy', '40+ country experience', 'Dedicated iGaming team', 'Real-time analytics', 'Multi-channel approach', '24/7 campaign monitoring'];

export default function IGamingPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <main style={{ background: '#fff' }}>

      {/* Hero */}
      <section className="section" style={{ padding: '140px 28px 90px', background: '#0D1117', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,92,40,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -80, left: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <span className="tag" style={{ marginBottom: 22, display: 'inline-flex', background: 'rgba(255,92,40,0.12)', borderColor: 'rgba(255,92,40,0.3)', color: '#FF7A50' }}>iGaming Marketing</span>
          <h1 className="font-display" style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 800, color: '#fff', marginBottom: 22, lineHeight: 1.07, letterSpacing: '-1.5px', maxWidth: 760 }}>
            Dominate iGaming With <span className="text-gradient">Precision Marketing</span>
          </h1>
          <p style={{ color: '#8896AB', fontSize: 18, maxWidth: 560, lineHeight: 1.75, marginBottom: 40 }}>
            Specialized performance marketing for casinos, sportsbooks, poker rooms, and fantasy sports operators. Compliance-aware, conversion-focused.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ fontSize: 16, padding: '15px 34px' }}>
              Get iGaming Strategy <ArrowRight size={15} />
            </Link>
            <Link href="/contact" className="btn-outline-inv" style={{ fontSize: 16, padding: '15px 34px' }}>
              Talk to an Expert
            </Link>
          </div>

          {/* Quick feature pills */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 48 }}>
            {features.map(f => (
              <span key={f} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#CBD5E1', padding: '6px 14px', borderRadius: 100, fontSize: 13 }}>
                <CheckCircle2 size={12} color="#FF5C28" />
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section 
        className="section" 
        style={{ padding: '120px 28px', background: '#ffffff', overflow: 'hidden', position: 'relative' }}
      >
        <div style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', flexDirection: 'row', gap: 40, flexWrap: 'wrap', alignItems: 'center' }}>
          
          {/* Left Content Column */}
          <div style={{ flex: '1 1 300px', maxWidth: 360, display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: '#FF5C28', fontSize: 14, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 16 }}>
              Our iGaming Services
            </span>
            <h2 className="font-display" style={{ fontSize: 'clamp(32px, 4vw, 44px)', fontWeight: 800, color: '#0D1117', lineHeight: 1.15, marginBottom: 24 }}>
              Platforms <br />
              <span style={{ color: '#FF5C28' }}>AI-Engineered.</span> <br />
              Performance-Optimized. <br />
              Regulated-Ready.
            </h2>
            
            <p style={{ color: '#4A5568', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
              Hover over any of the expanded card titles inside the deck to bring up its strategic profile report instantly.
            </p>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12 }}>
              <div style={{ width: 24, height: 4, background: '#FF5C28', borderRadius: 2 }}></div>
              <div style={{ width: 6, height: 6, background: 'rgba(13,17,23,0.2)', borderRadius: '50%' }}></div>
              <div style={{ width: 6, height: 6, background: 'rgba(13,17,23,0.2)', borderRadius: '50%' }}></div>
              <div style={{ width: 6, height: 6, background: 'rgba(13,17,23,0.2)', borderRadius: '50%' }}></div>
            </div>
          </div>

          {/* Right Column - User-Friendly Card Stack Grid Area */}
          <div 
            style={{ 
              flex: '1 1 850px', 
              display: 'flex', 
              position: 'relative',
              height: 520, 
              alignItems: 'center',
              paddingLeft: 10
            }} 
          >
            {services.map((s, i) => {
              const Icon = s.icon;
              const leftOffset = i * 110; 
              
              return (
                <div 
                  key={i} 
                  onMouseEnter={() => setHoveredIndex(i)}
                  style={{ 
                    position: 'absolute',
                    left: `${leftOffset}px`,
                    zIndex: i + 1,
                    width: 340, 
                    background: '#131923', 
                    borderRadius: 24, 
                    padding: 28, 
                    border: '1px solid rgba(255,255,255,0.09)',
                    boxShadow: '-12px 12px 30px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: 440, 
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div style={{ position: 'absolute', bottom: -20, right: -20, width: 140, height: 140, borderRadius: '50%', background: `radial-gradient(circle, ${s.color}20 0%, transparent 70%)`, pointerEvents: 'none' }} />
                  
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                      <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: 700, letterSpacing: '1.5px' }}>RYT SYSTEM</span>
                      <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', padding: 10, borderRadius: 12 }}>
                        <Icon size={18} color={s.color} />
                      </div>
                    </div>

                    <h3 style={{ color: '#fff', fontWeight: 800, fontSize: 23, marginBottom: 14, letterSpacing: '-0.5px' }}>
                      {s.title}
                    </h3>
                    <p style={{ color: '#94A3B8', fontSize: 13.5, lineHeight: 1.6 }}>
                      {s.desc}
                    </p>
                  </div>

                  <div style={{ background: 'rgba(0,0,0,0.3)', height: 110, borderRadius: 14, marginTop: 24, border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'flex-end', padding: 12, overflow: 'hidden' }}>
                    <div style={{ width: '100%', height: '85%', background: `${s.color}15`, borderRadius: '6px 6px 0 0', borderTop: `2.5px solid ${s.color}`, opacity: 0.9 }} />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* HIGH READABILITY A4 DOCUMENT LAYER WITH AUTOMATIC FRAMED MOUSE DISMISSAL */}
        {hoveredIndex !== null && (
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(255, 255, 255, 0.45)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              zIndex: 100,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '40px 20px',
              pointerEvents: 'none', // Prevents backdrop layout from trapping cursor tracking events
              animation: 'backdropFade 0.2s ease-out'
            }}
          >
            {/* White Corporate A4 Page Brief */}
            <div 
              onMouseLeave={() => setHoveredIndex(null)} // Immediately closes when moving out of this window frame into the blur
              style={{
                width: '100%',
                maxWidth: '820px', 
                minHeight: '545px',
                background: '#ffffff',
                borderRadius: '20px',
                boxShadow: '0px 30px 80px rgba(13, 17, 23, 0.2)',
                border: '1px solid #E2E8F0',
                padding: '55px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                pointerEvents: 'auto', // Enforces tracking context inside the bounds of the A4 layout frame
                animation: 'a4SlideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 26 }}>
                  <FileText size={14} color={services[hoveredIndex].color} />
                  <span style={{ color: '#64748B', fontSize: 12, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>
                    Strategic Corporate Initiative Briefing
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 34 }}>
                  <div style={{ background: `${services[hoveredIndex].color}12`, padding: 14, borderRadius: 14 }}>
                    {(() => {
                      const ActiveIcon = services[hoveredIndex].icon;
                      return <ActiveIcon size={26} color={services[hoveredIndex].color} />;
                    })()}
                  </div>
                  <h3 style={{ color: '#0D1117', fontSize: 30, fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }}>
                    {services[hoveredIndex].title} Overview
                  </h3>
                </div>

                {/* Extended strategy copy (6-7 lines) */}
                <p style={{ color: '#334155', fontSize: 15.5, lineHeight: '1.9', textAlign: 'justify', margin: '0 0 40px 0', fontWeight: 400 }}>
                  {services[hoveredIndex].longDesc}
                </p>
              </div>

              {/* Technical Institutional Footer */}
              <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: 26, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: '#94A3B8', fontWeight: 600 }}>RYT AGENCY • ALL RIGHTS RESERVED</span>
                <span style={{ fontSize: 11, color: services[hoveredIndex].color, fontWeight: 800, letterSpacing: '1px' }}>CONFIDENTIAL REPORT</span>
              </div>
            </div>
          </div>
        )}

        <style jsx global>{`
          @keyframes backdropFade {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes a4SlideUp {
            from { opacity: 0; transform: translateY(40px) scale(0.97); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
        `}</style>
      </section>

      {/* Markets */}
      <section className="section" style={{ padding: '80px 28px', background: '#F6F7F9' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', textAlign: 'center' }}>
          <span className="tag" style={{ marginBottom: 18, display: 'inline-flex' }}>Markets We Serve</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', fontWeight: 800, color: '#0D1117', marginBottom: 44 }}>
            Compliant Campaigns Across <span className="text-gradient">Key Markets</span>
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            {markets.map(m => (
              <span key={m} style={{ background: '#fff', border: '1.5px solid #E2E6EC', color: '#0D1117', padding: '10px 22px', borderRadius: 100, fontSize: 14, fontWeight: 600, boxShadow: '0 2px 8px rgba(13,17,23,0.06)' }}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ padding: '90px 28px', background: '#0D1117', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,92,40,0.14) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, color: '#fff', marginBottom: 16, lineHeight: 1.1 }}>
            Ready to <span className="text-gradient">Scale Your iGaming Brand?</span>
          </h2>
          <p style={{ color: '#8896AB', fontSize: 16, marginBottom: 36, lineHeight: 1.7 }}>
            Talk to an iGaming marketing specialist and get a custom growth strategy for your platform.
          </p>
          <Link href="/contact" className="btn-primary" style={{ fontSize: 16, padding: '15px 34px' }}>
            Get iGaming Consultation <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}