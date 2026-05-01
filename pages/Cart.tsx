import { Trash2, ArrowRight, ShoppingBag, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartProps {
  onNavigate: (page: string, payload?: unknown) => void;
}

export default function Cart({ onNavigate }: CartProps) {
  const { items, removeItem, updateQty, total } = useCart();

  const TAX_RATE = 0.2;
  const FREE_SHIPPING_THRESHOLD = 500;
  const tax = total * TAX_RATE;
  const shipping = total >= FREE_SHIPPING_THRESHOLD ? 0 : 14.99;
  const grandTotal = total + tax + shipping;

  if (items.length === 0) {
    return (
      <div style={{
        position: 'relative',
        zIndex: 1,
        paddingTop: '96px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '140px 24px 80px',
      }}>
        <ShoppingBag size={48} strokeWidth={1} color="#3a3434" style={{ marginBottom: '24px' }} />
        <h2 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '2rem',
          fontWeight: 400,
          color: '#e8e0d0',
          marginBottom: '12px',
          letterSpacing: '0.05em',
        }}>
          Your Bag is Empty
        </h2>
        <p style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.75rem',
          color: '#5a5050',
          marginBottom: '32px',
          letterSpacing: '0.05em',
          lineHeight: 1.8,
        }}>
          You have not added any pieces yet. Discover our curated collections.
        </p>
        <button className="btn-primary" onClick={() => onNavigate('collections')}>
          Explore Collections
          <ArrowRight size={14} />
        </button>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', zIndex: 1, paddingTop: '96px', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        padding: '40px 24px 32px',
        borderBottom: '1px solid rgba(201,169,110,0.08)',
      }}>
        <div style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.6rem',
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: '#c9a96e',
          marginBottom: '12px',
        }}>
          ✦ Your Selection ✦
        </div>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 400,
          color: '#f5f0e8',
          letterSpacing: '0.05em',
        }}>
          Your Bag
        </h1>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 80px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 360px',
          gap: '40px',
          alignItems: 'start',
        }} className="cart-layout">
          {/* Items */}
          <div>
            <button
              onClick={() => onNavigate('collections')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#6a6060',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.68rem',
                letterSpacing: '0.1em',
                marginBottom: '24px',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
              onMouseLeave={e => (e.currentTarget.style.color = '#6a6060')}
            >
              <ChevronLeft size={14} />
              Continue Shopping
            </button>

            {items.map((item, i) => (
              <div
                key={`${item.product.id}-${item.selectedColour}-${item.selectedSize}`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 1fr auto',
                  gap: '20px',
                  padding: '24px 0',
                  borderBottom: i < items.length - 1 ? '1px solid rgba(201,169,110,0.08)' : 'none',
                  alignItems: 'center',
                  animation: 'fadeIn 0.5s ease',
                }}
                className="cart-item"
              >
                {/* Image */}
                <div
                  onClick={() => onNavigate('product', item.product)}
                  style={{
                    width: '100px',
                    height: '100px',
                    border: '1px solid rgba(201,169,110,0.12)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                {/* Details */}
                <div>
                  <div style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '0.58rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#c9a96e',
                    marginBottom: '4px',
                  }}>
                    {item.product.category}
                  </div>
                  <h3
                    onClick={() => onNavigate('product', item.product)}
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '1.2rem',
                      fontWeight: 500,
                      color: '#e8e0d0',
                      marginBottom: '6px',
                      cursor: 'pointer',
                      transition: 'color 0.3s',
                      letterSpacing: '0.04em',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#e8e0d0')}
                  >
                    {item.product.name}
                  </h3>
                  <div style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '0.65rem',
                    color: '#5a5050',
                    marginBottom: '12px',
                    lineHeight: 1.6,
                  }}>
                    {item.product.material}<br />
                    Colour: {item.selectedColour} · Size: {item.selectedSize}
                  </div>
                  {/* Qty control */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid rgba(201,169,110,0.15)',
                    width: 'fit-content',
                    background: 'rgba(26,24,32,0.6)',
                  }}>
                    <button
                      onClick={() => updateQty(item.product.id, item.selectedColour, item.selectedSize, item.quantity - 1)}
                      style={{
                        width: '32px',
                        height: '32px',
                        background: 'none',
                        border: 'none',
                        color: '#c9a96e',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      −
                    </button>
                    <span style={{
                      width: '36px',
                      textAlign: 'center',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.75rem',
                      color: '#e8e0d0',
                    }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.product.id, item.selectedColour, item.selectedSize, item.quantity + 1)}
                      style={{
                        width: '32px',
                        height: '32px',
                        background: 'none',
                        border: 'none',
                        color: '#c9a96e',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Price + remove */}
                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                  <div style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.3rem',
                    fontWeight: 500,
                    color: '#c9a96e',
                  }}>
                    £{(item.product.price * item.quantity).toLocaleString()}
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id, item.selectedColour, item.selectedSize)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#4a4040',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      transition: 'color 0.3s',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.62rem',
                      letterSpacing: '0.08em',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#c06060')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#4a4040')}
                  >
                    <Trash2 size={13} />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div style={{
            background: 'rgba(26,24,32,0.8)',
            border: '1px solid rgba(201,169,110,0.1)',
            padding: '32px',
            position: 'sticky',
            top: '96px',
          }}>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.5rem',
              fontWeight: 500,
              color: '#e8e0d0',
              marginBottom: '24px',
              letterSpacing: '0.05em',
            }}>
              Order Summary
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
              <SummaryRow label="Subtotal" value={`£${total.toLocaleString()}`} />
              <SummaryRow
                label="VAT (20%)"
                value={`£${tax.toFixed(2)}`}
              />
              <SummaryRow
                label="Shipping"
                value={shipping === 0 ? 'Free' : `£${shipping.toFixed(2)}`}
                valueColour={shipping === 0 ? '#88c878' : undefined}
              />
            </div>

            {total < FREE_SHIPPING_THRESHOLD && (
              <div style={{
                background: 'rgba(201,169,110,0.05)',
                border: '1px solid rgba(201,169,110,0.12)',
                padding: '12px 14px',
                marginBottom: '20px',
              }}>
                <p style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.65rem',
                  color: '#9a9080',
                  lineHeight: 1.6,
                }}>
                  Add <span style={{ color: '#c9a96e' }}>£{(FREE_SHIPPING_THRESHOLD - total).toLocaleString()}</span> more for free insured shipping.
                </p>
              </div>
            )}

            <div style={{
              height: '1px',
              background: 'linear-gradient(90deg, rgba(201,169,110,0.3), transparent)',
              marginBottom: '20px',
            }} />

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px',
            }}>
              <span style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.7rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#9a9080',
              }}>
                Total
              </span>
              <span style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '1.6rem',
                fontWeight: 500,
                color: '#c9a96e',
              }}>
                £{grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <button
              className="btn-primary"
              style={{ width: '100%', marginBottom: '12px' }}
              onClick={() => onNavigate('checkout')}
            >
              Proceed to Checkout
              <ArrowRight size={14} />
            </button>

            {/* Payment icons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
              {['Visa', 'Mastercard', 'Amex', 'PayPal'].map(p => (
                <div key={p} style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  padding: '3px 10px',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.55rem',
                  color: '#5a5050',
                  letterSpacing: '0.08em',
                }}>
                  {p}
                </div>
              ))}
            </div>

            <p style={{
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '0.6rem',
              color: '#3a3434',
              textAlign: 'center',
              marginTop: '14px',
              letterSpacing: '0.06em',
              lineHeight: 1.6,
            }}>
              256-bit SSL encrypted · Fully insured delivery
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cart-layout { grid-template-columns: 1fr !important; }
          .cart-item { grid-template-columns: 80px 1fr !important; }
          .cart-item > div:last-child { grid-column: 1 / -1; flex-direction: row !important; justify-content: space-between !important; align-items: center !important; }
        }
      `}</style>
    </div>
  );
}

function SummaryRow({ label, value, valueColour }: { label: string; value: string; valueColour?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '0.68rem',
        color: '#5a5050',
        letterSpacing: '0.05em',
      }}>
        {label}
      </span>
      <span style={{
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '0.75rem',
        color: valueColour || '#9a9080',
        letterSpacing: '0.05em',
      }}>
        {value}
      </span>
    </div>
  );
}
