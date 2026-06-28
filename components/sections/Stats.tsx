'use client';

const stats = [
  { value: '500+', label: 'Clients Worldwide', sub: 'across 40+ countries' },
  { value: '$2.4B', label: 'Revenue Generated', sub: 'for our clients' },
  { value: '98%', label: 'Client Retention', sub: 'industry-leading rate' },
  { value: '12+', label: 'Years Experience', sub: 'in performance marketing' },
];

export default function Stats() {
  return (
    <section className="section" style={{ padding: '0', background: '#0D1117', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            textAlign: 'center', padding: '52px 24px',
            borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
            position: 'relative',
          }}>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(36px, 4vw, 50px)', marginBottom: 8, color: '#FF5C28' }}>{s.value}</div>
            <div style={{ color: '#fff', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{s.label}</div>
            <div style={{ color: '#8896AB', fontSize: 13 }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
