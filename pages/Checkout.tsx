import { useState } from 'react';
import { Lock, ChevronLeft, CheckCircle, Package, MapPin, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CheckoutProps {
  onNavigate: (page: string, payload?: unknown) => void;
  onToast: (msg: string) => void;
}

interface ShippingOption {
  id: string;
  label: string;
  days: string;
  price: number;
}

function estimateShipping(postalCode: string, subtotal: number): ShippingOption[] {
  const code = postalCode.trim().toUpperCase();
  if (!code) return [];

  if (subtotal >= 500) {
    return [
      { id: 'free', label: 'Free Insured Standard', days: '3–5 business days', price: 0 },
      { id: 'express', label: 'Insured Express', days: '1–2 business days', price: 14.99 },
      { id: 'sameday', label: 'Same Day (London only)', days: 'Today by 21:00', price: 34.99 },
    ];
  }

  // UK postcode logic
  const ukPattern = /^[A-Z]{1,2}[0-9][0-9A-Z]?\s*[0-9][A-Z]{2}$/;
  if (ukPattern.test(code)) {
    const prefix = code.replace(/\s/g, '').slice(0, 2);
    const londonPrefixes = ['EC','WC','E','N','NW','SE','SW','W'];
    const isLondon = londonPrefixes.some(p => prefix.startsWith(p));
    if (isLondon) {
      return [
        { id: 'standard', label: 'Insured Standard', days: '2–3 business days', price: 9.99 },
        { id: 'express', label: 'Insured Express', days: 'Next business day', price: 19.99 },
        { id: 'sameday', label: 'Same Day (London)', days: 'Today by 21:00', price: 34.99 },
      ];
    }
    return [
      { id: 'standard', label: 'Insured Standard', days: '3–5 business days', price: 9.99 },
      { id: 'express', label: 'Insured Express', days: '1–2 business days', price: 24.99 },
    ];
  }

  // US ZIP
  const usPattern = /^\d{5}(-\d{4})?$/;
  if (usPattern.test(code)) {
    return [
      { id: 'standard', label: 'International Insured', days: '7–10 business days', price: 39.99 },
      { id: 'express', label: 'International Express', days: '3–5 business days', price: 69.99 },
      { id: 'priority', label: 'Priority (FedEx)', days: '2–3 business days', price: 99.99 },
    ];
  }

  // Canada
  const caPattern = /^[A-Z]\d[A-Z]\s*\d[A-Z]\d$/;
  if (caPattern.test(code)) {
    return [
      { id: 'standard', label: 'International Insured', days: '7–10 business days', price: 44.99 },
      { id: 'express', label: 'International Express', days: '4–6 business days', price: 79.99 },
    ];
  }

  // Rest of world
  return [
    { id: 'standard', label: 'International Insured', days: '10–15 business days', price: 49.99 },
    { id: 'express', label: 'International Express', days: '5–7 business days', price: 89.99 },
  ];
}

const STEPS = ['Delivery', 'Payment', 'Review'];

export default function Checkout({ onNavigate, onToast }: CheckoutProps) {
  const { items, total, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [ordered, setOrdered] = useState(false);

  // Shipping form
  const [delivery, setDelivery] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address1: '', address2: '', city: '', postalCode: '', country: 'GB',
  });
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [selectedShipping, setSelectedShipping] = useState('');
  const [lookingUp, setLookingUp] = useState(false);

  // Payment form
  const [payment, setPayment] = useState({
    cardNumber: '', expiry: '', cvv: '', cardName: '',
  });

  const TAX_RATE = 0.2;
  const tax = total * TAX_RATE;
  const shippingCost = shippingOptions.find(o => o.id === selectedShipping)?.price ?? 0;
  const grandTotal = total + tax + shippingCost;

  const lookupShipping = () => {
    if (!delivery.postalCode.trim()) {
      onToast('Please enter your postal code');
      return;
    }
    setLookingUp(true);
    setTimeout(() => {
      const options = estimateShipping(delivery.postalCode, total);
      setShippingOptions(options);
      if (options.length > 0) setSelectedShipping(options[0].id);
      setLookingUp(false);
    }, 800);
  };

  const handleDeliveryNext = () => {
    const { firstName, lastName, email, address1, city, postalCode } = delivery;
    if (!firstName || !lastName || !email || !address1 || !city || !postalCode) {
      onToast('Please fill in all required delivery fields');
      return;
    }
    if (!selectedShipping) {
      onToast('Please look up and select a shipping method');
      return;
    }
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentNext = () => {
    const { cardNumber, expiry, cvv, cardName } = payment;
    if (!cardNumber || !expiry || !cvv || !cardName) {
      onToast('Please fill in all payment fields');
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = () => {
    setTimeout(() => {
      clearCart();
      setOrdered(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  const formatCardNumber = (val: string) => {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 4);
    return clean.length > 2 ? `${clean.slice(0, 2)}/${clean.slice(2)}` : clean;
  };

  if (items.length === 0 && !ordered) {
    return (
      <div style={{
        position: 'relative',
        zIndex: 1,
        paddingTop: '160px',
        minHeight: '100vh',
        textAlign: 'center',
        padding: '140px 24px 80px',
      }}>
        <h2 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '2rem',
          fontWeight: 400,
          color: '#e8e0d0',
          marginBottom: '12px',
        }}>
          Your bag is empty
        </h2>
        <button className="btn-primary" onClick={() => onNavigate('collections')} style={{ marginTop: '24px' }}>
          Shop Now
        </button>
      </div>
    );
  }

  if (ordered) {
    const orderNum = `ZRN-${Date.now().toString().slice(-6)}`;
    return (
      <div style={{
        position: 'relative',
        zIndex: 1,
        paddingTop: '96px',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '140px 24px 80px',
      }}>
        <div style={{ textAlign: 'center', maxWidth: '500px', animation: 'fadeIn 0.6s ease' }}>
          <CheckCircle size={56} color="#c9a96e" style={{ margin: '0 auto 24px', display: 'block' }} />
          <h2 style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '2.4rem',
            fontWeight: 400,
            color: '#f5f0e8',
            marginBottom: '12px',
            letterSpacing: '0.04em',
          }}>
            Order Confirmed
          </h2>
          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.65rem',
            color: '#c9a96e',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}>
            Order #{orderNum}
          </p>
          <p style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.78rem',
            color: '#7a7268',
            lineHeight: 1.9,
            marginBottom: '32px',
          }}>
            Thank you for your order. A confirmation has been sent to <strong style={{ color: '#c9a96e' }}>{delivery.email}</strong>. Your Zarrin piece will be expertly packed and dispatched with full insurance.
          </p>
          <div style={{
            background: 'rgba(201,169,110,0.04)',
            border: '1px solid rgba(201,169,110,0.12)',
            padding: '20px 24px',
            marginBottom: '32px',
            textAlign: 'left',
          }}>
            {[
              { label: 'Shipping to', val: `${delivery.address1}, ${delivery.city} ${delivery.postalCode}` },
              { label: 'Delivery method', val: shippingOptions.find(o => o.id === selectedShipping)?.label || '' },
              { label: 'Order total', val: `£${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}` },
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(201,169,110,0.06)' }}>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', color: '#5a5050', letterSpacing: '0.05em' }}>{row.label}</span>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.68rem', color: '#9a9080', textAlign: 'right', maxWidth: '240px' }}>{row.val}</span>
              </div>
            ))}
          </div>
          <button className="btn-primary" onClick={() => onNavigate('home')}>
            Return Home
          </button>
        </div>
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
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          marginBottom: '16px',
        }}>
          <Lock size={12} color="#c9a96e" />
          <span style={{
            fontFamily: 'Montserrat, sans-serif',
            fontSize: '0.58rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#c9a96e',
          }}>
            Secure Checkout
          </span>
        </div>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
          fontWeight: 400,
          color: '#f5f0e8',
          letterSpacing: '0.05em',
        }}>
          Complete Your Order
        </h1>

        {/* Step indicator */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0',
          marginTop: '24px',
        }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: i <= step ? 'rgba(201,169,110,0.15)' : 'rgba(26,24,32,0.8)',
                  border: `1px solid ${i <= step ? '#c9a96e' : 'rgba(201,169,110,0.15)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.65rem',
                  color: i <= step ? '#c9a96e' : '#4a4040',
                  fontWeight: 500,
                  transition: 'all 0.4s ease',
                }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.55rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: i <= step ? '#c9a96e' : '#4a4040',
                }}>
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{
                  width: '60px',
                  height: '1px',
                  background: i < step ? 'rgba(201,169,110,0.5)' : 'rgba(201,169,110,0.1)',
                  margin: '0 8px',
                  marginBottom: '18px',
                  transition: 'background 0.4s ease',
                }} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px 80px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 340px',
          gap: '40px',
          alignItems: 'start',
        }} className="checkout-layout">
          {/* Main form area */}
          <div>
            {/* STEP 0: Delivery */}
            {step === 0 && (
              <div style={{ animation: 'fadeIn 0.4s ease' }}>
                <SectionHeader icon={<MapPin size={16} color="#c9a96e" />} title="Delivery Details" />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }} className="form-2col">
                  <FormField label="First Name *">
                    <input className="form-input" type="text" placeholder="First name"
                      value={delivery.firstName} onChange={e => setDelivery(d => ({ ...d, firstName: e.target.value }))} />
                  </FormField>
                  <FormField label="Last Name *">
                    <input className="form-input" type="text" placeholder="Last name"
                      value={delivery.lastName} onChange={e => setDelivery(d => ({ ...d, lastName: e.target.value }))} />
                  </FormField>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }} className="form-2col">
                  <FormField label="Email Address *">
                    <input className="form-input" type="email" placeholder="your@email.com"
                      value={delivery.email} onChange={e => setDelivery(d => ({ ...d, email: e.target.value }))} />
                  </FormField>
                  <FormField label="Phone Number">
                    <input className="form-input" type="tel" placeholder="+44 7700 900000"
                      value={delivery.phone} onChange={e => setDelivery(d => ({ ...d, phone: e.target.value }))} />
                  </FormField>
                </div>

                <FormField label="Address Line 1 *" style={{ marginBottom: '16px' }}>
                  <input className="form-input" type="text" placeholder="Street address"
                    value={delivery.address1} onChange={e => setDelivery(d => ({ ...d, address1: e.target.value }))} />
                </FormField>

                <FormField label="Address Line 2" style={{ marginBottom: '16px' }}>
                  <input className="form-input" type="text" placeholder="Apartment, suite, etc. (optional)"
                    value={delivery.address2} onChange={e => setDelivery(d => ({ ...d, address2: e.target.value }))} />
                </FormField>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '24px' }} className="form-3col">
                  <FormField label="City *">
                    <input className="form-input" type="text" placeholder="City"
                      value={delivery.city} onChange={e => setDelivery(d => ({ ...d, city: e.target.value }))} />
                  </FormField>
                  <FormField label="Postal / ZIP Code *">
                    <input className="form-input" type="text" placeholder="e.g. SW1A 1AA"
                      value={delivery.postalCode} onChange={e => setDelivery(d => ({ ...d, postalCode: e.target.value }))} />
                  </FormField>
                  <FormField label="Country">
                    <select className="form-input" value={delivery.country}
                      onChange={e => setDelivery(d => ({ ...d, country: e.target.value }))}
                      style={{ appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23c9a96e' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
                    >
                      <option value="GB">United Kingdom</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="FR">France</option>
                      <option value="DE">Germany</option>
                      <option value="AE">UAE</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </FormField>
                </div>

                {/* Shipping lookup */}
                <SectionHeader icon={<Package size={16} color="#c9a96e" />} title="Shipping Method" />

                <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="Enter postal code to see shipping options"
                    value={delivery.postalCode}
                    onChange={e => setDelivery(d => ({ ...d, postalCode: e.target.value }))}
                    style={{ flex: 1 }}
                  />
                  <button
                    onClick={lookupShipping}
                    disabled={lookingUp}
                    style={{
                      padding: '12px 20px',
                      background: 'rgba(201,169,110,0.1)',
                      border: '1px solid rgba(201,169,110,0.3)',
                      color: '#c9a96e',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.65rem',
                      letterSpacing: '0.12em',
                      cursor: lookingUp ? 'wait' : 'pointer',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.3s',
                      flexShrink: 0,
                    }}
                  >
                    {lookingUp ? 'Checking…' : 'Get Rates'}
                  </button>
                </div>

                {shippingOptions.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px', animation: 'fadeIn 0.4s ease' }}>
                    {shippingOptions.map(opt => (
                      <label
                        key={opt.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '14px 16px',
                          background: selectedShipping === opt.id ? 'rgba(201,169,110,0.06)' : 'rgba(26,24,32,0.8)',
                          border: `1px solid ${selectedShipping === opt.id ? 'rgba(201,169,110,0.4)' : 'rgba(201,169,110,0.1)'}`,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <input
                            type="radio"
                            name="shipping"
                            value={opt.id}
                            checked={selectedShipping === opt.id}
                            onChange={() => setSelectedShipping(opt.id)}
                            style={{ accentColor: '#c9a96e' }}
                          />
                          <div>
                            <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', color: '#e8e0d0', letterSpacing: '0.04em' }}>
                              {opt.label}
                            </div>
                            <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.62rem', color: '#5a5050', marginTop: '2px' }}>
                              {opt.days}
                            </div>
                          </div>
                        </div>
                        <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: opt.price === 0 ? '#88c878' : '#c9a96e' }}>
                          {opt.price === 0 ? 'Free' : `£${opt.price.toFixed(2)}`}
                        </span>
                      </label>
                    ))}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginTop: '8px' }}>
                  <button
                    onClick={() => onNavigate('cart')}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '6px',
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: '#6a6060', fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.68rem', letterSpacing: '0.1em', transition: 'color 0.3s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#6a6060')}
                  >
                    <ChevronLeft size={14} /> Return to Bag
                  </button>
                  <button className="btn-primary" onClick={handleDeliveryNext}>
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {/* STEP 1: Payment */}
            {step === 1 && (
              <div style={{ animation: 'fadeIn 0.4s ease' }}>
                <SectionHeader icon={<CreditCard size={16} color="#c9a96e" />} title="Payment Details" />

                <FormField label="Name on Card *" style={{ marginBottom: '16px' }}>
                  <input className="form-input" type="text" placeholder="As it appears on your card"
                    value={payment.cardName} onChange={e => setPayment(p => ({ ...p, cardName: e.target.value }))} />
                </FormField>

                <FormField label="Card Number *" style={{ marginBottom: '16px' }}>
                  <input className="form-input" type="text" placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    value={payment.cardNumber}
                    onChange={e => setPayment(p => ({ ...p, cardNumber: formatCardNumber(e.target.value) }))} />
                </FormField>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }} className="form-2col">
                  <FormField label="Expiry Date *">
                    <input className="form-input" type="text" placeholder="MM/YY"
                      maxLength={5}
                      value={payment.expiry}
                      onChange={e => setPayment(p => ({ ...p, expiry: formatExpiry(e.target.value) }))} />
                  </FormField>
                  <FormField label="Security Code (CVV) *">
                    <input className="form-input" type="text" placeholder="000"
                      maxLength={4}
                      value={payment.cvv}
                      onChange={e => setPayment(p => ({ ...p, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))} />
                  </FormField>
                </div>

                <div style={{
                  background: 'rgba(201,169,110,0.03)',
                  border: '1px solid rgba(201,169,110,0.08)',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '24px',
                }}>
                  <Lock size={13} color="#6a6060" />
                  <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', color: '#5a5050', lineHeight: 1.6, letterSpacing: '0.04em' }}>
                    Your payment information is encrypted with 256-bit SSL and never stored on our servers.
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <button
                    onClick={() => setStep(0)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '6px',
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: '#6a6060', fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.68rem', letterSpacing: '0.1em', transition: 'color 0.3s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#6a6060')}
                  >
                    <ChevronLeft size={14} /> Back to Delivery
                  </button>
                  <button className="btn-primary" onClick={handlePaymentNext}>
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Review */}
            {step === 2 && (
              <div style={{ animation: 'fadeIn 0.4s ease' }}>
                <SectionHeader icon={<CheckCircle size={16} color="#c9a96e" />} title="Review Your Order" />

                {/* Delivery summary */}
                <div style={{
                  background: 'rgba(26,24,32,0.6)',
                  border: '1px solid rgba(201,169,110,0.1)',
                  padding: '20px',
                  marginBottom: '16px',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a96e' }}>Delivery</span>
                    <button onClick={() => setStep(0)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '0.6rem', color: '#6a6060', letterSpacing: '0.08em', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Edit</button>
                  </div>
                  <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', color: '#7a7268', lineHeight: 1.8 }}>
                    {delivery.firstName} {delivery.lastName}<br />
                    {delivery.address1}{delivery.address2 ? `, ${delivery.address2}` : ''}<br />
                    {delivery.city}, {delivery.postalCode}<br />
                    {delivery.email}
                  </p>
                </div>

                {/* Payment summary */}
                <div style={{
                  background: 'rgba(26,24,32,0.6)',
                  border: '1px solid rgba(201,169,110,0.1)',
                  padding: '20px',
                  marginBottom: '24px',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a96e' }}>Payment</span>
                    <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: '0.6rem', color: '#6a6060', letterSpacing: '0.08em', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Edit</button>
                  </div>
                  <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', color: '#7a7268', lineHeight: 1.8 }}>
                    {payment.cardName}<br />
                    •••• •••• •••• {payment.cardNumber.replace(/\s/g, '').slice(-4)}<br />
                    Expires {payment.expiry}
                  </p>
                </div>

                {/* Items */}
                <div style={{ marginBottom: '24px' }}>
                  {items.map(item => (
                    <div key={`${item.product.id}-${item.selectedColour}-${item.selectedSize}`} style={{
                      display: 'flex',
                      gap: '16px',
                      padding: '12px 0',
                      borderBottom: '1px solid rgba(201,169,110,0.06)',
                    }}>
                      <img src={item.product.image} alt={item.product.name} style={{ width: '60px', height: '60px', objectFit: 'cover', border: '1px solid rgba(201,169,110,0.1)' }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', color: '#e8e0d0', marginBottom: '2px' }}>{item.product.name}</div>
                        <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.62rem', color: '#5a5050' }}>{item.selectedColour} · {item.selectedSize} · Qty: {item.quantity}</div>
                      </div>
                      <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem', color: '#c9a96e', flexShrink: 0 }}>£{(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <button
                    onClick={() => setStep(1)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '6px',
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: '#6a6060', fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.68rem', letterSpacing: '0.1em', transition: 'color 0.3s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#6a6060')}
                  >
                    <ChevronLeft size={14} /> Back to Payment
                  </button>
                  <button className="btn-primary" onClick={handlePlaceOrder}>
                    <Lock size={13} />
                    Place Order — £{grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary sidebar */}
          <div style={{
            background: 'rgba(26,24,32,0.8)',
            border: '1px solid rgba(201,169,110,0.1)',
            padding: '28px',
            position: 'sticky',
            top: '96px',
          }}>
            <h3 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.3rem',
              fontWeight: 500,
              color: '#e8e0d0',
              marginBottom: '20px',
              letterSpacing: '0.04em',
            }}>
              Order Summary
            </h3>

            {items.map(item => (
              <div key={`${item.product.id}-${item.selectedColour}-${item.selectedSize}`} style={{
                display: 'flex',
                gap: '12px',
                marginBottom: '14px',
                paddingBottom: '14px',
                borderBottom: '1px solid rgba(201,169,110,0.06)',
              }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <img src={item.product.image} alt={item.product.name} style={{ width: '52px', height: '52px', objectFit: 'cover', border: '1px solid rgba(201,169,110,0.1)', display: 'block' }} />
                  <div style={{
                    position: 'absolute', top: '-6px', right: '-6px',
                    background: '#c9a96e', color: '#0f0e11',
                    width: '18px', height: '18px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Montserrat, sans-serif', fontSize: '0.6rem', fontWeight: 600,
                  }}>
                    {item.quantity}
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.68rem', color: '#c8c0b0', lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.product.name}</div>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.58rem', color: '#4a4040', marginTop: '2px' }}>{item.selectedColour}</div>
                </div>
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1rem', color: '#c9a96e', flexShrink: 0 }}>£{(item.product.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}

            <div style={{ borderTop: '1px solid rgba(201,169,110,0.12)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', color: '#5a5050' }}>Subtotal</span>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.68rem', color: '#9a9080' }}>£{total.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', color: '#5a5050' }}>VAT (20%)</span>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.68rem', color: '#9a9080' }}>£{tax.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.65rem', color: '#5a5050' }}>Shipping</span>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.68rem', color: shippingCost === 0 ? '#88c878' : '#9a9080' }}>
                  {selectedShipping ? (shippingCost === 0 ? 'Free' : `£${shippingCost.toFixed(2)}`) : 'TBD'}
                </span>
              </div>
              <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(201,169,110,0.2), transparent)', margin: '4px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9a9080' }}>Total</span>
                <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', color: '#c9a96e' }}>£{grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .checkout-layout { grid-template-columns: 1fr !important; }
          .form-2col { grid-template-columns: 1fr !important; }
          .form-3col { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .form-3col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function SectionHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '24px',
      paddingBottom: '14px',
      borderBottom: '1px solid rgba(201,169,110,0.1)',
    }}>
      {icon}
      <h2 style={{
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: '1.4rem',
        fontWeight: 400,
        color: '#e8e0d0',
        letterSpacing: '0.04em',
      }}>
        {title}
      </h2>
    </div>
  );
}

function FormField({ label, children, style }: { label: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={style}>
      <label className="form-label">{label}</label>
      {children}
    </div>
  );
}
