import Link from 'next/link';
import { ArrowRight, TrendingUp, Users, Award, Globe, Eye, UserPlus, Sparkles, CheckCircle2 } from 'lucide-react';
import Partners from '@/components/sections/Partners';

const values = [
  { icon: TrendingUp, title: 'Performance First', desc: 'Every campaign, every decision is measured against real business outcomes—not vanity metrics.', color: '#FF5C28' },
  { icon: Users, title: 'Transparent Partnership', desc: 'You always know where your budget goes, what is working, and what we are testing next.', color: '#3B82F6' },
  { icon: Award, title: 'Certified Excellence', desc: 'Our team holds certifications across Google, Meta, HubSpot, and all major platforms we manage.', color: '#10B981' },
  { icon: Globe, title: 'Global Reach', desc: 'We have driven growth for clients in 40+ countries, across industries from SaaS to iGaming.', color: '#8B5CF6' },
];

const processSteps = [
  { 
    step: '01', 
    icon: Eye, 
    title: 'Awareness', 
    desc: 'Positioning your brand precisely where prospective buyers spend attention to build undeniable market authority.', 
    backDesc: 'Includes audience identification, intent mapping, competitor share analysis, and top-of-funnel programmatic seeding.',
    color: '#FF5C28' 
  },
  { 
    step: '02', 
    icon: UserPlus, 
    title: 'Acquisition', 
    desc: 'Capturing high-intent target data and funneling incoming traffic into conversion-ready framework systems.', 
    backDesc: 'Deployment of high-performance landing pages, custom lead hooks, and hyper-segmented paid acquisition paths.',
    color: '#3B82F6' 
  },
  { 
    step: '03', 
    icon: Sparkles, 
    title: 'Activation', 
    desc: 'Converting cold traffic into responsive prospects with strategic personalization sequence workflows.', 
    backDesc: 'Omnichannel remarketing setups, multi-variant behavior triggers, and immediate engagement email pipelines.',
    color: '#10B981' 
  },
  { 
    step: '04', 
    icon: CheckCircle2, 
    title: 'Conversion', 
    desc: 'Optimizing final commitment actions to secure high-yield sales and accelerate concrete business scale.', 
    backDesc: 'Checkout funnel refinement, pricing matrix multi-testing, and absolute closed-loop attribution validation.',
    color: '#8B5CF6' 
  },
];

export default function AboutPage() {
  return (
    <main style={{ background: '#fff' }}>

      {/* Hero */}
      <section className="section" style={{ padding: '140px 28px 90px', position: 'relative', overflow: 'hidden', background: '#F6F7F9' }}>
        <div className="bg-dots" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />
        <div style={{ position: 'absolute', top: -100, right: -80, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,92,40,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative', zIndex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 72, alignItems: 'center' }}>
          <div>
            <span className="tag" style={{ marginBottom: 22, display: 'inline-flex' }}>About NexaGrowth</span>
            <h1 className="font-display" style={{ fontSize: 'clamp(34px, 4vw, 56px)', fontWeight: 800, color: '#0D1117', marginBottom: 22, lineHeight: 1.1, letterSpacing: '-1px' }}>
              We Help Businesses Achieve <span className="text-gradient">Sustainable Growth</span>
            </h1>
            <p style={{ color: '#4A5568', fontSize: 16, lineHeight: 1.8, marginBottom: 18 }}>
              NexaGrowth was founded on a simple belief: digital marketing should deliver real, measurable results—not just impressions and clicks.
            </p>
            <p style={{ color: '#4A5568', fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
              Over 12 years, we have helped 500+ businesses—from funded startups to global enterprises—drive sustainable growth through innovative strategies and performance-focused campaigns.
            </p>
            <Link href="/contact" className="btn-primary">
              Work With Us <ArrowRight size={15} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[['500+','Clients Served'],['$2.4B','Revenue Generated'],['40+','Countries'],['98%','Retention Rate']].map(([v,l]) => (
              <div key={l} className="card" style={{ borderRadius: 18, padding: '28px 22px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 34, marginBottom: 6, color: '#FF5C28' }}>{v}</div>
                <div style={{ color: '#4A5568', fontSize: 13, fontWeight: 500 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ padding: '120px 28px', background: '#0B0F17', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.25, backgroundImage: 'radial-gradient(#3B82F6 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />
        
        <div className="float-triangle t-1" style={{ position: 'absolute', width: 0, height: 0, borderLeft: '70px solid transparent', borderRight: '70px solid transparent', borderBottom: '120px solid rgba(255, 92, 40, 0.05)', top: '15%', left: '8%', pointerEvents: 'none' }} />
        <div className="float-triangle t-2" style={{ position: 'absolute', width: 0, height: 0, borderLeft: '45px solid transparent', borderRight: '45px solid transparent', borderBottom: '80px solid rgba(59, 130, 246, 0.06)', bottom: '12%', right: '6%', pointerEvents: 'none' }} />
        <div className="float-triangle t-3" style={{ position: 'absolute', width: 0, height: 0, borderLeft: '90px solid transparent', borderRight: '90px solid transparent', borderBottom: '150px solid rgba(139, 92, 246, 0.04)', top: '40%', right: '12%', pointerEvents: 'none' }} />
        <div className="float-triangle t-4" style={{ position: 'absolute', width: 0, height: 0, borderLeft: '55px solid transparent', borderRight: '55px solid transparent', borderBottom: '95px solid rgba(16, 185, 129, 0.05)', bottom: '20%', left: '15%', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <span className="tag" style={{ marginBottom: 18, display: 'inline-flex', background: 'rgba(255,92,40,0.1)', borderColor: 'rgba(255,92,40,0.25)', color: '#FF7A50' }}>Our Values</span>
            <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 800, color: '#ffffff', marginBottom: 16 }}>
              Our Core <span className="text-gradient">Values</span>
            </h2>
            <div style={{ width: 60, height: 3, background: '#FF5C28', margin: '0 auto', borderRadius: 2 }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 26 }}>
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div 
                  key={i} 
                  className="value-card-premium"
                  style={{ 
                    background: 'rgba(19, 25, 35, 0.7)', 
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    borderRadius: 20, 
                    padding: 34,
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ position: 'absolute', top: -30, right: -30, width: 90, height: 90, borderRadius: '50%', background: `radial-gradient(circle, ${v.color}15 0%, transparent 70%)`, pointerEvents: 'none' }} />
                  <div style={{ background: `${v.color}15`, border: `1px solid ${v.color}30`, width: 50, height: 50, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                    <Icon size={22} color={v.color} />
                  </div>
                  <h3 style={{ color: '#ffffff', fontWeight: 700, fontSize: 19, marginBottom: 12, letterSpacing: '-0.3px' }}>{v.title}</h3>
                  <p style={{ color: '#94A3B8', fontSize: 14, lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section - Horizontal Flow Wireframe Alignment */}
      <section className="section" style={{ padding: '100px 24px 130px', background: '#F8FAFC', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="tag" style={{ 
              marginBottom: 14, 
              display: 'inline-flex', 
              background: '#F1F0FE', 
              borderColor: '#E1DFFD', 
              color: '#6366F1',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              padding: '5px 14px',
              borderRadius: '100px'
            }}>
              The Optimization Stack
            </span>
            <h2 className="font-display" style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 800, color: '#0F172A', margin: 0, letterSpacing: '-1px' }}>
              Engineered User <span className="text-gradient">Journeys</span>
            </h2>
            <p style={{ color: '#475569', fontSize: '15px', marginTop: '10px', marginBottom: 0 }}>
              Hover over each step to flip the card and explore our exact deployment methods.
            </p>
          </div>

          {/* Process Timeline Flow Container */}
          <div style={{ position: 'relative', width: '100%' }}>
            
            {/* Linear Connecting Wireframe Line */}
            <div style={{ 
              position: 'absolute', 
              top: '125px', 
              left: '4%', 
              right: '4%', 
              height: '2px', 
              background: 'linear-gradient(90deg, #FF5C28 0%, #3B82F6 33%, #10B981 66%, #8B5CF6 100%)', 
              opacity: 0.35,
              zIndex: 1 
            }} />

            {/* Horizontal Flex Grid */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
              gap: '24px', 
              position: 'relative', 
              zIndex: 2 
            }}>
              {processSteps.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div 
                    key={i} 
                    className="flip-card-container"
                    style={{ 
                      perspective: '1000px',
                      minHeight: '290px',
                      position: 'relative'
                    }}
                  >
                    <div className="flip-card-inner">
                      
                      {/* FRONT FACE */}
                      <div 
                        className="flip-card-front"
                        style={{ 
                          background: '#ffffff', 
                          borderRadius: 20, 
                          padding: '30px 24px 24px', 
                          border: '1px solid #E2E8F0',
                          boxShadow: '0 4px 20px rgba(15, 23, 42, 0.02)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          textAlign: 'center',
                          position: 'absolute',
                          width: '100%',
                          height: '100%',
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                          overflow: 'hidden'
                        }}
                      >
                        {/* High-End Absolute Backdrop Identifier Stage Number */}
                        <div style={{
                          position: 'absolute',
                          top: '-15px',
                          right: '10px',
                          fontSize: '85px',
                          fontWeight: 900,
                          color: '#F1F5F9',
                          fontFamily: 'Manrope, sans-serif',
                          userSelect: 'none',
                          opacity: 0.8,
                          zIndex: 1
                        }}>
                          {p.step}
                        </div>

                        {/* Node Bubble Icon Intersecting the Wireframe Line */}
                        <div style={{ 
                          width: 54, 
                          height: 54, 
                          borderRadius: '16px', 
                          background: `linear-gradient(135deg, ${p.color} 0%, #0F172A 100%)`, 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          zIndex: 2,
                          marginBottom: '28px',
                          boxShadow: `0 6px 16px ${p.color}30`,
                          position: 'relative'
                        }}>
                          <Icon size={22} color="white" />
                        </div>
                        
                        <div style={{ zIndex: 2, flexGrow: 1 }}>
                          <h3 style={{ color: '#0F172A', fontWeight: 800, fontSize: '18px', marginBottom: 10, letterSpacing: '-0.3px' }}>
                            {p.title}
                          </h3>
                          <p style={{ color: '#475569', fontSize: '13.5px', lineHeight: '1.5', margin: 0 }}>
                            {p.desc}
                          </p>
                        </div>

                        <div className="flip-hint" style={{ color: p.color, fontSize: '10px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', marginTop: '16px' }}>
                          Hover to Inspect
                        </div>
                      </div>

                      {/* BACK FACE */}
                      <div 
                        className="flip-card-back"
                        style={{ 
                          background: '#0F172A', 
                          borderRadius: 20, 
                          padding: '28px 22px', 
                          border: `2px solid ${p.color}`,
                          boxShadow: '0 15px 35px rgba(15, 23, 42, 0.15)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          textAlign: 'center',
                          position: 'absolute',
                          width: '100%',
                          height: '100%',
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                          overflow: 'hidden'
                        }}
                      >
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '80px', background: `radial-gradient(circle, ${p.color}15 0%, transparent 70%)` }} />
                        <span style={{ color: p.color, fontSize: '9px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 6 }}>
                          Stage {p.step} Architecture
                        </span>
                        <h4 style={{ color: '#ffffff', fontWeight: 800, fontSize: '16px', marginBottom: 8 }}>Execution Logic</h4>
                        <p style={{ color: '#94A3B8', fontSize: '12.5px', lineHeight: '1.5', margin: 0 }}>{p.backDesc}</p>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* CSS Flipper Timeline Engine */}
        <style dangerouslySetInnerHTML={{ __html: `
          .flip-card-container {
            position: relative;
          }
          .flip-card-inner {
            position: relative;
            width: 100%;
            height: 100%;
            min-height: 290px;
            transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
            transform-style: preserve-3d;
          }
          .flip-card-container:hover .flip-card-inner {
            transform: rotateY(180deg);
          }
          .flip-hint {
            transition: all 0.2s ease;
          }
          .flip-card-container:hover .flip-hint {
            opacity: 0;
          }
          .value-card-premium:hover {
            transform: translateY(-8px);
            background: rgba(22, 30, 43, 0.9) !important;
            border-color: rgba(255, 255, 255, 0.15) !important;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4) !important;
          }
          .float-triangle {
            animation: floatMove 12s infinite ease-in-out alternate;
          }
          .t-1 { animation-duration: 14s; }
          .t-2 { animation-duration: 11s; transform: rotate(45deg); }
          .t-3 { animation-duration: 18s; transform: rotate(-25deg); }
          .t-4 { animation-duration: 15s; transform: rotate(15deg); }
          @keyframes floatMove {
            0% { transform: translateY(0px); }
            100% { transform: translateY(-15px); }
          }
        `}} />
      </section>

      <Partners />

      {/* Bottom CTA */}
      <section className="section" style={{ padding: '90px 28px', background: '#fff' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(26px, 3.5vw, 46px)', fontWeight: 800, color: '#0D1117', marginBottom: 14, lineHeight: 1.15 }}>
            Ready to Partner with <span className="text-gradient">RYT AGENCY?</span>
          </h2>
          <p style={{ color: '#4A5568', fontSize: 16, marginBottom: 34, lineHeight: 1.7 }}>
            Let us build a strategy tailored to your business goals. Free consultation, no obligations.
          </p>
          <Link href="/contact" className="btn-primary" style={{ fontSize: 16, padding: '15px 34px' }}>
            Request a Proposal <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}