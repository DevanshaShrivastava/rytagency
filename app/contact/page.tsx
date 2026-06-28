'use client';

import { useState } from 'react';

const services = [
  'Paid Media',
  'PPC Marketing',
  'SEO Services',
  'Marketing Automation',
  'iGaming Marketing',
  'Content Marketing',
  'Social Media',
  'Other',
];

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (s: string) =>
    setSelected(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  return (
    <main style={{ 
      background: '#0A0B0F', 
      minHeight: '100vh', 
      overflowX: 'hidden',
      color: '#fff',
      fontFamily: 'Inter, sans-serif'
    }}>

      {/* ── HERO with Purple-Blue Neon Glow ── */}
      <section style={{ 
        position: 'relative', 
        padding: '140px 48px 100px', 
        textAlign: 'center', 
        overflow: 'hidden' 
      }}>

        {/* Deep cosmic base */}
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          background: 'radial-gradient(ellipse 90% 70% at 50% 20%, #1a0f2e 0%, #0A0B0F 65%)' 
        }} />

        {/* Purple-Blue beam cone */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 0,
          height: 0,
          borderLeft: '320px solid transparent',
          borderRight: '320px solid transparent',
          borderTop: '580px solid rgba(139, 92, 246, 0.09)',
          filter: 'blur(3px)',
          pointerEvents: 'none',
        }} />

        {/* Bright neon core glow */}
        <div style={{
          position: 'absolute',
          top: -20,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 140,
          height: 12,
          background: 'linear-gradient(90deg, #6366F1, #A855F7, #22D3EE)',
          borderRadius: '0 0 80px 80px',
          boxShadow: `
            0 0 60px 25px rgba(139, 92, 246, 0.7),
            0 0 110px 50px rgba(59, 130, 246, 0.5),
            0 0 160px 70px rgba(165, 243, 252, 0.3)
          `,
          pointerEvents: 'none',
        }} />

        {/* Ambient side glows - Purple & Blue */}
        <div style={{ 
          position: 'absolute', 
          top: '15%', 
          left: '-120px', 
          width: 520, 
          height: 420, 
          background: 'radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 65%)', 
          pointerEvents: 'none' 
        }} />
        <div style={{ 
          position: 'absolute', 
          top: '15%', 
          right: '-120px', 
          width: 520, 
          height: 420, 
          background: 'radial-gradient(ellipse, rgba(59,130,246,0.12) 0%, transparent 65%)', 
          pointerEvents: 'none' 
        }} />

        {/* White sparkle particles */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 12% 20%, rgba(255,255,255,0.9) 1px, transparent 2px),
            radial-gradient(circle at 35% 65%, rgba(255,255,255,0.85) 1px, transparent 2px),
            radial-gradient(circle at 68% 28%, rgba(255,255,255,0.9) 1px, transparent 2px),
            radial-gradient(circle at 82% 75%, rgba(255,255,255,0.8) 1px, transparent 2px),
            radial-gradient(circle at 25% 85%, rgba(255,255,255,0.85) 1px, transparent 2px)
          `,
          backgroundSize: '180px 180px',
          opacity: 0.6,
          animation: 'sparkle 8s linear infinite',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Logo Area - CORRECT PATH */}
          <div style={{ marginBottom: 32, display: 'flex', justifyContent: 'center' }}>
            <img 
              src="/ryt-logo.png" 
              alt="RYT Agency Logo" 
              style={{ 
                height: '68px', 
                filter: 'drop-shadow(0 0 25px rgba(165, 243, 252, 0.6)) brightness(1.1)' 
              }} 
            />
          </div>

          <div style={{ 
            color: '#A5F3FC', 
            fontSize: '13px', 
            fontWeight: 700, 
            letterSpacing: '3px', 
            textTransform: 'uppercase', 
            marginBottom: 24,
            textShadow: '0 0 20px rgba(165,243,252,0.5)'
          }}>
            RYT AGENCY · DUBAI
          </div>

          <h1 style={{
            fontFamily: '"Manrope", sans-serif',
            fontSize: 'clamp(48px, 8vw, 92px)',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 0.95,
            letterSpacing: '-4px',
            marginBottom: 28,
            textShadow: '0 0 60px rgba(139,92,246,0.4)',
          }}>
            GET IN{' '}
            <span style={{
              background: 'linear-gradient(90deg, #A855F7, #6366F1, #22D3EE)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: `
                0 0 40px rgba(139,92,246,0.8),
                0 0 80px rgba(59,130,246,0.6),
                0 0 120px rgba(165,243,252,0.4)
              `,
            }}>
              TOUCH
            </span>
          </h1>

          <p style={{ 
            color: 'rgba(224, 242, 255, 0.65)', 
            fontSize: 17.5, 
            maxWidth: 520, 
            margin: '0 auto', 
            lineHeight: 1.7 
          }}>
            Join the ranks of those who demand the best. Drop us a message and we'll get back within 2 business hours.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section style={{ padding: '0 48px 120px', position: 'relative' }}>
        <div style={{ 
          maxWidth: 1240, 
          margin: '0 auto', 
          display: 'grid', 
          gridTemplateColumns: '1fr 420px', 
          gap: 52, 
          alignItems: 'start' 
        }}>

          {/* ── LEFT: FORM ── */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid rgba(165, 243, 252, 0.12)',
            borderRadius: 24,
            padding: '48px 44px',
            boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.4)',
          }}>
            <h2 style={{ 
              fontFamily: '"Manrope", sans-serif', 
              fontSize: 26, 
              fontWeight: 800, 
              color: '#fff', 
              marginBottom: 8,
              letterSpacing: '-0.5px'
            }}>
              Send Us a Message
            </h2>
            <p style={{ 
              color: 'rgba(224, 242, 255, 0.5)', 
              fontSize: 15, 
              marginBottom: 40 
            }}>
              Fill in the form and a specialist will be in touch shortly.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, marginBottom: 24 }}>
              {[
                { label: 'Full Name', type: 'text', ph: 'Your name', req: true },
                { label: 'Email Address', type: 'email', ph: 'info@yourcompany.com', req: true },
                { label: 'Phone Number', type: 'tel', ph: '+971 XX XXX XXXX', req: false },
                { label: 'Company Website', type: 'text', ph: 'https://yourcompany.com', req: false },
              ].map(({ label, type, ph, req }) => (
                <div key={label}>
                  <label style={{ 
                    display: 'block', 
                    color: 'rgba(224, 242, 255, 0.7)', 
                    fontSize: 13, 
                    fontWeight: 600, 
                    marginBottom: 9, 
                    letterSpacing: '0.5px' 
                  }}>
                    {label} {req && <span style={{ color: '#A855F7' }}>*</span>}
                  </label>
                  <input
                    type={type}
                    placeholder={ph}
                    style={{
                      width: '100%',
                      padding: '14px 18px',
                      borderRadius: 12,
                      border: '1px solid rgba(165, 243, 252, 0.15)',
                      background: 'rgba(15, 23, 42, 0.7)',
                      color: '#fff',
                      fontSize: 15,
                      outline: 'none',
                      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    }}
                    onFocus={e => { 
                      e.currentTarget.style.borderColor = '#A855F7'; 
                      e.currentTarget.style.boxShadow = '0 0 0 4px rgba(168, 85, 247, 0.15)'; 
                    }}
                    onBlur={e => { 
                      e.currentTarget.style.borderColor = 'rgba(165, 243, 252, 0.15)'; 
                      e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'; 
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Service chips */}
            <div style={{ marginBottom: 28 }}>
              <label style={{ 
                display: 'block', 
                color: 'rgba(224, 242, 255, 0.7)', 
                fontSize: 13, 
                fontWeight: 600, 
                marginBottom: 12, 
                letterSpacing: '0.8px',
                textTransform: 'uppercase' 
              }}>
                Reason to Contact
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {services.map(s => {
                  const active = selected.includes(s);
                  return (
                    <button
                      key={s}
                      onClick={() => toggle(s)}
                      style={{
                        padding: '9px 18px',
                        borderRadius: 9999,
                        border: `1px solid ${active ? '#A855F7' : 'rgba(165, 243, 252, 0.2)'}`,
                        background: active ? 'rgba(168, 85, 247, 0.18)' : 'rgba(15, 23, 42, 0.6)',
                        color: active ? '#E0F2FF' : 'rgba(224, 242, 255, 0.6)',
                        fontSize: 13.5,
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <span style={{ 
                        width: 7, 
                        height: 7, 
                        borderRadius: '50%', 
                        background: active ? '#A855F7' : 'rgba(165,243,252,0.4)', 
                        flexShrink: 0,
                        boxShadow: active ? '0 0 8px #A855F7' : 'none'
                      }} />
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message */}
            <div style={{ marginBottom: 32 }}>
              <label style={{ 
                display: 'block', 
                color: 'rgba(224, 242, 255, 0.7)', 
                fontSize: 13, 
                fontWeight: 600, 
                marginBottom: 9, 
                letterSpacing: '0.5px' 
              }}>
                Message
              </label>
              <textarea
                placeholder="Tell us about your goals and how we can help..."
                rows={5}
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: 12,
                  border: '1px solid rgba(165, 243, 252, 0.15)',
                  background: 'rgba(15, 23, 42, 0.7)',
                  color: '#fff',
                  fontSize: 15,
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                onFocus={e => { 
                  e.currentTarget.style.borderColor = '#A855F7'; 
                  e.currentTarget.style.boxShadow = '0 0 0 4px rgba(168, 85, 247, 0.15)'; 
                }}
                onBlur={e => { 
                  e.currentTarget.style.borderColor = 'rgba(165, 243, 252, 0.15)'; 
                  e.currentTarget.style.boxShadow = 'none'; 
                }}
              />
            </div>

            {/* Submit */}
            <button
              style={{
                width: '100%',
                padding: '17px',
                borderRadius: 14,
                border: 'none',
                background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 50%, #22D3EE 100%)',
                color: '#fff',
                fontSize: 16,
                fontWeight: 700,
                cursor: 'pointer',
                letterSpacing: '0.4px',
                boxShadow: '0 10px 40px -10px rgba(139, 92, 246, 0.5)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                const btn = e.currentTarget as HTMLButtonElement;
                btn.style.boxShadow = '0 15px 50px -10px rgba(139, 92, 246, 0.7)';
                btn.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={e => {
                const btn = e.currentTarget as HTMLButtonElement;
                btn.style.boxShadow = '0 10px 40px -10px rgba(139, 92, 246, 0.5)';
                btn.style.transform = 'translateY(0)';
              }}
            >
              Send Message
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>

          {/* ── RIGHT: Contact cards ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Email card */}
            <div style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(165, 243, 252, 0.12)',
              borderRadius: 20,
              padding: '32px 32px',
              transition: 'all 0.3s',
            }}
              onMouseEnter={e => { 
                (e.currentTarget as HTMLDivElement).style.borderColor = '#A855F7'; 
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; 
              }}
              onMouseLeave={e => { 
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(165, 243, 252, 0.12)'; 
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; 
              }}
            >
              <div style={{ 
                width: 52, 
                height: 52, 
                borderRadius: 14, 
                background: 'rgba(139,92,246,0.15)', 
                border: '1px solid rgba(139,92,246,0.3)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                marginBottom: 20 
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div style={{ color: '#A5F3FC', fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 8 }}>Send an Email</div>
              <div style={{ color: 'rgba(224,242,255,0.75)', fontSize: 14.5, marginBottom: 12 }}>Drop us a message anytime.</div>
              <a href="mailto:info@rytagency.com" style={{ 
                color: '#A5F3FC', 
                fontSize: 16, 
                fontWeight: 700, 
                textDecoration: 'none',
                display: 'inline-block'
              }}>
                info@rytagency.com
              </a>
            </div>

            {/* Office card */}
            <div style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(165, 243, 252, 0.12)',
              borderRadius: 20,
              padding: '32px 32px',
              transition: 'all 0.3s',
            }}
              onMouseEnter={e => { 
                (e.currentTarget as HTMLDivElement).style.borderColor = '#A855F7'; 
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; 
              }}
              onMouseLeave={e => { 
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(165, 243, 252, 0.12)'; 
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; 
              }}
            >
              <div style={{ 
                width: 52, 
                height: 52, 
                borderRadius: 14, 
                background: 'rgba(59,130,246,0.15)', 
                border: '1px solid rgba(59,130,246,0.3)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                marginBottom: 20 
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div style={{ color: '#A5F3FC', fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 8 }}>Our Office</div>
              <div style={{ color: '#fff', fontSize: 16.5, fontWeight: 700, marginBottom: 8 }}>Dubai, U.A.E</div>
              <div style={{ color: 'rgba(224,242,255,0.6)', fontSize: 14.5, lineHeight: 1.75 }}>
                Meydan Grandstand, 6th floor,<br />
                Meydan Road, Nad Al Sheba,<br />
                Dubai, U.A.E
              </div>
            </div>

            {/* Response time card */}
            <div style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid rgba(165, 243, 252, 0.12)',
              borderRadius: 20,
              padding: '32px 32px',
              transition: 'all 0.3s',
            }}
              onMouseEnter={e => { 
                (e.currentTarget as HTMLDivElement).style.borderColor = '#22D3EE'; 
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; 
              }}
              onMouseLeave={e => { 
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(165, 243, 252, 0.12)'; 
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; 
              }}
            >
              <div style={{ 
                width: 52, 
                height: 52, 
                borderRadius: 14, 
                background: 'rgba(34, 211, 238, 0.15)', 
                border: '1px solid rgba(34, 211, 238, 0.3)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                marginBottom: 20 
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div style={{ color: '#A5F3FC', fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 8 }}>Response Time</div>
              <div style={{ 
                color: '#67E8F9', 
                fontSize: 26, 
                fontWeight: 800, 
                marginBottom: 6,
                fontFamily: '"Manrope", sans-serif'
              }}>Within 2 hrs</div>
              <div style={{ color: 'rgba(224,242,255,0.55)', fontSize: 14.5 }}>During business hours · Mon–Sat</div>
            </div>

            {/* Social row */}
            <div style={{ 
              padding: '24px 32px', 
              background: 'rgba(139,92,246,0.08)', 
              border: '1px solid rgba(139,92,246,0.2)', 
              borderRadius: 20 
            }}>
              <div style={{ 
                color: '#A5F3FC', 
                fontSize: 12, 
                fontWeight: 700, 
                letterSpacing: '1.5px', 
                textTransform: 'uppercase', 
                marginBottom: 16 
              }}>Follow Us</div>
              <div style={{ display: 'flex', gap: 12 }}>
                {[
                  { label: 'LinkedIn', path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
                  { label: 'Instagram', extra: true },
                  { label: 'X', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.261 5.632 5.903-5.632Zm-1.161 17.52h1.833L7.084 4.126H5.117z', fill: true },
                ].map(icon => (
                  <a key={icon.label} href="#" style={{
                    width: 46, 
                    height: 46, 
                    borderRadius: 12,
                    background: 'rgba(15,23,42,0.8)',
                    border: '1px solid rgba(165,243,252,0.15)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    textDecoration: 'none', 
                    transition: 'all 0.25s',
                  }}
                    onMouseEnter={e => { 
                      (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(139,92,246,0.25)'; 
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = '#A855F7'; 
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.08)'; 
                    }}
                    onMouseLeave={e => { 
                      (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(15,23,42,0.8)'; 
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(165,243,252,0.15)'; 
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)'; 
                    }}
                  >
                    {icon.extra ? (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#67E8F9" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                      </svg>
                    ) : icon.fill ? (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="#67E8F9"><path d={icon.path}/></svg>
                    ) : (
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={icon.path}/>
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <style>{`
        @keyframes sparkle {
          0% { opacity: 0.5; }
          50% { opacity: 0.85; }
          100% { opacity: 0.5; }
        }

        ::placeholder { 
          color: rgba(165, 243, 252, 0.3) !important; 
        }
        
        @media (max-width: 900px) {
          section:last-of-type > div { 
            grid-template-columns: 1fr !important; 
          }
        }
      `}</style>

    </main>
  );
}