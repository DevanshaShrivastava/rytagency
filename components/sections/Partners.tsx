'use client';

const partners = [
  { name: 'Mondelez International', textColor: '#E8302B', style: { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '22px', letterSpacing: '-0.5px' } },
  { name: 'HAVAS', textColor: '#E8302B', style: { fontFamily: '"Arial Black", sans-serif', fontSize: '28px', fontWeight: 900, letterSpacing: '2px' } },
  { name: 'P&G', textColor: '#0071CE', style: { fontFamily: '"Arial Black", sans-serif', fontSize: '26px', fontWeight: 900, letterSpacing: '1px' } },
  { name: 'Coca-Cola', textColor: '#F40009', style: { fontFamily: '"Pacifico", "Brush Script MT", cursive', fontSize: '26px', letterSpacing: '1px' } },
  { name: 'PHILIPS', textColor: '#0B5ED7', style: { fontFamily: '"Arial Black", sans-serif', fontSize: '26px', fontWeight: 900, letterSpacing: '3px' } },
  { name: 'asian paints', textColor: '#FF7C00', style: { fontFamily: 'Inter, sans-serif', fontSize: '18px', fontWeight: 600 } },
  { name: 'tokopedia', textColor: '#42B549', style: { fontFamily: 'Inter, sans-serif', fontSize: '18px', fontWeight: 700 } },
  { name: 'Grab', textColor: '#00B14F', style: { fontFamily: '"Arial Black", sans-serif', fontSize: '26px', fontWeight: 900, letterSpacing: '1px' } },
  { name: 'Google', textColor: '#4285F4', style: { fontFamily: 'Inter, sans-serif', fontSize: '22px', fontWeight: 700 } },
  { name: 'Meta', textColor: '#1877F2', style: { fontFamily: 'Inter, sans-serif', fontSize: '22px', fontWeight: 800, letterSpacing: '-0.5px' } },
  { name: 'TikTok', textColor: '#FFFFFF', style: { fontFamily: '"Arial Black", sans-serif', fontSize: '20px', fontWeight: 800 } },
  { name: 'LinkedIn', textColor: '#0077B5', style: { fontFamily: 'Inter, sans-serif', fontSize: '20px', fontWeight: 800 } },
];

export default function Partners() {
  const doubled = [...partners, ...partners];

  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #0A0E1A 0%, #0D1320 40%, #120B24 100%)',
        padding: '80px 0 90px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle ambient glows */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '15%',
        width: 400,
        height: 300,
        background: 'radial-gradient(ellipse, rgba(90,40,160,0.18) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: 350,
        height: 250,
        background: 'radial-gradient(ellipse, rgba(255,60,40,0.10) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Heading block — left aligned, like Screenshot 1 */}
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 48px', marginBottom: 56 }}>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(26px, 3.5vw, 42px)',
            fontWeight: 800,
            color: '#FFFFFF',
            marginBottom: 16,
            lineHeight: 1.2,
          }}
        >
          Our Trusted Partners
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, maxWidth: 480, lineHeight: 1.7 }}>
          Building success together with our key collaborators, enhancing growth and partnership
        </p>
      </div>

      {/* Auto-scrolling logo strip */}
      <div style={{ overflow: 'hidden', width: '100%', position: 'relative' }}>
        {/* Left edge fade */}
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 140,
          background: 'linear-gradient(to right, #0A0E1A 0%, transparent 100%)',
          zIndex: 2, pointerEvents: 'none',
        }} />
        {/* Right edge fade */}
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 140,
          background: 'linear-gradient(to left, #0A0E1A 0%, transparent 100%)',
          zIndex: 2, pointerEvents: 'none',
        }} />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 80,
            animation: 'marquee 32s linear infinite',
            width: 'max-content',
            padding: '14px 40px',
          }}
        >
          {doubled.map((p, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                flexShrink: 0,
                opacity: 0.85,
                transition: 'opacity 0.2s ease',
                cursor: 'default',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.opacity = '1'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.opacity = '0.85'; }}
            >
              <span
                style={{
                  color: p.textColor,
                  whiteSpace: 'nowrap',
                  display: 'block',
                  ...p.style,
                }}
              >
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}