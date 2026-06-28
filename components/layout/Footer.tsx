import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

const SocialLinkedin = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8896AB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const SocialX = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="#8896AB">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.261 5.632 5.903-5.632Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const SocialYoutube = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8896AB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
);
const SocialInstagram = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8896AB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const services = ['Paid Media', 'PPC Marketing', 'Mobile Performance', 'Content Marketing', 'SEO Services', 'Marketing Automation', 'DSP Programmatic'];
const company = ['About Us', 'Resources', 'Case Studies', 'Blog', 'Insights', 'We Are Hiring'];
const solutions = ['iGaming Marketing', 'Casino PPC', 'Player Acquisition', 'Affiliate Marketing', 'CRM Automation'];

export default function Footer() {
  return (
    <footer style={{ background: '#0D1117', color: '#fff', position: 'relative', zIndex: 1 }}>
      <style>{`
        .f-link { color: #8896AB; font-size: 14px; display: block; margin-bottom: 10px; text-decoration: none; transition: color 0.2s; line-height: 1.5; }
        .f-link:hover { color: #FF5C28; }
        .f-social { width: 36px; height: 36px; border-radius: 8px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; transition: all 0.2s; text-decoration: none; }
        .f-social:hover { background: rgba(255,92,40,0.15); border-color: rgba(255,92,40,0.4); }
      `}</style>

      {/* Top CTA bar */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '52px 28px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 28 }}>
          <div>
            <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 26, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Ready to scale your business?</h3>
            <p style={{ color: '#8896AB', fontSize: 15 }}>Get a free consultation and a customized digital marketing strategy.</p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary">Get Free Consultation</Link>
            <Link href="/contact" className="btn-outline-inv">Request a Proposal</Link>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '60px 28px 44px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 48 }}>
        {/* Brand */}
        <div>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 18 }}>
            <img
              src="/ryt-logo.png"
              alt="RYT Agency Logo"
              style={{ width: 36, height: 36, objectFit: 'contain', borderRadius: 6, filter: 'brightness(0) invert(1)' }}
            />
            <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 18, color: '#fff' }}>
              RYT <span style={{ color: '#5A5AFF' }}>AGENCY</span>
            </span>
          </Link>
          <p style={{ color: '#8896AB', fontSize: 14, lineHeight: 1.75, marginBottom: 22 }}>
            Performance-driven digital marketing helping businesses achieve sustainable, measurable growth.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            {[SocialLinkedin, SocialX, SocialYoutube, SocialInstagram].map((Icon, i) => (
              <a key={i} href="#" className="f-social">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: 18, fontSize: 12, letterSpacing: '1px', textTransform: 'uppercase' }}>Services</h4>
          {services.map(s => <Link key={s} href="/services" className="f-link">{s}</Link>)}
        </div>

        {/* Company */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: 18, fontSize: 12, letterSpacing: '1px', textTransform: 'uppercase' }}>Company</h4>
          {company.map(s => <Link key={s} href="#" className="f-link">{s}</Link>)}
        </div>

        {/* iGaming */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: 18, fontSize: 12, letterSpacing: '1px', textTransform: 'uppercase' }}>iGaming</h4>
          {solutions.map(s => <Link key={s} href="/igaming" className="f-link">{s}</Link>)}
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ color: '#fff', fontWeight: 700, marginBottom: 18, fontSize: 12, letterSpacing: '1px', textTransform: 'uppercase' }}>Contact</h4>
          {[
            { icon: Mail, text: 'hello@rytagency.com' },
            { icon: Phone, text: '+1 (800) 123-4567' },
            { icon: MapPin, text: 'New York, NY 10001' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 14 }}>
              <Icon size={14} color="#FF5C28" style={{ marginTop: 2, flexShrink: 0 }} />
              <span style={{ color: '#8896AB', fontSize: 14, lineHeight: 1.5 }}>{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '18px 28px', maxWidth: 1240, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <p style={{ color: '#4A5568', fontSize: 13 }}>© {new Date().getFullYear()} RYT Agency. All rights reserved.</p>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(t => (
            <Link key={t} href="#" style={{ color: '#4A5568', fontSize: 13, textDecoration: 'none', transition: 'color 0.2s' }}>{t}</Link>
          ))}
        </div>
      </div>
    </footer>
  );
}