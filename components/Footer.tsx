interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const nav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      position: 'relative',
      zIndex: 10,
      background: 'rgba(10,9,12,0.95)',
      borderTop: '1px solid rgba(201,169,110,0.12)',
      padding: '60px 24px 30px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.8rem',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #c9a96e 0%, #f0d9a0 50%, #c9a96e 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '0.12em',
              marginBottom: '8px',
            }}>
              ZARRIN
            </div>
            <div style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.55rem',
              letterSpacing: '0.3em',
              color: '#9a9080',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}>
              Fine Jewellery
            </div>
            <p style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.75rem',
              lineHeight: 1.8,
              color: '#6a6060',
              maxWidth: '220px',
            }}>
              Where Persian artistry meets modern luxury. Each piece is a testament to centuries of craftsmanship.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#c9a96e',
              marginBottom: '20px',
              fontWeight: 500,
            }}>
              Explore
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Home', page: 'home' },
                { label: 'Collections', page: 'collections' },
                { label: 'About Us', page: 'about' },
                { label: 'Contact', page: 'contact' },
              ].map(link => (
                <button
                  key={link.page}
                  onClick={() => nav(link.page)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '0.75rem',
                    color: '#6a6060',
                    letterSpacing: '0.05em',
                    transition: 'color 0.3s',
                    padding: 0,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#6a6060')}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#c9a96e',
              marginBottom: '20px',
              fontWeight: 500,
            }}>
              Services
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Bespoke Design', 'Ring Resizing', 'Jewellery Cleaning', 'Insurance Appraisal', 'Gift Wrapping', 'Returns & Exchanges'].map(s => (
                <span key={s} style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.75rem',
                  color: '#6a6060',
                  letterSpacing: '0.05em',
                }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#c9a96e',
              marginBottom: '20px',
              fontWeight: 500,
            }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'hello@zarrin.com' },
                { label: '+44 (0) 20 7946 0321' },
                { label: '42 Bond Street, London W1S 1QR' },
                { label: 'Mon–Sat: 10:00 – 18:00' },
              ].map(item => (
                <span key={item.label} style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.72rem',
                  color: '#6a6060',
                  letterSpacing: '0.03em',
                  lineHeight: 1.6,
                }}>
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.2), transparent)',
          marginBottom: '24px',
        }} />

        {/* Bottom row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.65rem',
            color: '#4a4444',
            letterSpacing: '0.08em',
          }}>
            &copy; 2025 Zarrin Fine Jewellery. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <span key={item} style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.62rem',
                color: '#4a4444',
                letterSpacing: '0.08em',
                cursor: 'pointer',
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
