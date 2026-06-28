'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'iGaming', href: '/igaming' },
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/resources' },
  { label: 'We Are Hiring', href: '/careers', highlight: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(16px)',
      borderBottom: scrolled ? '1px solid #E2E6EC' : '1px solid rgba(226,230,236,0.5)',
      boxShadow: scrolled ? '0 2px 16px rgba(13,17,23,0.06)' : 'none',
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <img
            src="/ryt-logo.png"
            alt="RYT Agency Logo"
            style={{ width: 38, height: 38, objectFit: 'contain', borderRadius: 6 }}
          />
          <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 19, color: '#0D1117', letterSpacing: '-0.5px' }}>
            RYT <span style={{ color: '#2B2BFF' }}>AGENCY</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }} id="nav-desktop">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href} style={{
              padding: '7px 14px', borderRadius: 7, fontSize: 14, fontWeight: 500,
              color: l.highlight ? '#FF5C28' : '#4A5568',
              textDecoration: 'none', transition: 'all 0.2s',
              fontFamily: 'Inter, sans-serif',
            }}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA + mobile toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link href="/contact" className="btn-primary" style={{ padding: '9px 20px', fontSize: 14 }}>
            Get Free Consultation
          </Link>
          <button onClick={() => setOpen(!open)} id="mobile-btn" style={{ background: 'none', border: 'none', color: '#4A5568', cursor: 'pointer', padding: 4 }}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{ background: '#fff', borderTop: '1px solid #E2E6EC', padding: '12px 28px 20px' }}>
          {navLinks.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display: 'block', padding: '11px 0', fontSize: 15, fontWeight: 500,
              color: l.highlight ? '#FF5C28' : '#0D1117', textDecoration: 'none',
              borderBottom: '1px solid #F0F2F5',
            }}>{l.label}</Link>
          ))}
          <Link href="/contact" className="btn-primary" onClick={() => setOpen(false)} style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
            Get Free Consultation
          </Link>
        </div>
      )}

      <style>{`
        #nav-desktop { display: flex; }
        #mobile-btn { display: none; }
        @media (max-width: 900px) {
          #nav-desktop { display: none !important; }
          #mobile-btn { display: block !important; }
        }
        a[href]:hover { color: #FF5C28 !important; }
      `}</style>
    </nav>
  );
}