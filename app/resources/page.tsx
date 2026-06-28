'use client';

const features = [
  {
    eyebrow: 'PAID MEDIA MASTERY',
    title: 'Campaigns built to convert, optimised to scale.',
    body: `Our paid media playbooks go beyond basic setup. We document every bidding strategy, audience segmentation technique, and creative framework our team uses to run high-ROAS campaigns across Google, Meta, and TikTok. From first-click attribution to budget pacing—every decision is explained.`,
    link: { label: 'Download the 2025 Playbook', href: '#' },
    mockup: 'paid-media',
    imageLeft: false,
  },
  {
    eyebrow: 'SEO DEEP DIVES',
    title: 'Rank for the keywords that actually drive revenue.',
    body: `Cut through the noise with our complete SEO strategy guides. Whether you are targeting competitive regulated markets like iGaming or scaling organic for an e-commerce brand, our deep dives cover technical audits, link acquisition, content strategy, and the AI-search landscape that is reshaping how brands get discovered.`,
    link: { label: 'Read the SEO Guide', href: '#' },
    mockup: 'seo',
    imageLeft: true,
  },
  {
    eyebrow: 'PERFORMANCE BENCHMARKS',
    title: 'Know exactly where your numbers stand.',
    body: `Our quarterly benchmark reports aggregate anonymised data across 12 verticals—so you can compare your CPCs, CTRs, and conversion rates against real industry baselines, not guesswork. Paired with our KPI tracking checklists, you will always know which metrics move the needle and which ones are just vanity.`,
    link: { label: 'Get the Q1 2025 Benchmarks', href: '#' },
    mockup: 'benchmarks',
    imageLeft: false,
  },
  {
    eyebrow: 'AUTOMATION & MARTECH',
    title: 'Build marketing systems that work while you sleep.',
    body: `Our HubSpot and Salesforce setup guides walk you through lead scoring, automated nurture sequences, CRM hygiene, and multi-touch attribution—step by step. Stop patching tools together and start running a marketing stack that closes the loop between awareness and revenue.`,
    link: { label: 'Explore the Masterclass', href: '#' },
    mockup: 'automation',
    imageLeft: true,
  },
];

const MockupPaidMedia = () => (
  <div style={{ background: '#1A1F2E', borderRadius: 12, padding: 24, border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Inter, sans-serif' }}>
    <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
      {['#FF5C28','#F59E0B','#10B981'].map((c,i) => <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
    </div>
    <div style={{ fontSize: 11, color: '#8896AB', marginBottom: 12, letterSpacing: '0.5px' }}>CAMPAIGN PERFORMANCE — GOOGLE ADS</div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 18 }}>
      {[{ label: 'ROAS', val: '6.4×', up: true }, { label: 'CPC', val: '$0.82', up: false }, { label: 'CVR', val: '4.7%', up: true }].map((m, i) => (
        <div key={i} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: '12px 14px' }}>
          <div style={{ color: '#8896AB', fontSize: 10, marginBottom: 4 }}>{m.label}</div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>{m.val}</div>
          <div style={{ color: m.up ? '#10B981' : '#FF5C28', fontSize: 10, marginTop: 2 }}>{m.up ? '▲' : '▼'} vs last period</div>
        </div>
      ))}
    </div>
    <div style={{ background: 'rgba(255,92,40,0.08)', borderRadius: 8, padding: '10px 14px', border: '1px solid rgba(255,92,40,0.2)' }}>
      <div style={{ color: '#FF7A50', fontSize: 11, fontWeight: 600 }}>✓ Budget pacing on track · Smart bidding active</div>
    </div>
  </div>
);

const MockupSEO = () => (
  <div style={{ background: '#1A1F2E', borderRadius: 12, padding: 24, border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Inter, sans-serif' }}>
    <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
      {['#FF5C28','#F59E0B','#10B981'].map((c,i) => <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
    </div>
    <div style={{ fontSize: 11, color: '#8896AB', marginBottom: 14, letterSpacing: '0.5px' }}>ORGANIC VISIBILITY TRACKER</div>
    {[
      { kw: 'performance marketing agency', pos: 3, vol: '8.1K' },
      { kw: 'igaming seo strategy', pos: 1, vol: '2.4K' },
      { kw: 'paid media playbook 2025', pos: 2, vol: '1.8K' },
    ].map((row, i) => (
      <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
        <span style={{ color: '#CBD2DA', fontSize: 12, flex: 1 }}>{row.kw}</span>
        <span style={{ color: '#10B981', fontWeight: 700, fontSize: 13, minWidth: 28, textAlign: 'center' }}>#{row.pos}</span>
        <span style={{ color: '#8896AB', fontSize: 11, minWidth: 44, textAlign: 'right' }}>{row.vol}</span>
      </div>
    ))}
    <div style={{ marginTop: 14, padding: '8px 12px', background: 'rgba(16,185,129,0.08)', borderRadius: 6, border: '1px solid rgba(16,185,129,0.2)' }}>
      <span style={{ color: '#10B981', fontSize: 11, fontWeight: 600 }}>↑ 38 positions gained this month</span>
    </div>
  </div>
);

const MockupBenchmarks = () => (
  <div style={{ background: '#1A1F2E', borderRadius: 12, padding: 24, border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Inter, sans-serif' }}>
    <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
      {['#FF5C28','#F59E0B','#10B981'].map((c,i) => <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
    </div>
    <div style={{ fontSize: 11, color: '#8896AB', marginBottom: 14, letterSpacing: '0.5px' }}>Q1 2025 INDUSTRY BENCHMARKS</div>
    {[
      { vertical: 'E-Commerce', cpc: '$0.74', ctr: '2.3%', cvr: '3.8%' },
      { vertical: 'B2B SaaS', cpc: '$3.20', ctr: '1.1%', cvr: '2.1%' },
      { vertical: 'iGaming', cpc: '$1.86', ctr: '1.9%', cvr: '4.4%' },
      { vertical: 'Finance', cpc: '$4.50', ctr: '0.9%', cvr: '1.7%' },
    ].map((row, i) => (
      <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 8, padding: '9px 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none', alignItems: 'center' }}>
        <span style={{ color: '#CBD2DA', fontSize: 11 }}>{row.vertical}</span>
        <span style={{ color: '#FF7A50', fontSize: 12, fontWeight: 600, textAlign: 'center' }}>{row.cpc}</span>
        <span style={{ color: '#F59E0B', fontSize: 12, fontWeight: 600, textAlign: 'center' }}>{row.ctr}</span>
        <span style={{ color: '#10B981', fontSize: 12, fontWeight: 600, textAlign: 'center' }}>{row.cvr}</span>
      </div>
    ))}
  </div>
);

const MockupAutomation = () => (
  <div style={{ background: '#1A1F2E', borderRadius: 12, padding: 24, border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Inter, sans-serif' }}>
    <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
      {['#FF5C28','#F59E0B','#10B981'].map((c,i) => <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
    </div>
    <div style={{ fontSize: 11, color: '#8896AB', marginBottom: 14, letterSpacing: '0.5px' }}>LEAD NURTURE WORKFLOW</div>
    {[
      { step: '01', label: 'Lead captured via form', status: 'done', color: '#10B981' },
      { step: '02', label: 'Enriched via Clearbit + HubSpot', status: 'done', color: '#10B981' },
      { step: '03', label: 'Scored: 72 / 100 → MQL', status: 'active', color: '#FF5C28' },
      { step: '04', label: 'Sequence: 5-email nurture starts', status: 'pending', color: '#8896AB' },
    ].map((s, i) => (
      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
        <div style={{ width: 24, height: 24, borderRadius: '50%', background: `${s.color}20`, border: `1px solid ${s.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: s.color, flexShrink: 0 }}>{s.step}</div>
        <span style={{ color: s.status === 'pending' ? '#4A5568' : '#CBD2DA', fontSize: 12 }}>{s.label}</span>
        {s.status === 'active' && <span style={{ marginLeft: 'auto', fontSize: 9, fontWeight: 700, color: '#FF5C28', background: 'rgba(255,92,40,0.12)', padding: '2px 7px', borderRadius: 4 }}>LIVE</span>}
      </div>
    ))}
  </div>
);

const mockupMap: Record<string, React.ReactNode> = {
  'paid-media': <MockupPaidMedia />,
  'seo': <MockupSEO />,
  'benchmarks': <MockupBenchmarks />,
  'automation': <MockupAutomation />,
};

export default function ResourcesPage() {
  return (
    <main style={{ background: '#141820', minHeight: '100vh' }}>

      {/* ── HERO ── */}
      <section style={{ background: 'linear-gradient(180deg, #0D1117 0%, #141820 100%)', padding: '140px 48px 100px', position: 'relative', overflow: 'hidden' }}>
        {/* Top orange bar — like NP Digital */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: '#FF5C28' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Eyebrow */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
            <span style={{ color: '#FF5C28', fontSize: 13, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>
              NEXAGROWTH RESOURCES
            </span>
          </div>

          {/* Big headline — NP Digital style */}
          <h1 style={{
            fontFamily: '"Manrope", sans-serif',
            fontSize: 'clamp(38px, 6vw, 76px)',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.06,
            letterSpacing: '-2px',
            maxWidth: 820,
            marginBottom: 32,
          }}>
            Harnessing the power of data and AI to drive stronger performance.
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 18, lineHeight: 1.8, maxWidth: 560, marginBottom: 44, fontFamily: 'Inter, sans-serif' }}>
            Playbooks, deep dives, templates and benchmark reports from our performance marketing team — built from real campaigns, not theory.
          </p>

          <a href="#resources" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '15px 32px', fontSize: 15, borderRadius: 4 }}>
            Explore all resources
          </a>

          {/* Feature bullets — like NP Digital below CTA */}
          <div style={{ marginTop: 64, display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 640 }}>
            {[
              { title: 'ADVANCED INSIGHTS', body: 'We leverage real campaign data to produce guides and playbooks that reflect how top agencies actually work—not generic best-practice recycled from blogs.' },
              { title: 'PREDICTABLE GROWTH', body: 'Our benchmark reports and KPI guides give you the external reference points needed to forecast performance and set realistic, defensible targets.' },
              { title: 'READY-TO-USE TEMPLATES', body: 'Audit checklists, campaign setup sheets, and strategy frameworks you can deploy immediately—built for speed without cutting corners on rigour.' },
            ].map((b, i) => (
              <div key={i}>
                <div style={{ color: '#FF5C28', fontSize: 12, fontWeight: 700, letterSpacing: '1.2px', marginBottom: 6, fontFamily: 'Inter, sans-serif' }}>{b.title}</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div style={{ width: 3, height: 'auto', background: '#FF5C28', borderRadius: 2, flexShrink: 0, minHeight: 18 }} />
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, lineHeight: 1.75, fontFamily: 'Inter, sans-serif' }}>{b.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ALTERNATING FEATURE BLOCKS ── */}
      <div id="resources">
        {features.map((f, idx) => (
          <section
            key={idx}
            style={{
              background: idx % 2 === 0 ? '#141820' : '#111520',
              padding: '100px 48px',
              borderTop: '1px solid rgba(255,255,255,0.05)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Subtle glow */}
            <div style={{
              position: 'absolute',
              [f.imageLeft ? 'right' : 'left']: '-100px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: 500,
              height: 400,
              background: 'radial-gradient(ellipse, rgba(255,92,40,0.06) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div style={{
              maxWidth: 1200,
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 80,
              alignItems: 'center',
              direction: f.imageLeft ? 'rtl' : 'ltr',
            }}>
              {/* Text block */}
              <div style={{ direction: 'ltr' }}>
                <div style={{ color: '#FF5C28', fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', marginBottom: 20, fontFamily: 'Inter, sans-serif' }}>
                  {f.eyebrow}
                </div>
                {/* Orange underline accent — NP Digital signature */}
                <h2 style={{
                  fontFamily: '"Manrope", sans-serif',
                  fontSize: 'clamp(26px, 3vw, 44px)',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  letterSpacing: '-1px',
                  marginBottom: 16,
                }}>
                  {f.title}
                </h2>
                <div style={{ width: 48, height: 3, background: '#FF5C28', borderRadius: 2, marginBottom: 24 }} />
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 15, lineHeight: 1.85, marginBottom: 32, fontFamily: 'Inter, sans-serif' }}>
                  {f.body}
                </p>
                <a
                  href={f.link.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#FF5C28',
                    fontSize: 14,
                    fontWeight: 700,
                    fontFamily: 'Inter, sans-serif',
                    textDecoration: 'none',
                    borderBottom: '1.5px solid #FF5C28',
                    paddingBottom: 2,
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.75'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
                >
                  {f.link.label} →
                </a>
              </div>

              {/* Mockup block */}
              <div style={{ direction: 'ltr' }}>
                <div style={{
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 16,
                  overflow: 'hidden',
                  boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
                  background: '#1A1F2E',
                }}>
                  <div style={{ background: '#111520', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {['#FF5C28','#F59E0B','#10B981'].map((c,j) => <div key={j} style={{ width: 8, height: 8, borderRadius: '50%', background: c, opacity: 0.7 }} />)}
                    </div>
                    <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: 4, height: 16, maxWidth: 240 }} />
                  </div>
                  <div style={{ padding: 20 }}>
                    {mockupMap[f.mockup]}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ── NEWSLETTER CTA — dark, bold, NP Digital style ── */}
      <section style={{ background: '#0D1117', padding: '100px 48px', borderTop: '4px solid #FF5C28', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 500, height: 400, background: 'radial-gradient(ellipse, rgba(255,92,40,0.10) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <div style={{ color: '#FF5C28', fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', marginBottom: 20, fontFamily: 'Inter, sans-serif' }}>STAY AHEAD</div>
          <h2 style={{ fontFamily: '"Manrope", sans-serif', fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 800, color: '#fff', marginBottom: 16, lineHeight: 1.1, letterSpacing: '-1px' }}>
            Get weekly marketing<br />insights in your inbox.
          </h2>
          <div style={{ width: 48, height: 3, background: '#FF5C28', borderRadius: 2, marginBottom: 24 }} />
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, lineHeight: 1.75, marginBottom: 36, fontFamily: 'Inter, sans-serif' }}>
            Join 12,000+ marketers who receive our weekly digest of performance tips, case studies, and growth strategies.
          </p>
          <div style={{ display: 'flex', gap: 0, maxWidth: 480 }}>
            <input
              type="email"
              placeholder="Enter your email address"
              style={{
                flex: 1,
                padding: '14px 18px',
                border: '1.5px solid rgba(255,255,255,0.15)',
                borderRight: 'none',
                background: 'rgba(255,255,255,0.05)',
                color: '#fff',
                fontSize: 14,
                outline: 'none',
                fontFamily: 'Inter, sans-serif',
                borderRadius: '4px 0 0 4px',
              }}
            />
            <button
              style={{
                background: '#FF5C28',
                color: '#fff',
                padding: '14px 24px',
                border: 'none',
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                borderRadius: '0 4px 4px 0',
                whiteSpace: 'nowrap',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#E04718'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#FF5C28'; }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}