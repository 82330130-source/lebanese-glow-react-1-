import React, { useState } from 'react';

const SERVICES = [
  {
    id: 1, name: 'Lebanese Heritage Facial', duration: '90 min', price: 350000,
    description: 'Traditional facial using cedar extract, olive oil, and rose water. Includes deep cleansing, exfoliation, and massage.',
    img: 'https://thumbs.dreamstime.com/b/hand-front-beauty-face-15836798.jpg'
  },
  {
    id: 2, name: 'Mediterranean Anti-Aging Treatment', duration: '120 min', price: 550000,
    description: 'Advanced treatment with pomegranate serum, vitamin C infusion, and LED therapy for collagen stimulation.',
    img: 'https://mediterranean-beauty.com/wp-content/uploads/2025/04/The-Best-Anti-Aging-Treatments-You-Should-Try-Today.png'
  },
  {
    id: 3, name: 'Thyme & Tea Tree Acne Treatment', duration: '60 min', price: 280000,
    description: 'Specialized treatment using Lebanese thyme, tea tree oil, and blue light therapy for acne-prone skin.',
    img: 'https://i5.walmartimages.com/asr/e23d5a18-8f62-416d-b822-84e86254694a.a9b5a8948b4e0998d052921f0c2f2b83.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF'
  },
  {
    id: 4, name: 'Dead Sea Mineral Body Wrap', duration: '90 min', price: 450000,
    description: 'Full body treatment with Dead Sea mud, lavender oil, and hydration wrap for silky smooth skin.',
    img: 'https://myseasidespa.com/cdn/shop/articles/Colorful_Foods_To_Make_Your_Hair_Dazzling_And_Healthy_Illustration_List_-_Instagram_Post_1.png?v=1745943988'
  },
  {
    id: 5, name: 'Personal Skin Analysis', duration: '45 min', price: 150000,
    description: 'Comprehensive skin analysis with Lebanese dermatologists using 2026 skin scanning technology.',
    img: 'https://www.rgclinics.co.uk/wp-content/uploads/2016/05/Skin-Analysis-Treatments-Rachel-Goddard-Aesthetics.jpg'
  }
];

const BookingModal = ({ show, onClose, service }) => {
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '', service: service?.name || '', date: '', time: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); onClose(); }, 2000);
  };

  if (!show) return null;

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose}></div>
      <div className="modal fade show d-block" style={{ zIndex: 1045 }} tabIndex="-1">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content" style={{ borderRadius: 16, overflow: 'hidden' }}>
            <div className="modal-header text-white" style={{ background: 'linear-gradient(135deg,#4C1D95,#6B46C1)' }}>
              <h5 className="modal-title fw-bold" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                <i className="bi bi-calendar-check me-2" style={{ color: '#F59E0B' }}></i>Book Your Appointment
              </h5>
              <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
            </div>
            <div className="modal-body p-4">
              {submitted ? (
                <div className="text-center py-4">
                  <i className="bi bi-check-circle-fill display-3 text-success mb-3"></i>
                  <h4 style={{ fontFamily: 'Cormorant Garamond, serif' }}>Booking Confirmed!</h4>
                  <p className="text-muted">We'll contact you shortly to confirm your appointment.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">First Name</label>
                      <input type="text" className="form-control" name="firstName" value={form.firstName} onChange={handleChange} placeholder="Enter first name" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Last Name</label>
                      <input type="text" className="form-control" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Enter last name" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Phone</label>
                      <input type="tel" className="form-control" name="phone" value={form.phone} onChange={handleChange} placeholder="+961 XX XXX XXX" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Email</label>
                      <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Select Service</label>
                      <select className="form-select" name="service" value={form.service} onChange={handleChange} required>
                        <option value="">Choose a service...</option>
                        {SERVICES.map(s => (
                          <option key={s.id} value={s.name}>{s.name} – LBP {s.price.toLocaleString()}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Preferred Date</label>
                      <input type="date" className="form-control" name="date" value={form.date} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Preferred Time</label>
                      <select className="form-select" name="time" value={form.time} onChange={handleChange} required>
                        <option value="">Select time...</option>
                        {['9:00 AM','10:00 AM','11:00 AM','12:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'].map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Special Requirements</label>
                      <textarea className="form-control" name="notes" rows="2" value={form.notes} onChange={handleChange} placeholder="Any skin concerns or allergies..."></textarea>
                    </div>
                  </div>
                  <div className="d-flex gap-2 mt-4">
                    <button type="submit" className="btn text-white fw-semibold flex-grow-1"
                      style={{ background: 'linear-gradient(135deg,#7C3AED,#9333EA)', border: 'none', borderRadius: 8 }}>
                      <i className="bi bi-calendar-check me-2"></i>Confirm Booking
                    </button>
                    <button type="button" className="btn btn-outline-secondary" onClick={onClose}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Services = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const openModal = (service) => { setSelectedService(service); setModalOpen(true); };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="text-white py-5 text-center"
        style={{ background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 50%, #A855F7 100%)' }}>
        <h1 className="display-5 fw-bold" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Premium Skin Care Services</h1>
        <p className="lead mb-4">Professional treatments by Lebanese skincare experts</p>
        <button className="btn btn-warning btn-lg fw-semibold px-4" onClick={() => openModal(null)}>
          <i className="bi bi-calendar-check me-2"></i>Book Appointment
        </button>
      </div>

      <div className="container py-5">
        <div className="row">
          {/* Services List */}
          <div className="col-lg-8">
            <h2 className="mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Our Signature Services</h2>
            {SERVICES.map(service => (
              <div key={service.id} className="card border-0 shadow-sm mb-4"
                style={{ borderRadius: 14, overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 10px 28px rgba(124,58,237,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
                <div className="row g-0">
                  <div className="col-md-4">
                    <img src={service.img} className="img-fluid h-100" alt={service.name}
                      style={{ objectFit: 'cover', minHeight: 160 }} />
                  </div>
                  <div className="col-md-8">
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="fw-bold mb-0" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{service.name}</h5>
                        <span className="badge rounded-pill" style={{ background: '#E9D5FF', color: '#7C3AED' }}>
                          <i className="bi bi-clock me-1"></i>{service.duration}
                        </span>
                      </div>
                      <p className="text-muted small mb-3">{service.description}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fw-bold fs-5" style={{ color: '#7C3AED' }}>LBP {service.price.toLocaleString()}</span>
                        <button className="btn text-white btn-sm"
                          style={{ background: 'linear-gradient(135deg,#7C3AED,#9333EA)', border: 'none', borderRadius: 20, padding: '6px 18px' }}
                          onClick={() => openModal(service)}>
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            <div className="sticky-top" style={{ top: 80 }}>
              {/* Hours */}
              <div className="card border-0 shadow-sm mb-3" style={{ borderRadius: 14 }}>
                <div className="card-header text-white fw-semibold" style={{ background: 'linear-gradient(135deg,#7C3AED,#9333EA)', borderRadius: '14px 14px 0 0' }}>
                  <i className="bi bi-clock me-2"></i>Opening Hours
                </div>
                <div className="card-body small">
                  <div className="d-flex justify-content-between py-1 border-bottom"><span>Monday – Friday</span><span className="fw-semibold">9AM – 8PM</span></div>
                  <div className="d-flex justify-content-between py-1 border-bottom"><span>Saturday</span><span className="fw-semibold">10AM – 6PM</span></div>
                  <div className="d-flex justify-content-between py-1"><span>Sunday</span><span className="fw-semibold">11AM – 4PM</span></div>
                  <p className="text-muted mt-2 mb-0" style={{ fontSize: '0.75rem' }}>Last appointment 1 hour before closing</p>
                </div>
              </div>

              {/* Special Offers */}
              <div className="card border-0 shadow-sm mb-3" style={{ borderRadius: 14, background: '#F3E8FF' }}>
                <div className="card-body">
                  <h6 className="fw-bold mb-3" style={{ color: '#7C3AED' }}>
                    <i className="bi bi-star-fill me-2" style={{ color: '#F59E0B' }}></i>Special Offers 2026
                  </h6>
                  <div className="p-3 bg-white rounded-3 mb-2">
                    <div className="fw-semibold small">Summer Glow Package</div>
                    <div className="text-muted small">Heritage Facial + Body Wrap</div>
                    <div className="fw-bold text-success">LBP 700,000 <del className="text-muted fw-normal small">800,000</del></div>
                  </div>
                  <div className="p-3 bg-white rounded-3">
                    <div className="fw-semibold small">Bridal Package</div>
                    <div className="text-muted small">3 sessions + products</div>
                    <div className="fw-bold text-success">LBP 1,500,000</div>
                  </div>
                  <p className="text-muted mt-2 mb-0" style={{ fontSize: '0.75rem' }}>Valid until December 31, 2026</p>
                </div>
              </div>

              {/* Location */}
              <div className="card border-0 shadow-sm" style={{ borderRadius: 14 }}>
                <div className="card-body small">
                  <h6 className="fw-bold mb-3" style={{ color: '#7C3AED' }}><i className="bi bi-geo-alt me-2"></i>Location</h6>
                  <p className="mb-1"><i className="bi bi-building me-2 text-muted"></i>Verdun Street, Beirut</p>
                  <p className="mb-1"><i className="bi bi-layers me-2 text-muted"></i>2nd Floor, Al-Mazloum Building</p>
                  <p className="mb-1"><i className="bi bi-telephone me-2 text-muted"></i>+961 1 234 567</p>
                  <p className="mb-0"><i className="bi bi-p-circle me-2 text-muted"></i>Free parking available</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Experts */}
        <h2 className="text-center mt-5 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Meet Our Skincare Experts</h2>
        <div className="row g-4">
          {[
            { name: 'Dr. Lina Haddad', role: 'Chief Dermatologist', bio: '15+ years experience in Lebanese skincare', edu: 'AUB Medical School, Class of 2011', initials: 'LH' },
            { name: 'Rania Khalil', role: 'Senior Esthetician', bio: 'Specialist in Mediterranean treatments', edu: 'Lebanese Beauty Institute, 2018', initials: 'RK' },
            { name: 'Nadia Salem', role: 'Skincare Specialist', bio: 'Expert in natural Lebanese ingredients', edu: 'International Beauty Academy, 2020', initials: 'NS' }
          ].map((expert, i) => (
            <div key={i} className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-4" style={{ borderRadius: 14, borderLeft: '4px solid #7C3AED' }}>
                <div className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 text-white fw-bold fs-4"
                  style={{ width: 80, height: 80, background: 'linear-gradient(135deg,#7C3AED,#9333EA)' }}>
                  {expert.initials}
                </div>
                <h5 className="fw-bold" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{expert.name}</h5>
                <p className="text-muted small mb-1" style={{ color: '#7C3AED !important' }}>{expert.role}</p>
                <p className="small mb-1">{expert.bio}</p>
                <p className="text-muted" style={{ fontSize: '0.75rem' }}>{expert.edu}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BookingModal show={modalOpen} onClose={() => setModalOpen(false)} service={selectedService} />
    </div>
  );
};

export default Services;
