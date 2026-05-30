import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

const Home = () => {
  const { addToCart } = useCart();
  const featured = PRODUCTS.filter(p => p.badge).slice(0, 3);

  return (
    <div className="page-enter">

      {/* ── Hero ── */}
      <section style={{
        background: "linear-gradient(150deg, #2e1065 0%, #4C1D95 60%, #6B21A8 100%)",
        color: 'white',
        padding: '100px 0 80px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* subtle texture dots */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
        <div className="container position-relative">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <p style={{ color: '#d4a843', letterSpacing: 3, fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: 16 }}>
                Est. 2026 · Beirut, Lebanon
              </p>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', lineHeight: 1.15, marginBottom: 20 }}>
                Discover Your<br />Natural Lebanese<br />
                <span style={{ color: '#d4a843' }}>Glow</span>
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', maxWidth: 420, lineHeight: 1.7, marginBottom: 32 }}>
                Premium skincare products inspired by Lebanon's Mediterranean beauty traditions. Handcrafted with authentic local ingredients.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/products" className="btn-brand btn"
                  style={{ background: '#d4a843', color: '#2e1065', padding: '12px 28px', fontSize: '0.9rem', fontWeight: 600, borderRadius: 8 }}>
                  Shop Now
                </Link>
                <Link to="/services" className="btn btn-outline-light"
                  style={{ padding: '12px 28px', fontSize: '0.9rem', borderRadius: 8 }}>
                  Book a Service
                </Link>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/056/621/616/small/white-cosmetic-containers-and-gypsophila-flowers-template-photo.jpg"
                alt="Lebanese skincare"
                style={{ width: '100%', borderRadius: 20, boxShadow: '0 30px 80px rgba(0,0,0,0.4)' }}
              />
            </div>
          </div>

          {/* Stats row */}
          <div className="row mt-5 pt-4 border-top" style={{ borderColor: 'rgba(255,255,255,0.1) !important' }}>
            {[['9+', 'Products'], ['3', 'Locations'], ['100%', 'Natural'], ['Cruelty', 'Free']].map(([val, label]) => (
              <div key={label} className="col-3 text-center">
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#d4a843', fontFamily: 'Playfair Display, serif' }}>{val}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why us ── */}
      <section style={{ padding: '72px 0', background: '#fafafa' }}>
        <div className="container">
          <div className="text-center mb-5">
            <p style={{ color: '#7C3AED', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: 3, marginBottom: 8 }}>Why Lebanese Glow</p>
            <h2 style={{ fontSize: '2rem' }}>Made Different, On Purpose</h2>
          </div>
          <div className="row g-4">
            {[
              { icon: '🌿', title: 'Natural Ingredients', text: 'Every product uses authentic Lebanese ingredients — cedar, olive oil, rose water, pomegranate. No synthetic fillers.' },
              { icon: '🔬', title: 'Science-Backed', text: 'Formulated by Dr. Aya Mazloum, AUB dermatologist. Ancient traditions + modern skincare science.' },
              { icon: '🐇', title: 'Cruelty-Free', text: 'Certified by Cruelty-Free International. Tested on willing humans, never animals.' },
              { icon: '🇱🇧', title: 'Locally Made', text: 'Manufactured in Beirut, supporting Lebanese farmers and local supply chains.' }
            ].map((item, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <div className="bg-white p-4 rounded-3 h-100 card-hover" style={{ border: '1px solid #f0f0f0' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 12 }}>{item.icon}</div>
                  <h6 style={{ fontWeight: 600, marginBottom: 8 }}>{item.title}</h6>
                  <p style={{ color: '#6b7280', fontSize: '0.85rem', marginBottom: 0, lineHeight: 1.6 }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section style={{ padding: '72px 0' }}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-5">
            <div>
              <p style={{ color: '#7C3AED', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: 3, marginBottom: 6 }}>Our Products</p>
              <h2 style={{ fontSize: '2rem', marginBottom: 0 }}>Bestsellers</h2>
            </div>
            <Link to="/products" style={{ color: '#7C3AED', fontSize: '0.875rem', textDecoration: 'none', fontWeight: 500 }}>
              View all →
            </Link>
          </div>

          <div className="row g-4">
            {featured.map(product => (
              <div key={product.id} className="col-md-4">
                <div className="card border-0 card-hover h-100" style={{ borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}>
                  <div className="position-relative">
                    <img src={product.img} alt={product.name}
                      style={{ width: '100%', height: 220, objectFit: 'cover' }} />
                    {product.badge && (
                      <span className="position-absolute top-0 end-0 m-3 badge"
                        style={{ background: product.badge === 'BESTSELLER' ? '#d4a843' : '#7C3AED', color: 'white', fontSize: '0.7rem', padding: '5px 10px', borderRadius: 20 }}>
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-1">
                      <h6 style={{ fontWeight: 600, fontFamily: 'Playfair Display, serif', fontSize: '1rem', marginBottom: 0 }}>{product.name}</h6>
                      <span style={{ fontSize: '0.7rem', background: '#EDE9FE', color: '#7C3AED', padding: '2px 8px', borderRadius: 20, whiteSpace: 'nowrap', marginLeft: 8 }}>
                        {product.category}
                      </span>
                    </div>
                    <p style={{ color: '#6b7280', fontSize: '0.82rem', margin: '8px 0 16px', lineHeight: 1.5 }}>
                      {product.description}
                    </p>
                    <div className="d-flex justify-content-between align-items-center">
                      <span style={{ fontWeight: 700, color: '#4C1D95', fontSize: '0.95rem' }}>
                        LBP {product.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        style={{ background: '#7C3AED', color: 'white', border: 'none', borderRadius: 8, padding: '7px 16px', fontSize: '0.82rem', fontWeight: 500, cursor: 'pointer' }}>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ padding: '72px 0', background: '#fafafa' }}>
        <div className="container">
          <div className="text-center mb-5">
            <p style={{ color: '#7C3AED', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: 3, marginBottom: 8 }}>Reviews</p>
            <h2 style={{ fontSize: '2rem' }}>What Customers Say</h2>
          </div>
          <div className="row g-4">
            {[
              { text: 'My skin has never looked this good. The Cedar Serum cleared my hyperpigmentation in 3 weeks.', author: 'Sara K.', location: 'Beirut' },
              { text: 'Finally a local brand that actually works. The ingredients are real, you can smell the difference.', author: 'Nadia H.', location: 'Jounieh' },
              { text: 'Bought the full routine and I get compliments every day. The jasmine night cream is unreal.', author: 'Layla M.', location: 'Tripoli' }
            ].map((t, i) => (
              <div key={i} className="col-md-4">
                <div className="bg-white p-4 rounded-3 h-100" style={{ border: '1px solid #f0f0f0' }}>
                  <div style={{ color: '#d4a843', marginBottom: 12, fontSize: '0.9rem' }}>★★★★★</div>
                  <p style={{ color: '#374151', fontSize: '0.9rem', lineHeight: 1.6, fontStyle: 'italic', marginBottom: 16 }}>
                    "{t.text}"
                  </p>
                  <div style={{ fontSize: '0.8rem' }}>
                    <strong>{t.author}</strong>
                    <span style={{ color: '#9CA3AF', marginLeft: 6 }}>· {t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section style={{ background: 'linear-gradient(135deg, #2e1065, #4C1D95)', padding: '60px 0', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ marginBottom: 12 }}>Ready to Start Your Skincare Journey?</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 28 }}>Book a free skin consultation with our dermatologist team</p>
          <Link to="/services"
            style={{ background: '#d4a843', color: '#2e1065', padding: '12px 32px', borderRadius: 8, textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
