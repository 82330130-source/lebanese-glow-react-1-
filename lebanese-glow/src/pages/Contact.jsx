import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', subject: '', message: '', contactMethod: 'phone', newsletter: false });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ firstName: '', lastName: '', email: '', phone: '', subject: '', message: '', contactMethod: 'phone', newsletter: false }); }, 3000);
  };

  const [openFaq, setOpenFaq] = useState(0);
  const faqs = [
    { q: 'Do you ship outside Lebanon?', a: "Currently, we ship within Lebanon only. We're working on international shipping for 2027. You can visit our Beirut boutique or contact us for special arrangements." },
    { q: 'Are your products really made in Lebanon?', a: 'Yes! All our products are formulated and manufactured in our Beirut facility using authentic Lebanese ingredients sourced from local farmers across the country.' },
    { q: 'Do you offer consultations?', a: 'Yes, we offer personalized skin consultations with our Lebanese dermatologists. Book through our Services page or call us directly.' },
    { q: 'What payment methods do you accept?', a: 'We accept cash, Lebanese credit cards, and mobile payments (Whish, OMT). Online payments coming soon in 2026.' }
  ];

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <div className="text-white py-5 text-center"
        style={{ background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 50%, #A855F7 100%)' }}>
        <h1 className="display-5 fw-bold" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Get in Touch</h1>
        <p className="lead mb-0">We'd love to hear from you! Visit our Beirut boutique or contact us online.</p>
      </div>

      {/* Contact Info Cards */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4 mb-5">
            {[
              { icon: 'bi-geo-alt', title: 'Beirut Flagship', lines: ['Verdun Street, Al-Mazloum Building', '2nd Floor, Beirut, Lebanon', 'Mon–Fri: 9AM–8PM | Sat: 10AM–6PM', 'Sun: 11AM–4PM'] },
              { icon: 'bi-telephone', title: 'Contact Details', lines: ['+961 1 234 567 (Landline)', '+961 70 123 456 (Mobile)', '+961 3 987 654 (WhatsApp)', 'info@lebaneseglow.com'] },
              { icon: 'bi-shop', title: 'Tripoli Branch', lines: ['Souk Al-Tawil, Tripoli', '+961 6 432 109', 'Daily 10AM–7PM'] },
              { icon: 'bi-shop', title: 'Jounieh Branch', lines: ['Old Souk, Jounieh', '+961 9 876 543', 'Daily 10AM–8PM'] }
            ].map((card, i) => (
              <div key={i} className="col-md-3 col-sm-6">
                <div className="card border-0 shadow-sm h-100 p-4"
                  style={{ borderRadius: 14, transition: 'transform 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = ''}>
                  <i className={`bi ${card.icon} fs-2 mb-3`} style={{ color: '#7C3AED' }}></i>
                  <h6 className="fw-bold mb-2">{card.title}</h6>
                  {card.lines.map((line, j) => <p key={j} className="text-muted small mb-1">{line}</p>)}
                </div>
              </div>
            ))}
          </div>

          <div className="row g-4">
            {/* Map placeholder */}
            <div className="col-lg-6">
              <div className="rounded-4 d-flex align-items-center justify-content-center text-center"
                style={{ height: 400, background: 'linear-gradient(135deg,#F3E8FF,#E9D5FF)', border: '1px solid #D8B4FE' }}>
                <div>
                  <i className="bi bi-map display-1 text-muted mb-3"></i>
                  <h5 className="text-muted">Verdun Street, Beirut</h5>
                  <p className="text-muted small">Near AUB, Verdun Main Street</p>
                  <div className="d-flex gap-4 justify-content-center mt-3">
                    {[['bi-car-front','Parking','Free parking'], ['bi-bus-front','Bus','Stop 50m away'], ['bi-signpost','Landmark','Near AUB']].map(([icon, label, sub], j) => (
                      <div key={j} className="text-center">
                        <i className={`bi ${icon} fs-4 mb-1`} style={{ color: '#7C3AED', display: 'block' }}></i>
                        <div className="fw-semibold small">{label}</div>
                        <div className="text-muted" style={{ fontSize: '0.7rem' }}>{sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Message */}
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 14 }}>
                <div className="card-header text-white fw-semibold" style={{ background: 'linear-gradient(135deg,#7C3AED,#9333EA)', borderRadius: '14px 14px 0 0' }}>
                  <i className="bi bi-chat-dots me-2"></i>Quick Message
                </div>
                <div className="card-body p-4">
                  {submitted ? (
                    <div className="text-center py-4">
                      <i className="bi bi-check-circle-fill display-3 text-success mb-3"></i>
                      <h5 style={{ fontFamily: 'Cormorant Garamond, serif' }}>Message Sent!</h5>
                      <p className="text-muted">We'll get back to you shortly.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold">Name</label>
                        <input type="text" className="form-control" name="firstName" value={form.firstName} onChange={handleChange} placeholder="Your full name" required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold">Phone</label>
                        <input type="tel" className="form-control" name="phone" value={form.phone} onChange={handleChange} placeholder="+961 XX XXX XXX" required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label small fw-semibold">Message</label>
                        <textarea className="form-control" name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Tell us how we can help you..." required></textarea>
                      </div>
                      <button type="submit" className="btn w-100 text-white fw-semibold"
                        style={{ background: 'linear-gradient(135deg,#7C3AED,#9333EA)', border: 'none', borderRadius: 8 }}>
                        <i className="bi bi-send me-2"></i>Send Message
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Form */}
      <section className="py-5" style={{ background: '#F3E8FF' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
                <div className="card-header text-white fw-semibold" style={{ background: 'linear-gradient(135deg,#10B981,#059669)', borderRadius: '16px 16px 0 0' }}>
                  <i className="bi bi-envelope-open me-2"></i>Send Us a Detailed Message
                </div>
                <div className="card-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">First Name *</label>
                        <input type="text" className="form-control" name="firstName" value={form.firstName} onChange={handleChange} required />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Last Name *</label>
                        <input type="text" className="form-control" name="lastName" value={form.lastName} onChange={handleChange} required />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Email *</label>
                        <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold">Phone *</label>
                        <input type="tel" className="form-control" name="phone" value={form.phone} onChange={handleChange} required />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold">Subject *</label>
                        <select className="form-select" name="subject" value={form.subject} onChange={handleChange} required>
                          <option value="">Select a subject...</option>
                          {['Product Inquiry','Service Booking','Complaint','Partnership Opportunity','Feedback','Other'].map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold">Message *</label>
                        <textarea className="form-control" name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Please describe your inquiry in detail..." required></textarea>
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-semibold">Preferred Contact Method</label>
                        <div className="d-flex gap-3">
                          {['phone','email','whatsapp'].map(method => (
                            <div className="form-check" key={method}>
                              <input className="form-check-input" type="radio" name="contactMethod" id={method} value={method} checked={form.contactMethod === method} onChange={handleChange} />
                              <label className="form-check-label small" htmlFor={method} style={{ textTransform: 'capitalize' }}>{method}</label>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" id="newsletter" name="newsletter" checked={form.newsletter} onChange={handleChange} />
                          <label className="form-check-label small" htmlFor="newsletter">
                            Subscribe to our newsletter for special offers and Lebanese skincare tips
                          </label>
                        </div>
                      </div>
                    </div>
                    <button type="submit" className="btn btn-success btn-lg mt-4 fw-semibold">
                      <i className="bi bi-send me-2"></i>Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Connect With Us</h2>
          <div className="row g-4 justify-content-center">
            {[
              { icon: 'bi-facebook', label: 'Facebook', handle: '@LebaneseGlowOfficial', sub: 'Daily tips and community', color: '#1877F2' },
              { icon: 'bi-instagram', label: 'Instagram', handle: '@lebanese.glow', sub: 'Visual skincare inspiration', color: '#E4405F' },
              { icon: 'bi-whatsapp', label: 'WhatsApp', handle: '+961 3 987 654', sub: 'Quick orders and support', color: '#25D366' }
            ].map((s, i) => (
              <div key={i} className="col-md-3">
                <div className="card border-0 shadow-sm p-4 text-center" style={{ borderRadius: 14 }}>
                  <i className={`bi ${s.icon} display-4 mb-2`} style={{ color: s.color }}></i>
                  <h6 className="fw-bold">{s.label}</h6>
                  <p className="small mb-1" style={{ color: '#7C3AED' }}>{s.handle}</p>
                  <p className="text-muted mb-0" style={{ fontSize: '0.75rem' }}>{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-5" style={{ background: '#F3E8FF' }}>
        <div className="container">
          <h2 className="text-center mb-5" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Frequently Asked Questions</h2>
          <div className="col-lg-8 mx-auto">
            {faqs.map((faq, i) => (
              <div key={i} className="card border-0 shadow-sm mb-2" style={{ borderRadius: 10 }}>
                <div
                  className="card-header d-flex justify-content-between align-items-center py-3 px-4 bg-white"
                  style={{ cursor: 'pointer', borderRadius: 10, fontWeight: 600 }}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{faq.q}</span>
                  <i className={`bi bi-chevron-${openFaq === i ? 'up' : 'down'}`} style={{ color: '#7C3AED' }}></i>
                </div>
                {openFaq === i && (
                  <div className="card-body px-4 pb-3 pt-0 text-muted small">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
