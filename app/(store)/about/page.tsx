export default function AboutPage() {
  return (
    <div className="container" style={{ padding: '6rem 1rem', minHeight: '80vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3.5rem', background: 'var(--gold-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '2rem', textAlign: 'center' }}>
          Our Heritage
        </h1>
        
        <div style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <p>
            Established with a vision to redefine luxury fashion, DÉVO Dress stands as an emblem of modern sophistication and timeless elegance. We craft garments that are not merely apparel, but works of art designed to highlight individuality, grace, and distinction.
          </p>
          
          <div style={{ borderLeft: '3px solid var(--gold-500)', paddingLeft: '1.5rem', margin: '2rem 0', fontStyle: 'italic', color: 'var(--text-primary)' }}>
            "Fashion is not something that exists in dresses only. Fashion is in the sky, in the street, fashion has to do with ideas, the way we live, what is happening."
          </div>

          <p>
            Every seam, cut, and fabric choice is guided by an uncompromising commitment to detail. From ready-to-wear casual statements to breathtaking evening gowns, our collections blend traditional craftsmanship with contemporary aesthetics.
          </p>
        </div>
      </div>
    </div>
  )
}
