import { useEffect, useRef } from 'react';
import { ChevronDown, Star, ArrowRight, Shield, Truck, RotateCcw, Award } from 'lucide-react';
import { products } from '../data/products';

interface HomeProps {
  onNavigate: (page: string, payload?: unknown) => void;
}

function FadeInSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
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
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: 0,
        transform: 'translateY(30px)',
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  const featured = products.slice(0, 4);
  const bestsellers = products.filter(p => p.badge === 'Bestseller');

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '120px 24px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background image */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
          zIndex: -1,
        }} />
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(201,169,110,0.04) 0%, transparent 70%)',
          zIndex: -1,
        }} />

        {/* Persian ornament top */}
        <div style={{
          width: '2px',
          height: '60px',
          background: 'linear-gradient(to bottom, transparent, rgba(201,169,110,0.5))',
          margin: '0 auto 24px',
          animation: 'float 3s ease-in-out infinite',
        }} />

        <div style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.65rem',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: '#c9a96e',
          marginBottom: '20px',
          opacity: 0,
          animation: 'fadeIn 1s ease 0.3s forwards',
        }}>
          Est. 2005 — London
        </div>

        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(3rem, 8vw, 6.5rem)',
          fontWeight: 300,
          lineHeight: 1.05,
          letterSpacing: '0.03em',
          color: '#f5f0e8',
          marginBottom: '8px',
          opacity: 0,
          animation: 'fadeIn 1s ease 0.5s forwards',
        }}>
          The Art of
        </h1>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(3rem, 8vw, 6.5rem)',
          fontWeight: 600,
          lineHeight: 1.05,
          letterSpacing: '0.03em',
          background: 'linear-gradient(135deg, #c9a96e 0%, #f0d9a0 50%, #c9a96e 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '28px',
          opacity: 0,
          animation: 'fadeIn 1s ease 0.7s forwards',
        }}>
          Eternal Beauty
        </h1>

        {/* Ornament line */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '28px',
          opacity: 0,
          animation: 'fadeIn 1s ease 0.9s forwards',
        }}>
          <div style={{ width: '60px', height: '1px', background: 'linear-gradient(90deg, transparent, #c9a96e)' }} />
          <div style={{ width: '6px', height: '6px', background: '#c9a96e', transform: 'rotate(45deg)' }} />
          <div style={{ width: '60px', height: '1px', background: 'linear-gradient(90deg, #c9a96e, transparent)' }} />
        </div>

        <p style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: 'clamp(0.8rem, 2vw, 1rem)',
          fontWeight: 300,
          lineHeight: 1.9,
          color: '#9a9080',
          maxWidth: '520px',
          marginBottom: '48px',
          opacity: 0,
          animation: 'fadeIn 1s ease 1.1s forwards',
          letterSpacing: '0.04em',
        }}>
          Where the timeless poetry of Persian artistry meets the precision of modern luxury. Each Zarrin piece is a masterwork, handcrafted for those who understand that true beauty transcends time.
        </p>

        <div style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          opacity: 0,
          animation: 'fadeIn 1s ease 1.3s forwards',
        }}>
          <button className="btn-primary" onClick={() => onNavigate('collections')}>
            Explore Collections
            <ArrowRight size={14} />
          </button>
          <button className="btn-outline" onClick={() => onNavigate('about')}>
            Our Story
          </button>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          opacity: 0,
          animation: 'fadeIn 1s ease 2s forwards',
        }}>
          <span style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.55rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#6a6060',
          }}>
            Scroll
          </span>
          <ChevronDown size={16} color="#c9a96e" style={{ animation: 'float 2s ease-in-out infinite' }} />
        </div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div style={{
        background: 'rgba(201,169,110,0.06)',
        borderTop: '1px solid rgba(201,169,110,0.12)',
        borderBottom: '1px solid rgba(201,169,110,0.12)',
        padding: '14px 0',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{
          display: 'flex',
          gap: '60px',
          animation: 'marquee 30s linear infinite',
          whiteSpace: 'nowrap',
          width: 'max-content',
        }}>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '60px' }}>
              {['Free Shipping on Orders Over £500', 'Handcrafted in London', 'Certified Conflict-Free Diamonds', 'Complimentary Gift Wrapping', 'Lifetime Warranty', 'Persian Artisan Heritage'].map(t => (
                <span key={t} style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#9a9080',
                }}>
                  <span style={{ color: '#c9a96e', marginRight: '10px' }}>✦</span>
                  {t}
                </span>
              ))}
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* ── FEATURED COLLECTIONS ── */}
      <section style={{ padding: '100px 24px', maxWidth: '1300px', margin: '0 auto' }}>
        <FadeInSection>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="section-ornament">
              <span style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.6rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: '#c9a96e',
              }}>
                ✦ Featured ✦
              </span>
            </div>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 400,
              color: '#f5f0e8',
              letterSpacing: '0.05em',
              marginBottom: '16px',
            }}>
              The New Collection
            </h2>
            <p style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.8rem',
              color: '#6a6060',
              letterSpacing: '0.08em',
              maxWidth: '420px',
              margin: '0 auto',
              lineHeight: 1.8,
            }}>
              Each piece in our autumn collection draws inspiration from the ancient Persian garden — a paradise of symmetry and beauty.
            </p>
          </div>
        </FadeInSection>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px',
        }}>
          {featured.map((product, i) => (
            <FadeInSection key={product.id} delay={i * 120}>
              <div
                className="card-glow"
                onClick={() => onNavigate('product', product)}
                style={{
                  background: 'rgba(26,24,32,0.8)',
                  border: '1px solid rgba(201,169,110,0.1)',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {product.badge && (
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: product.badge === 'Sale' ? 'rgba(180,60,60,0.85)' : 'rgba(201,169,110,0.85)',
                    color: product.badge === 'Sale' ? '#fff' : '#0f0e11',
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '0.58rem',
                    fontWeight: 600,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    padding: '4px 10px',
                    zIndex: 2,
                  }}>
                    {product.badge}
                  </div>
                )}
                <div className="zoom-wrapper" style={{ height: '280px' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '0.6rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#c9a96e',
                    marginBottom: '6px',
                  }}>
                    {product.category}
                  </div>
                  <h3 style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.3rem',
                    fontWeight: 500,
                    color: '#e8e0d0',
                    letterSpacing: '0.04em',
                    marginBottom: '4px',
                  }}>
                    {product.name}
                  </h3>
                  <p style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '0.68rem',
                    color: '#6a6060',
                    marginBottom: '12px',
                    lineHeight: 1.6,
                  }}>
                    {product.gemstone}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{
                        fontFamily: 'Cormorant Garamond, serif',
                        fontSize: '1.3rem',
                        fontWeight: 500,
                        color: '#c9a96e',
                      }}>
                        £{product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span style={{
                          fontFamily: 'Montserrat, sans-serif',
                          fontSize: '0.7rem',
                          color: '#5a5050',
                          textDecoration: 'line-through',
                          marginLeft: '8px',
                        }}>
                          £{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={11} fill="#c9a96e" color="#c9a96e" />
                      <span style={{
                        fontFamily: 'Montserrat, sans-serif',
                        fontSize: '0.65rem',
                        color: '#9a9080',
                      }}>
                        {product.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection delay={500}>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <button className="btn-outline" onClick={() => onNavigate('collections')}>
              View All Collections
              <ArrowRight size={14} />
            </button>
          </div>
        </FadeInSection>
      </section>

      {/* ── CATEGORIES BANNER ── */}
      <section style={{
        padding: '0 24px 100px',
        maxWidth: '1300px',
        margin: '0 auto',
      }}>
        <FadeInSection>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
          }}>
            {[
              { label: 'Rings', sub: '24 styles', filter: 'rings', icon: '💍' },
              { label: 'Necklaces', sub: '18 styles', filter: 'necklaces', icon: '📿' },
              { label: 'Bracelets', sub: '15 styles', filter: 'bracelets', icon: '✨' },
              { label: 'Earrings', sub: '22 styles', filter: 'earrings', icon: '💎' },
            ].map((cat) => (
              <button
                key={cat.label}
                onClick={() => onNavigate('collections', { category: cat.filter })}
                style={{
                  background: 'rgba(26,24,32,0.6)',
                  border: '1px solid rgba(201,169,110,0.1)',
                  padding: '40px 24px',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all 0.4s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(201,169,110,0.05)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,169,110,0.3)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(26,24,32,0.6)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,169,110,0.1)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{cat.icon}</div>
                <div style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.4rem',
                  fontWeight: 500,
                  color: '#e8e0d0',
                  letterSpacing: '0.06em',
                  marginBottom: '6px',
                }}>
                  {cat.label}
                </div>
                <div style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.62rem',
                  color: '#c9a96e',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}>
                  {cat.sub}
                </div>
              </button>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* ── BRAND STATEMENT ── */}
      <section style={{
        padding: '100px 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'rgba(201,169,110,0.03)',
        borderTop: '1px solid rgba(201,169,110,0.08)',
        borderBottom: '1px solid rgba(201,169,110,0.08)',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/about-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.06,
          zIndex: 0,
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
          <FadeInSection>
            <div style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.6rem',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: '#c9a96e',
              marginBottom: '24px',
            }}>
              ✦ Our Philosophy ✦
            </div>
            <blockquote style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              color: '#e8e0d0',
              lineHeight: 1.5,
              letterSpacing: '0.02em',
              marginBottom: '32px',
            }}>
              "A jewel is not merely adornment. It is the silent language of devotion, memory, and the enduring human hunger for beauty."
            </blockquote>
            <p style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.75rem',
              color: '#c9a96e',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}>
              — Maryam Zarrin, Founder
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* ── BESTSELLERS ── */}
      <section style={{ padding: '100px 24px', maxWidth: '1300px', margin: '0 auto' }}>
        <FadeInSection>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="section-ornament">
              <span style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.6rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: '#c9a96e',
              }}>
                ✦ Most Loved ✦
              </span>
            </div>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 400,
              color: '#f5f0e8',
              letterSpacing: '0.05em',
            }}>
              Bestsellers
            </h2>
          </div>
        </FadeInSection>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px',
        }}>
          {bestsellers.map((product, i) => (
            <FadeInSection key={product.id} delay={i * 150}>
              <div
                className="card-glow"
                onClick={() => onNavigate('product', product)}
                style={{
                  background: 'rgba(26,24,32,0.8)',
                  border: '1px solid rgba(201,169,110,0.1)',
                  cursor: 'pointer',
                  overflow: 'hidden',
                }}
              >
                <div className="zoom-wrapper" style={{ height: '260px' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.25rem',
                    fontWeight: 500,
                    color: '#e8e0d0',
                    marginBottom: '8px',
                  }}>
                    {product.name}
                  </h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '1.2rem',
                      color: '#c9a96e',
                    }}>
                      £{product.price.toLocaleString()}
                    </span>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={10} fill="#c9a96e" color="#c9a96e" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* ── TRUST BADGES ── */}
      <section style={{
        padding: '80px 24px',
        borderTop: '1px solid rgba(201,169,110,0.08)',
        background: 'rgba(201,169,110,0.02)',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <FadeInSection>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '40px',
              textAlign: 'center',
            }}>
              {[
                { icon: <Shield size={28} strokeWidth={1.5} color="#c9a96e" />, title: 'Conflict-Free', sub: 'Every diamond is ethically sourced and certified' },
                { icon: <Truck size={28} strokeWidth={1.5} color="#c9a96e" />, title: 'Insured Delivery', sub: 'Fully insured worldwide shipping on every order' },
                { icon: <RotateCcw size={28} strokeWidth={1.5} color="#c9a96e" />, title: '30-Day Returns', sub: 'Hassle-free returns within 30 days of purchase' },
                { icon: <Award size={28} strokeWidth={1.5} color="#c9a96e" />, title: 'Lifetime Warranty', sub: 'Complimentary cleaning and maintenance for life' },
              ].map((item, i) => (
                <FadeInSection key={i} delay={i * 100}>
                  <div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'center',
                      marginBottom: '16px',
                    }}>
                      {item.icon}
                    </div>
                    <h4 style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '1.1rem',
                      fontWeight: 500,
                      color: '#e8e0d0',
                      letterSpacing: '0.06em',
                      marginBottom: '8px',
                    }}>
                      {item.title}
                    </h4>
                    <p style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.7rem',
                      color: '#6a6060',
                      lineHeight: 1.7,
                      maxWidth: '200px',
                      margin: '0 auto',
                    }}>
                      {item.sub}
                    </p>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}
