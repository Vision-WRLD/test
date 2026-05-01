import { useState, useMemo } from 'react';
import { Star, SlidersHorizontal, X } from 'lucide-react';
import { products, Product } from '../data/products';

interface CollectionsProps {
  onNavigate: (page: string, payload?: unknown) => void;
  initialCategory?: string;
}

const CATEGORIES = ['All', 'rings', 'necklaces', 'bracelets', 'earrings'];
const TYPES = ['All', 'solitaire', 'halo', 'tennis', 'pendant', 'bangle', 'drop', 'stud', 'cluster'];
const COLOURS = ['All', 'Yellow Gold', 'White Gold', 'Rose Gold', 'Platinum'];
const SIZES_RING = ['All', '5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9'];
const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Most Reviewed', value: 'reviews' },
];

export default function Collections({ onNavigate, initialCategory }: CollectionsProps) {
  const [category, setCategory] = useState(initialCategory || 'All');
  const [type, setType] = useState('All');
  const [colour, setColour] = useState('All');
  const [size, setSize] = useState('All');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== 'All') list = list.filter(p => p.category === category);
    if (type !== 'All') list = list.filter(p => p.type === type);
    if (colour !== 'All') list = list.filter(p => p.colours.some(c => c.name === colour));
    if (size !== 'All') list = list.filter(p => p.sizes.some(s => s.includes(size)));
    list = list.filter(p => p.price <= maxPrice);

    switch (sort) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating':     list.sort((a, b) => b.rating - a.rating); break;
      case 'reviews':    list.sort((a, b) => b.reviews - a.reviews); break;
    }
    return list;
  }, [category, type, colour, size, maxPrice, sort]);

  const FilterPanel = () => (
    <div style={{
      background: 'rgba(26,24,32,0.95)',
      border: '1px solid rgba(201,169,110,0.12)',
      padding: '28px',
      position: 'sticky',
      top: '96px',
      height: 'fit-content',
    }}>
      {/* Category */}
      <FilterSection title="Category">
        {CATEGORIES.map(c => (
          <FilterBtn key={c} label={c === 'All' ? 'All' : c.charAt(0).toUpperCase() + c.slice(1)} active={category === c} onClick={() => setCategory(c)} />
        ))}
      </FilterSection>

      {/* Price */}
      <FilterSection title="Max Price">
        <div style={{ paddingTop: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', color: '#9a9080' }}>£0</span>
            <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', color: '#c9a96e' }}>£{maxPrice.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={500}
            max={10000}
            step={100}
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
          />
        </div>
      </FilterSection>

      {/* Type */}
      <FilterSection title="Type">
        {TYPES.map(t => (
          <FilterBtn key={t} label={t === 'All' ? 'All' : t.charAt(0).toUpperCase() + t.slice(1)} active={type === t} onClick={() => setType(t)} />
        ))}
      </FilterSection>

      {/* Colour */}
      <FilterSection title="Metal Colour">
        {COLOURS.map(c => (
          <FilterBtn key={c} label={c} active={colour === c} onClick={() => setColour(c)} />
        ))}
      </FilterSection>

      {/* Size */}
      <FilterSection title="Ring Size">
        {SIZES_RING.map(s => (
          <FilterBtn key={s} label={s === 'All' ? 'All Sizes' : s} active={size === s} onClick={() => setSize(s)} />
        ))}
      </FilterSection>

      {/* Reset */}
      <button
        onClick={() => { setCategory('All'); setType('All'); setColour('All'); setSize('All'); setMaxPrice(10000); }}
        style={{
          width: '100%',
          background: 'none',
          border: '1px solid rgba(201,169,110,0.2)',
          color: '#9a9080',
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          padding: '10px',
          cursor: 'pointer',
          transition: 'all 0.3s',
          marginTop: '8px',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#c9a96e'; (e.currentTarget as HTMLElement).style.color = '#c9a96e'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,169,110,0.2)'; (e.currentTarget as HTMLElement).style.color = '#9a9080'; }}
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div style={{ position: 'relative', zIndex: 1, paddingTop: '96px', minHeight: '100vh' }}>
      {/* Page header */}
      <div style={{
        textAlign: 'center',
        padding: '60px 24px 48px',
        borderBottom: '1px solid rgba(201,169,110,0.08)',
      }}>
        <div style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.6rem',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: '#c9a96e',
          marginBottom: '16px',
        }}>
          ✦ Zarrin Fine Jewellery ✦
        </div>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
          fontWeight: 400,
          color: '#f5f0e8',
          letterSpacing: '0.05em',
          marginBottom: '16px',
        }}>
          Our Collections
        </h1>
        <p style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.8rem',
          color: '#6a6060',
          maxWidth: '460px',
          margin: '0 auto',
          lineHeight: 1.8,
          letterSpacing: '0.04em',
        }}>
          Discover {products.length} handcrafted pieces, each with a story waiting to be worn.
        </p>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Toolbar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '32px',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <div style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.7rem',
            color: '#6a6060',
            letterSpacing: '0.08em',
          }}>
            Showing <span style={{ color: '#c9a96e' }}>{filtered.length}</span> results
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Mobile filter toggle */}
            <button
              className="mobile-filter-btn"
              onClick={() => setFiltersOpen(o => !o)}
              style={{
                background: 'rgba(26,24,32,0.8)',
                border: '1px solid rgba(201,169,110,0.2)',
                color: '#c9a96e',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                padding: '9px 16px',
                cursor: 'pointer',
                display: 'none',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <SlidersHorizontal size={14} />
              Filters
            </button>
            {/* Sort */}
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              style={{
                background: 'rgba(26,24,32,0.8)',
                border: '1px solid rgba(201,169,110,0.15)',
                color: '#9a9080',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.7rem',
                letterSpacing: '0.08em',
                padding: '9px 32px 9px 14px',
                cursor: 'pointer',
                outline: 'none',
                appearance: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23c9a96e' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 10px center',
              }}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '32px', alignItems: 'start' }} className="collections-grid">
          {/* Desktop filter sidebar */}
          <div className="filter-sidebar">
            <FilterPanel />
          </div>

          {/* Mobile filter overlay */}
          {filtersOpen && (
            <div style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.85)',
              zIndex: 600,
              overflowY: 'auto',
              padding: '80px 20px 40px',
              animation: 'fadeIn 0.3s ease',
            }}>
              <button
                onClick={() => setFiltersOpen(false)}
                style={{
                  position: 'fixed',
                  top: '20px',
                  right: '20px',
                  background: 'rgba(26,24,32,0.9)',
                  border: '1px solid rgba(201,169,110,0.2)',
                  color: '#c9a96e',
                  padding: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 601,
                }}
              >
                <X size={20} />
              </button>
              <div style={{ maxWidth: '400px', margin: '0 auto' }}>
                <FilterPanel />
              </div>
            </div>
          )}

          {/* Product grid */}
          <div>
            {filtered.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '80px 24px',
                color: '#6a6060',
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.5rem',
                fontStyle: 'italic',
              }}>
                No pieces match your selection.
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '20px',
              }}>
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .collections-grid { grid-template-columns: 1fr !important; }
          .filter-sidebar { display: none !important; }
          .mobile-filter-btn { display: flex !important; }
        }
      `}</style>
    </div>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '28px' }}>
      <h4 style={{
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '0.6rem',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: '#c9a96e',
        marginBottom: '14px',
        fontWeight: 500,
      }}>
        {title}
      </h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {children}
      </div>
    </div>
  );
}

function FilterBtn({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? 'rgba(201,169,110,0.12)' : 'transparent',
        border: `1px solid ${active ? 'rgba(201,169,110,0.6)' : 'rgba(201,169,110,0.15)'}`,
        color: active ? '#c9a96e' : '#6a6060',
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '0.65rem',
        letterSpacing: '0.08em',
        padding: '5px 12px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,169,110,0.4)'; (e.currentTarget as HTMLElement).style.color = '#9a9080'; }}}
      onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,169,110,0.15)'; (e.currentTarget as HTMLElement).style.color = '#6a6060'; }}}
    >
      {label}
    </button>
  );
}

function ProductCard({ product, onNavigate }: { product: Product; onNavigate: (page: string, payload?: unknown) => void }) {
  return (
    <div
      className="card-glow"
      onClick={() => onNavigate('product', product)}
      style={{
        background: 'rgba(26,24,32,0.8)',
        border: '1px solid rgba(201,169,110,0.08)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        animation: 'fadeIn 0.5s ease',
      }}
    >
      {product.badge && (
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          background: product.badge === 'Sale'
            ? 'rgba(180,60,60,0.9)'
            : product.badge === 'Limited Edition'
            ? 'rgba(100,70,140,0.9)'
            : 'rgba(201,169,110,0.9)',
          color: product.badge === 'Sale' || product.badge === 'Limited Edition' ? '#fff' : '#0f0e11',
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.55rem',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          padding: '3px 9px',
          zIndex: 2,
        }}>
          {product.badge}
        </div>
      )}
      <div className="zoom-wrapper" style={{ height: '260px' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div style={{ padding: '18px' }}>
        <div style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.58rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#c9a96e',
          marginBottom: '5px',
        }}>
          {product.category} · {product.type}
        </div>
        <h3 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '1.2rem',
          fontWeight: 500,
          color: '#e8e0d0',
          letterSpacing: '0.04em',
          marginBottom: '4px',
        }}>
          {product.name}
        </h3>
        <p style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.65rem',
          color: '#5a5050',
          marginBottom: '12px',
          lineHeight: 1.5,
        }}>
          {product.material}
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
                fontSize: '0.65rem',
                color: '#4a4040',
                textDecoration: 'line-through',
                marginLeft: '8px',
              }}>
                £{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
            <Star size={10} fill="#c9a96e" color="#c9a96e" />
            <span style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.62rem',
              color: '#9a9080',
            }}>
              {product.rating} ({product.reviews})
            </span>
          </div>
        </div>
        {/* Colour swatches */}
        <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
          {product.colours.slice(0, 3).map(c => (
            <div
              key={c.name}
              title={c.name}
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: c.hex,
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
