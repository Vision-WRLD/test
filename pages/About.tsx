import { useEffect, useRef } from 'react';
import { Award, Heart, Globe, Gem } from 'lucide-react';

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: 0,
        transform: 'translateY(24px)',
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function About() {
  return (
    <div style={{ position: 'relative', zIndex: 1, paddingTop: '96px' }}>
      {/* Hero */}
      <section style={{
        position: 'relative',
        height: '70vh',
        minHeight: '480px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/about-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.22,
        }} />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(15,14,17,0.4), rgba(15,14,17,0.85))',
        }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '0 24px' }}>
          <div style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.6rem',
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: '#c9a96e',
            marginBottom: '20px',
            opacity: 0,
            animation: 'fadeIn 1s ease 0.3s forwards',
          }}>
            ✦ Our Story ✦
          </div>
          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 400,
            color: '#f5f0e8',
            letterSpacing: '0.05em',
            marginBottom: '24px',
            opacity: 0,
            animation: 'fadeIn 1s ease 0.5s forwards',
          }}>
            Woven in History,<br />
            <span style={{
              background: 'linear-gradient(135deg, #c9a96e, #f0d9a0, #c9a96e)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontStyle: 'italic',
            }}>
              Crafted for Eternity
            </span>
          </h1>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            justifyContent: 'center',
            opacity: 0,
            animation: 'fadeIn 1s ease 0.7s forwards',
          }}>
            <div style={{ width: '50px', height: '1px', background: 'linear-gradient(90deg, transparent, #c9a96e)' }} />
            <div style={{ width: '5px', height: '5px', background: '#c9a96e', transform: 'rotate(45deg)' }} />
            <div style={{ width: '50px', height: '1px', background: 'linear-gradient(90deg, #c9a96e, transparent)' }} />
          </div>
        </div>
      </section>

      {/* Origin story */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '100px 24px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center',
        }} className="about-grid">
          <FadeIn>
            <div>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.6rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: '#c9a96e',
                marginBottom: '20px',
              }}>
                Est. 2005
              </div>
              <h2 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 400,
                color: '#f5f0e8',
                letterSpacing: '0.04em',
                lineHeight: 1.3,
                marginBottom: '28px',
              }}>
                The House of Zarrin
              </h2>
              <div style={{ height: '1px', width: '60px', background: '#c9a96e', marginBottom: '28px' }} />
              <p style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.8rem',
                lineHeight: 2,
                color: '#7a7268',
                marginBottom: '20px',
                letterSpacing: '0.03em',
              }}>
                Zarrin — the Persian word for "golden" — was founded in 2005 by Maryam Zarrin, a jewellery designer born in Isfahan and trained at the Gemological Institute of America and at the prestigious Goldsmiths' Centre in London.
              </p>
              <p style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.8rem',
                lineHeight: 2,
                color: '#7a7268',
                marginBottom: '20px',
                letterSpacing: '0.03em',
              }}>
                Growing up surrounded by the geometric wonder of Persian tilework, the arabesque patterns of ancient mosques, and the rich tradition of Persian metalsmithing, Maryam was determined to bring this heritage into a modern luxury idiom without compromise.
              </p>
              <p style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.8rem',
                lineHeight: 2,
                color: '#7a7268',
                letterSpacing: '0.03em',
              }}>
                Two decades on, Zarrin maintains a single atelier on Bond Street, London, where every piece is still completed by hand. We do not mass-produce. We do not compromise on materials. We believe that a jewel should outlive its wearer and carry stories forward through time.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div style={{ position: 'relative' }}>
              <div style={{
                background: 'rgba(26,24,32,0.8)',
                border: '1px solid rgba(201,169,110,0.15)',
                overflow: 'hidden',
              }}>
                <img
                  src="/images/about-bg.jpg"
                  alt="Zarrin Atelier"
                  style={{ width: '100%', height: '480px', objectFit: 'cover', display: 'block', opacity: 0.8 }}
                />
              </div>
              {/* Floating stat card */}
              <div style={{
                position: 'absolute',
                bottom: '-24px',
                left: '-24px',
                background: 'rgba(15,14,17,0.95)',
                border: '1px solid rgba(201,169,110,0.25)',
                padding: '24px 28px',
                backdropFilter: 'blur(12px)',
              }}>
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '2.4rem',
                  fontWeight: 600,
                  color: '#c9a96e',
                  lineHeight: 1,
                }}>
                  20+
                </div>
                <div style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#6a6060',
                  marginTop: '6px',
                }}>
                  Years of Mastery
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section style={{
        background: 'rgba(201,169,110,0.02)',
        borderTop: '1px solid rgba(201,169,110,0.08)',
        borderBottom: '1px solid rgba(201,169,110,0.08)',
        padding: '100px 24px',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.6rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: '#c9a96e',
                marginBottom: '16px',
              }}>
                ✦ Our Values ✦
              </div>
              <h2 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 400,
                color: '#f5f0e8',
                letterSpacing: '0.04em',
              }}>
                What We Stand For
              </h2>
            </div>
          </FadeIn>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px',
          }}>
            {[
              {
                icon: <Gem size={28} strokeWidth={1.5} color="#c9a96e" />,
                title: 'Uncompromising Quality',
                desc: 'Every gemstone is hand-selected by our GIA-certified gemologists. We accept only the finest materials.',
              },
              {
                icon: <Heart size={28} strokeWidth={1.5} color="#c9a96e" />,
                title: 'Ethical Sourcing',
                desc: 'All our diamonds are conflict-free. We partner exclusively with Kimberley Process-certified suppliers.',
              },
              {
                icon: <Globe size={28} strokeWidth={1.5} color="#c9a96e" />,
                title: 'Persian Heritage',
                desc: 'Our designs draw on 3,000 years of Persian artistic tradition, reinterpreted for the contemporary collector.',
              },
              {
                icon: <Award size={28} strokeWidth={1.5} color="#c9a96e" />,
                title: 'Lifetime Guarantee',
                desc: 'Every Zarrin piece comes with a lifetime warranty, complimentary cleaning, and free resizing within 90 days.',
              },
            ].map((v, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div style={{
                  padding: '32px 24px',
                  background: 'rgba(26,24,32,0.6)',
                  border: '1px solid rgba(201,169,110,0.08)',
                  textAlign: 'center',
                  transition: 'all 0.4s ease',
                }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(201,169,110,0.04)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,169,110,0.2)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(26,24,32,0.6)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,169,110,0.08)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                    {v.icon}
                  </div>
                  <h3 style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.2rem',
                    fontWeight: 500,
                    color: '#e8e0d0',
                    letterSpacing: '0.04em',
                    marginBottom: '12px',
                  }}>
                    {v.title}
                  </h3>
                  <p style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '0.72rem',
                    color: '#6a6060',
                    lineHeight: 1.8,
                    letterSpacing: '0.03em',
                  }}>
                    {v.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section style={{ padding: '100px 24px', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <FadeIn>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '40px',
          }}>
            {[
              { num: '8,400+', label: 'Pieces Created' },
              { num: '62', label: 'Countries Served' },
              { num: '4.95', label: 'Average Rating' },
              { num: '20', label: 'Years of Craft' },
            ].map((stat, i) => (
              <div key={i} style={{ padding: '16px' }}>
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '3rem',
                  fontWeight: 500,
                  color: '#c9a96e',
                  lineHeight: 1,
                  marginBottom: '12px',
                }}>
                  {stat.num}
                </div>
                <div style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.62rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#6a6060',
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
