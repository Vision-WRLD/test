import { useState, useRef, useCallback } from 'react';
import { Star, ShoppingBag, Heart, ChevronLeft, ZoomIn, Shield, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductPageProps {
  product: Product;
  onNavigate: (page: string, payload?: unknown) => void;
  onToast: (msg: string) => void;
}

export default function ProductPage({ product, onNavigate, onToast }: ProductPageProps) {
  const { addItem } = useCart();
  const [selectedColour, setSelectedColour] = useState(product.colours[0].name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [mainImage, setMainImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [wishlist, setWishlist] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [_lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [showLens, setShowLens] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);

  const allImages = product.images.length > 0 ? product.images : [product.image];

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current || !lensRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const lensW = 120, lensH = 120;
    const lx = Math.max(lensW / 2, Math.min(x, rect.width - lensW / 2));
    const ly = Math.max(lensH / 2, Math.min(y, rect.height - lensH / 2));
    setLensPos({ x: lx, y: ly });

    // Move zoomed backdrop
    const ratioX = x / rect.width;
    const ratioY = y / rect.height;
    const lens = lensRef.current;
    lens.style.left = `${lx - lensW / 2}px`;
    lens.style.top = `${ly - lensH / 2}px`;
    lens.style.backgroundPosition = `${ratioX * 100}% ${ratioY * 100}%`;
  }, []);

  const handleAddToCart = () => {
    addItem(product, selectedColour, selectedSize, qty);
    onToast(`${product.name} added to your bag`);
  };

  return (
    <div style={{ position: 'relative', zIndex: 1, paddingTop: '96px', minHeight: '100vh' }}>
      {/* Breadcrumb */}
      <div style={{
        maxWidth: '1300px',
        margin: '0 auto',
        padding: '20px 24px 0',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <button
          onClick={() => onNavigate('collections')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#6a6060',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.68rem',
            letterSpacing: '0.1em',
            transition: 'color 0.3s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
          onMouseLeave={e => (e.currentTarget.style.color = '#6a6060')}
        >
          <ChevronLeft size={14} /> Collections
        </button>
        <span style={{ color: '#3a3434', fontSize: '0.6rem' }}>/</span>
        <span style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.68rem',
          color: '#c9a96e',
          letterSpacing: '0.08em',
        }}>
          {product.name}
        </span>
      </div>

      <div style={{
        maxWidth: '1300px',
        margin: '0 auto',
        padding: '40px 24px 80px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        alignItems: 'start',
      }} className="product-layout">
        {/* ── Left: Images ── */}
        <div>
          {/* Main image with magnifier */}
          <div
            ref={imgRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setShowLens(true)}
            onMouseLeave={() => setShowLens(false)}
            style={{
              position: 'relative',
              background: 'rgba(26,24,32,0.8)',
              border: '1px solid rgba(201,169,110,0.12)',
              overflow: 'hidden',
              cursor: 'crosshair',
              marginBottom: '16px',
            }}
          >
            <img
              src={allImages[mainImage]}
              alt={product.name}
              style={{
                width: '100%',
                height: '520px',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.3s ease',
              }}
            />
            {/* Lens */}
            {showLens && (
              <div
                ref={lensRef}
                style={{
                  position: 'absolute',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  border: '2px solid rgba(201,169,110,0.7)',
                  boxShadow: '0 0 20px rgba(201,169,110,0.2)',
                  backgroundImage: `url(${allImages[mainImage]})`,
                  backgroundSize: '400% 400%',
                  backgroundRepeat: 'no-repeat',
                  pointerEvents: 'none',
                  zIndex: 10,
                }}
              />
            )}
            {/* Zoom hint */}
            <div style={{
              position: 'absolute',
              bottom: '16px',
              right: '16px',
              background: 'rgba(15,14,17,0.7)',
              border: '1px solid rgba(201,169,110,0.2)',
              padding: '6px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.6rem',
              color: '#9a9080',
              letterSpacing: '0.1em',
            }}>
              <ZoomIn size={12} color="#c9a96e" />
              Hover to zoom
            </div>
            {/* Nav arrows */}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={() => setMainImage(i => (i - 1 + allImages.length) % allImages.length)}
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(15,14,17,0.7)',
                    border: '1px solid rgba(201,169,110,0.2)',
                    color: '#c9a96e',
                    padding: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    zIndex: 5,
                  }}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setMainImage(i => (i + 1) % allImages.length)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(15,14,17,0.7)',
                    border: '1px solid rgba(201,169,110,0.2)',
                    color: '#c9a96e',
                    padding: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    zIndex: 5,
                  }}
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
          </div>

          {/* Full zoom modal */}
          {zoomed && (
            <div
              className="modal-overlay"
              onClick={() => setZoomed(false)}
            >
              <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
                <img
                  src={allImages[mainImage]}
                  alt={product.name}
                  style={{ maxWidth: '100%', maxHeight: '90vh', objectFit: 'contain', display: 'block' }}
                />
                <button
                  onClick={() => setZoomed(false)}
                  style={{
                    position: 'absolute',
                    top: '-16px',
                    right: '-16px',
                    background: 'rgba(26,24,32,0.9)',
                    border: '1px solid rgba(201,169,110,0.3)',
                    color: '#c9a96e',
                    width: '36px',
                    height: '36px',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  ×
                </button>
              </div>
            </div>
          )}

          {/* Thumbnails */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {allImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setMainImage(i)}
                style={{
                  width: '80px',
                  height: '80px',
                  border: `2px solid ${mainImage === i ? '#c9a96e' : 'rgba(201,169,110,0.12)'}`,
                  padding: 0,
                  cursor: 'pointer',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s',
                  background: 'none',
                }}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </button>
            ))}
            <button
              onClick={() => setZoomed(true)}
              style={{
                width: '80px',
                height: '80px',
                border: '2px solid rgba(201,169,110,0.12)',
                background: 'rgba(26,24,32,0.8)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                color: '#c9a96e',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = '#c9a96e')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(201,169,110,0.12)')}
            >
              <ZoomIn size={16} />
              <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.5rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Zoom</span>
            </button>
          </div>
        </div>

        {/* ── Right: Details ── */}
        <div>
          {product.badge && (
            <div style={{
              display: 'inline-block',
              background: product.badge === 'Sale' ? 'rgba(180,60,60,0.15)' : 'rgba(201,169,110,0.1)',
              border: `1px solid ${product.badge === 'Sale' ? 'rgba(180,60,60,0.4)' : 'rgba(201,169,110,0.3)'}`,
              color: product.badge === 'Sale' ? '#d06060' : '#c9a96e',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.58rem',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              padding: '4px 12px',
              marginBottom: '16px',
            }}>
              {product.badge}
            </div>
          )}

          <h1 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 500,
            color: '#f5f0e8',
            letterSpacing: '0.04em',
            lineHeight: 1.2,
            marginBottom: '8px',
          }}>
            {product.name}
          </h1>

          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.7rem',
            color: '#6a6060',
            letterSpacing: '0.1em',
            marginBottom: '16px',
          }}>
            {product.material} · {product.gemstone}
          </p>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', gap: '2px' }}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  fill={i < Math.floor(product.rating) ? '#c9a96e' : 'transparent'}
                  color="#c9a96e"
                />
              ))}
            </div>
            <span style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.68rem',
              color: '#9a9080',
              letterSpacing: '0.05em',
            }}>
              {product.rating} · {product.reviews} reviews
            </span>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(201,169,110,0.3), transparent)', marginBottom: '24px' }} />

          {/* Price */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '2.4rem',
              fontWeight: 500,
              color: '#c9a96e',
              letterSpacing: '0.04em',
              lineHeight: 1,
            }}>
              £{product.price.toLocaleString()}
            </div>
            {product.originalPrice && (
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.75rem',
                color: '#5a5050',
                textDecoration: 'line-through',
                marginTop: '4px',
              }}>
                Was £{product.originalPrice.toLocaleString()}
              </div>
            )}
            <p style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.65rem',
              color: '#6a6060',
              marginTop: '6px',
              letterSpacing: '0.05em',
            }}>
              Tax included · Shipping calculated at checkout
            </p>
          </div>

          {/* Colour */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.62rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#9a9080',
              marginBottom: '12px',
            }}>
              Metal Colour: <span style={{ color: '#c9a96e' }}>{selectedColour}</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {product.colours.map(c => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColour(c.name)}
                  title={c.name}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: c.hex,
                    border: `2px solid ${selectedColour === c.name ? '#c9a96e' : 'rgba(201,169,110,0.15)'}`,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    transform: selectedColour === c.name ? 'scale(1.15)' : 'scale(1)',
                    outline: selectedColour === c.name ? '2px solid rgba(201,169,110,0.3)' : 'none',
                    outlineOffset: '3px',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.62rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#9a9080',
              marginBottom: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <span>Size: <span style={{ color: '#c9a96e' }}>{selectedSize}</span></span>
              <button
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#6a6060',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                }}
              >
                Size Guide
              </button>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {product.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`size-pill ${selectedSize === s ? 'active' : ''}`}
                  style={{
                    padding: '7px 16px',
                    border: `1px solid ${selectedSize === s ? '#c9a96e' : 'rgba(201,169,110,0.15)'}`,
                    background: selectedSize === s ? 'rgba(201,169,110,0.08)' : 'transparent',
                    color: selectedSize === s ? '#c9a96e' : '#6a6060',
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '0.68rem',
                    letterSpacing: '0.08em',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.62rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#9a9080',
            }}>
              Quantity
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid rgba(201,169,110,0.2)',
              background: 'rgba(26,24,32,0.8)',
            }}>
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                style={{
                  width: '36px',
                  height: '36px',
                  background: 'none',
                  border: 'none',
                  color: '#c9a96e',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                −
              </button>
              <span style={{
                width: '40px',
                textAlign: 'center',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.8rem',
                color: '#e8e0d0',
              }}>
                {qty}
              </span>
              <button
                onClick={() => setQty(q => q + 1)}
                style={{
                  width: '36px',
                  height: '36px',
                  background: 'none',
                  border: 'none',
                  color: '#c9a96e',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <button
              className="btn-primary"
              onClick={handleAddToCart}
              style={{ flex: 1, minWidth: '180px' }}
            >
              <ShoppingBag size={15} />
              Add to Bag
            </button>
            <button
              onClick={() => { setWishlist(w => !w); onToast(wishlist ? 'Removed from wishlist' : 'Added to wishlist'); }}
              style={{
                width: '50px',
                height: '50px',
                background: 'rgba(26,24,32,0.8)',
                border: `1px solid ${wishlist ? 'rgba(201,169,110,0.5)' : 'rgba(201,169,110,0.2)'}`,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s',
                flexShrink: 0,
              }}
            >
              <Heart
                size={18}
                color="#c9a96e"
                fill={wishlist ? '#c9a96e' : 'transparent'}
              />
            </button>
          </div>

          {/* Buy now */}
          <button
            className="btn-outline"
            style={{ width: '100%', marginBottom: '28px' }}
            onClick={() => { addItem(product, selectedColour, selectedSize, qty); onNavigate('checkout'); }}
          >
            Buy Now
          </button>

          {/* Divider */}
          <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(201,169,110,0.2), transparent)', marginBottom: '24px' }} />

          {/* Description */}
          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.78rem',
            lineHeight: 1.9,
            color: '#8a8078',
            marginBottom: '24px',
            letterSpacing: '0.03em',
          }}>
            {product.description}
          </p>

          {/* Details */}
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.6rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#c9a96e',
              marginBottom: '12px',
              fontWeight: 500,
            }}>
              Product Details
            </h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {product.details.map((d, i) => (
                <li key={i} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  padding: '8px 0',
                  borderBottom: i < product.details.length - 1 ? '1px solid rgba(201,169,110,0.06)' : 'none',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.72rem',
                  color: '#7a7268',
                  lineHeight: 1.6,
                  letterSpacing: '0.03em',
                }}>
                  <span style={{
                    width: '4px',
                    height: '4px',
                    background: '#c9a96e',
                    transform: 'rotate(45deg)',
                    flexShrink: 0,
                    marginTop: '6px',
                  }} />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          {/* Trust */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            padding: '16px',
            background: 'rgba(201,169,110,0.03)',
            border: '1px solid rgba(201,169,110,0.08)',
          }}>
            {[
              { icon: <Shield size={14} color="#c9a96e" />, text: 'Certified Diamond' },
              { icon: <Truck size={14} color="#c9a96e" />, text: 'Free Insured Shipping' },
              { icon: <RotateCcw size={14} color="#c9a96e" />, text: '30-Day Returns' },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>{item.icon}</div>
                <p style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.58rem',
                  color: '#6a6060',
                  letterSpacing: '0.06em',
                  lineHeight: 1.5,
                }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .product-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
