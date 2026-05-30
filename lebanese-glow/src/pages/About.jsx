import React from 'react';

const timeline = [
  { date: 'January 2026', title: 'Foundation', text: 'Lebanese Glow was founded in Beirut with a small laboratory and big dreams.' },
  { date: 'March 2026', title: 'First Product Launch', text: 'Launched our signature Cedar Glow Serum, immediately becoming a bestseller across Lebanon.' },
  { date: 'June 2026', title: 'Verdun Boutique Opening', text: "Opened our first flagship store on Verdun Street, Beirut's beauty district." },
  { date: 'September 2026', title: 'International Recognition', text: 'Won the "Best Natural Skincare Brand" award at the Beirut Beauty Expo 2026.' },
  { date: 'November 2026', title: 'Expansion', text: 'Expanded distribution to major cities across Lebanon – Tripoli, Sidon, and Jounieh.' }
];

const ingredients = [
  { icon: 'bi-tree-fill', color: 'text-success', name: 'Lebanese Cedar', source: 'Mountains of North Lebanon' },
  { icon: 'bi-droplet-fill', color: 'text-warning', name: 'Olive Oil', source: "Koura Valley's finest" },
  { icon: 'bi-flower1', color: 'text-danger', name: 'Jasmine & Roses', source: 'Bekaa Valley gardens' },
  { icon: 'bi-circle-fill', color: 'text-primary', name: 'Pomegranate', source: 'Southern Lebanon orchards' },
  { icon: 'bi-star-fill', color: 'text-info', name: 'Orange Blossom', source: 'Citrus groves of Tyre' },
  { icon: 'bi-moisture', color: 'text-success', name: 'Thyme & Sage', source: 'Mount Lebanon herbs' },
  { icon: 'bi-water', color: 'text-primary', name: 'Dead Sea Minerals', source: 'Natural healing properties' },
  { icon: 'bi-sun', color: 'text-warning', name: 'Lavender', source: 'Lebanese mountain fields' }
];

const About = () => (
  <div className="page-wrapper">
    {/* Hero */}
    <section style={{
      background: "linear-gradient(rgba(0,0,0,0.4),rgba(76,29,149,0.5)), url('https://static.vecteezy.com/system/resources/thumbnails/056/621/616/small/white-cosmetic-containers-and-gypsophila-flowers-template-photo.jpg') center/cover",
      color: 'white', padding: '110px 0'
    }}>
      <div className="container text-center">
        <p className="small mb-2 text-uppercase" style={{ letterSpacing: 3, color: '#F59E0B' }}>Est. 2026 · Beirut, Lebanon</p>
        <h1 className="display-4 fw-bold mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Our Lebanese Heritage</h1>
        <p className="lead">Celebrating Mediterranean beauty traditions since 2026</p>
        <p className="mt-2">From the mountains of Lebanon to the shores of the Mediterranean</p>
      </div>
    </section>

    {/* Our Story */}
    <section className="py-5">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <p className="text-uppercase small fw-semibold mb-2" style={{ color: '#7C3AED', letterSpacing: 2 }}>Our Story</p>
            <h2 className="mb-4" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem' }}>Born from Lebanon's Rich Skincare Heritage</h2>
            <p className="text-muted">Lebanese Glow was founded in 2026 in Beirut with a mission to bring Lebanon's centuries-old skincare traditions to the modern world. Our founder, Dr. Aya Mazloum, grew up watching her grandmother create natural remedies from Lebanese cedar, olive oil, and Mediterranean herbs.</p>
            <p className="text-muted">Inspired by these family traditions and Lebanon's diverse natural resources, we combined ancient wisdom with 2026 skincare science to create products that celebrate Lebanese beauty while delivering visible results.</p>
            <p className="text-muted mb-0">Every product tells a story of Lebanon – from the cedar forests of the north to the orange blossoms of the south, from the olive groves of Koura to the rose gardens of the Bekaa Valley.</p>
          </div>
          <div className="col-lg-6">
            <img src="https://instanatural.com/cdn/shop/files/hi_res-c1-InstaNatural_r1_0153.webp?v=1698334715&width=1000"
              className="img-fluid rounded-4 shadow-lg" alt="Lebanese Skincare Heritage" />
          </div>
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-5" style={{ background: '#F3E8FF' }}>
      <div className="container">
        <h2 className="text-center mb-5" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Our Journey</h2>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            {timeline.map((item, i) => (
              <div key={i} className="d-flex gap-4 mb-4">
                <div className="d-flex flex-column align-items-center">
                  <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                    style={{ width: 44, height: 44, minWidth: 44, background: 'linear-gradient(135deg,#7C3AED,#9333EA)', fontSize: '0.8rem' }}>
                    {i + 1}
                  </div>
                  {i < timeline.length - 1 && <div style={{ width: 2, flex: 1, background: '#D8B4FE', margin: '4px 0' }}></div>}
                </div>
                <div className="pb-3">
                  <p className="text-muted small mb-1" style={{ color: '#7C3AED' }}>{item.date}</p>
                  <h5 className="fw-bold mb-1" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{item.title}</h5>
                  <p className="text-muted small mb-0">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-5">
      <div className="container">
        <h2 className="text-center mb-5" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Our Lebanese Values</h2>
        <div className="row g-4">
          {[
            { icon: 'bi-tree', title: 'Natural Heritage', text: 'We use only authentic Lebanese ingredients sourced from local farms and traditional producers.' },
            { icon: 'bi-people', title: 'Community Support', text: 'We partner with Lebanese farmers and support local communities across the country.' },
            { icon: 'bi-globe', title: 'Sustainable Future', text: "Committed to environmentally friendly practices and preserving Lebanon's natural beauty." }
          ].map((val, i) => (
            <div key={i} className="col-md-4">
              <div className="card border-0 shadow-sm text-center h-100 p-4"
                style={{ borderRadius: 14, transition: 'transform 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
                onMouseLeave={e => e.currentTarget.style.transform = ''}>
                <i className={`bi ${val.icon} display-4 mb-3`} style={{ color: '#7C3AED' }}></i>
                <h5 style={{ fontFamily: 'Cormorant Garamond, serif' }}>{val.title}</h5>
                <p className="text-muted small mb-0">{val.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Ingredients */}
    <section className="py-5" style={{ background: '#F3E8FF' }}>
      <div className="container">
        <h2 className="text-center mb-5" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Proudly Lebanese Ingredients</h2>
        <div className="row g-3">
          {ingredients.map((ing, i) => (
            <div key={i} className="col-md-3 col-6">
              <div className="bg-white rounded-3 p-3 text-center shadow-sm h-100">
                <i className={`bi ${ing.icon} display-5 mb-2 ${ing.color}`}></i>
                <h6 className="fw-bold small">{ing.name}</h6>
                <p className="text-muted mb-0" style={{ fontSize: '0.75rem' }}>{ing.source}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-5">
      <div className="container">
        <h2 className="text-center mb-5" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Our Leadership Team</h2>
        <div className="row g-4">
          {[
            { name: 'Dr. Aya Mazloum', role: 'Founder & CEO', bio: 'Dermatologist and entrepreneur with a vision to bring Lebanese skincare to the world. AUB Medical School graduate.', initials: 'AM' },
            { name: 'Khalil Abou Haidar', role: 'Head of Production', bio: 'Expert in natural ingredient sourcing and traditional Lebanese formulation methods. 20+ years experience.', initials: 'KA' },
            { name: 'Nadia Karam', role: 'Marketing Director', bio: 'Brand strategist focused on sharing Lebanese beauty traditions globally. LAU graduate.', initials: 'NK' }
          ].map((member, i) => (
            <div key={i} className="col-md-4">
              <div className="card border-0 shadow-sm text-center"
                style={{ borderRadius: 14, transition: 'transform 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
                onMouseLeave={e => e.currentTarget.style.transform = ''}>
                <div className="p-4 pb-2">
                  <div className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 text-white fw-bold fs-3"
                    style={{ width: 90, height: 90, background: 'linear-gradient(135deg,#7C3AED,#9333EA)' }}>
                    {member.initials}
                  </div>
                  <h5 className="fw-bold" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{member.name}</h5>
                  <p className="text-muted small mb-2">{member.role}</p>
                  <p className="text-muted small mb-3">{member.bio}</p>
                  <div className="d-flex justify-content-center gap-3">
                    <a href="#" style={{ color: '#7C3AED', fontSize: '1.2rem' }}><i className="bi bi-linkedin"></i></a>
                    <a href="#" style={{ color: '#7C3AED', fontSize: '1.2rem' }}><i className="bi bi-envelope"></i></a>
                  </div>
                </div>
                <div className="p-2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Certifications */}
    <section className="py-5" style={{ background: '#F3E8FF' }}>
      <div className="container">
        <h2 className="text-center mb-5" style={{ fontFamily: 'Cormorant Garamond, serif' }}>Certifications & Partnerships</h2>
        <div className="row g-4">
          {[
            { icon: 'bi-award', color: 'text-primary', title: 'Lebanese Ministry of Health', sub: 'Certified Products' },
            { icon: 'bi-shield-check', color: 'text-success', title: 'Cruelty-Free International', sub: 'No Animal Testing' },
            { icon: 'bi-recycle', color: 'text-info', title: 'Green Lebanon', sub: 'Sustainable Practices' },
            { icon: 'bi-building', color: 'text-warning', title: 'Lebanese Chamber of Commerce', sub: 'Member Since 2026' }
          ].map((cert, i) => (
            <div key={i} className="col-md-3 col-6 text-center">
              <div className="bg-white rounded-3 p-4 shadow-sm h-100">
                <i className={`bi ${cert.icon} display-4 mb-2 ${cert.color}`}></i>
                <h6 className="fw-bold small">{cert.title}</h6>
                <p className="text-muted mb-0" style={{ fontSize: '0.75rem' }}>{cert.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
