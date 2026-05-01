import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navLinks = [
  { label: 'Home', page: 'home' },
  { label: 'Collections', page: 'collections' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = (page: string) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 500,
          transition: 'all 0.4s ease',
          backgroundColor: scrolled ? 'rgba(15,14,17,0.96)' : 'rgba(15,14,17,0.6)',
          backdropFilter: 'blur(12px)',
          borderBottom: scrolled ? '1px solid rgba(201,169,110,0.12)' : '1px solid transparent',
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
            {/* Logo */}
            <button
              onClick={() => nav('home')}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '2px',
              }}
            >
              <span style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.7rem',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #c9a96e 0%, #f0d9a0 50%, #c9a96e 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '0.12em',
                lineHeight: 1,
              }}>
                ZARRIN
              </span>
              <span style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.52rem',
                letterSpacing: '0.3em',
                color: '#9a9080',
                textTransform: 'uppercase',
                fontWeight: 400,
              }}>
                Fine Jewellery
              </span>
            </button>

            {/* Desktop Nav */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }} className="desktop-nav">
              {navLinks.map(link => (
                <button
                  key={link.page}
                  onClick={() => nav(link.page)}
                  className={`nav-link ${currentPage === link.page ? 'active' : ''}`}
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right icons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <button
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#9a9080',
                  transition: 'color 0.3s',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                onMouseLeave={e => (e.currentTarget.style.color = '#9a9080')}
                aria-label="Search"
              >
                <Search size={18} strokeWidth={1.5} />
              </button>

              <button
                onClick={() => nav('cart')}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#9a9080',
                  transition: 'color 0.3s',
                  padding: '4px',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                onMouseLeave={e => (e.currentTarget.style.color = '#9a9080')}
                aria-label="Cart"
              >
                <ShoppingBag size={18} strokeWidth={1.5} />
                {count > 0 && (
                  <span className="cart-badge">{count}</span>
                )}
              </button>

              {/* Mobile burger */}
              <button
                className="mobile-menu-btn"
                onClick={() => setMenuOpen(o => !o)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#9a9080',
                  padding: '4px',
                  display: 'none',
                }}
                aria-label="Menu"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Top gold line */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(201,169,110,0.5), transparent)',
        }} />
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: '72px',
          left: 0,
          right: 0,
          background: 'rgba(15,14,17,0.98)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(201,169,110,0.15)',
          zIndex: 499,
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          animation: 'slideUp 0.3s ease',
        }}>
          {navLinks.map(link => (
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
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: currentPage === link.page ? '#c9a96e' : '#9a9080',
                padding: '8px 0',
                borderBottom: '1px solid rgba(201,169,110,0.08)',
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => nav('cart')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'left',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#9a9080',
              padding: '8px 0',
            }}
          >
            Cart {count > 0 && `(${count})`}
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
