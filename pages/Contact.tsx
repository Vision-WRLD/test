import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

interface ContactProps {
  onToast: (msg: string) => void;
}

export default function Contact({ onToast }: ContactProps) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      onToast('Please fill in all required fields');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      onToast('Message sent — we will be in touch within 24 hours');
    }, 1500);
  };

  return (
    <div style={{ position: 'relative', zIndex: 1, paddingTop: '96px', minHeight: '100vh' }}>
      {/* Header */}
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
          ✦ Get in Touch ✦
        </div>
        <h1 style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
          fontWeight: 400,
          color: '#f5f0e8',
          letterSpacing: '0.05em',
          marginBottom: '16px',
        }}>
          We Would Love to Hear From You
        </h1>
        <p style={{
          fontFamily: 'Montserrat, sans-serif',
          fontSize: '0.8rem',
          color: '#6a6060',
          maxWidth: '480px',
          margin: '0 auto',
          lineHeight: 1.8,
          letterSpacing: '0.04em',
        }}>
          Whether you are enquiring about a bespoke commission, a specific piece, or simply wish to visit our salon, we are here to assist.
        </p>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '60px 24px 100px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.6fr',
          gap: '60px',
          alignItems: 'start',
        }} className="contact-grid">
          {/* Info */}
          <div>
            <h2 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.8rem',
              fontWeight: 400,
              color: '#e8e0d0',
              marginBottom: '32px',
              letterSpacing: '0.04em',
            }}>
              Visit Our Salon
            </h2>

            {[
              {
                icon: <MapPin size={18} strokeWidth={1.5} color="#c9a96e" />,
                title: 'Address',
                lines: ['42 Bond Street', 'London, W1S 1QR', 'United Kingdom'],
              },
              {
                icon: <Phone size={18} strokeWidth={1.5} color="#c9a96e" />,
                title: 'Telephone',
                lines: ['+44 (0) 20 7946 0321'],
              },
              {
                icon: <Mail size={18} strokeWidth={1.5} color="#c9a96e" />,
                title: 'Email',
                lines: ['hello@zarrin.com', 'bespoke@zarrin.com'],
              },
              {
                icon: <Clock size={18} strokeWidth={1.5} color="#c9a96e" />,
                title: 'Opening Hours',
                lines: ['Monday – Saturday: 10:00 – 18:00', 'Sunday: 12:00 – 17:00', 'Private viewings by appointment'],
              },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: '16px',
                padding: '20px 0',
                borderBottom: '1px solid rgba(201,169,110,0.08)',
              }}>
                <div style={{ flexShrink: 0, marginTop: '2px' }}>{item.icon}</div>
                <div>
                  <div style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '0.58rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#c9a96e',
                    marginBottom: '8px',
                    fontWeight: 500,
                  }}>
                    {item.title}
                  </div>
                  {item.lines.map((line, j) => (
                    <p key={j} style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.75rem',
                      color: '#7a7268',
                      lineHeight: 1.8,
                      letterSpacing: '0.03em',
                    }}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Social */}
            <div style={{ marginTop: '32px' }}>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontSize: '0.58rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#c9a96e',
                marginBottom: '16px',
                fontWeight: 500,
              }}>
                Follow Zarrin
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                {['Instagram', 'Pinterest', 'Facebook'].map(social => (
                  <button
                    key={social}
                    style={{
                      background: 'rgba(26,24,32,0.8)',
                      border: '1px solid rgba(201,169,110,0.15)',
                      color: '#6a6060',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: '0.6rem',
                      letterSpacing: '0.12em',
                      padding: '8px 16px',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = '#c9a96e';
                      (e.currentTarget as HTMLElement).style.color = '#c9a96e';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,169,110,0.15)';
                      (e.currentTarget as HTMLElement).style.color = '#6a6060';
                    }}
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div style={{
            background: 'rgba(26,24,32,0.8)',
            border: '1px solid rgba(201,169,110,0.1)',
            padding: '40px',
          }}>
            {submitted ? (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                animation: 'fadeIn 0.5s ease',
              }}>
                <CheckCircle size={48} color="#c9a96e" style={{ margin: '0 auto 24px', display: 'block' }} />
                <h3 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.8rem',
                  fontWeight: 400,
                  color: '#e8e0d0',
                  marginBottom: '12px',
                }}>
                  Message Received
                </h3>
                <p style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.75rem',
                  color: '#7a7268',
                  lineHeight: 1.8,
                }}>
                  Thank you for reaching out. A member of our team will respond within 24 business hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="btn-outline"
                  style={{ marginTop: '32px' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.8rem',
                  fontWeight: 400,
                  color: '#e8e0d0',
                  marginBottom: '8px',
                  letterSpacing: '0.04em',
                }}>
                  Send a Message
                </h2>
                <p style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.7rem',
                  color: '#5a5050',
                  marginBottom: '32px',
                  lineHeight: 1.6,
                }}>
                  For bespoke enquiries, ring sizing, or general questions.
                </p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  marginBottom: '16px',
                }} className="form-grid">
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input
                      className="form-input"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="form-label">Email Address *</label>
                    <input
                      className="form-input"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label className="form-label">Subject</label>
                  <select
                    className="form-input"
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    style={{
                      appearance: 'none',
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23c9a96e' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 14px center',
                    }}
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Enquiry</option>
                    <option value="bespoke">Bespoke Commission</option>
                    <option value="order">Order Status</option>
                    <option value="returns">Returns & Exchanges</option>
                    <option value="appointment">Book an Appointment</option>
                    <option value="press">Press & Media</option>
                  </select>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label className="form-label">Message *</label>
                  <textarea
                    className="form-input"
                    rows={6}
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    style={{ resize: 'vertical', minHeight: '140px' }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', opacity: loading ? 0.7 : 1, pointerEvents: loading ? 'none' : 'auto' }}
                >
                  {loading ? (
                    <>Sending…</>
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>

                <p style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '0.62rem',
                  color: '#4a4040',
                  textAlign: 'center',
                  marginTop: '16px',
                  lineHeight: 1.6,
                  letterSpacing: '0.04em',
                }}>
                  We typically respond within 24 business hours. Your details are handled with complete discretion.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
