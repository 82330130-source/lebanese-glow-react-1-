import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{ background: '#2e1065', color: 'white', padding: '56px 0 32px' }}>
    <div className="container">
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span style={{ color: '#d4a843', fontSize: '1.2rem' }}>✦</span>
            <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem' }}>Lebanese Glow</span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: 16 }}>
            Premium Lebanese skincare rooted in Mediterranean traditions. Made in Beirut since 2026.
          </p>
          <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>
            <div className="mb-1"><i className="bi bi-geo-alt me-2"></i>Verdun Street, Beirut</div>
            <div className="mb-1"><i className="bi bi-telephone me-2"></i>+961 1 234 567</div>
            <div><i className="bi bi-envelope me-2"></i>info@lebaneseglow.com</div>
          </div>
        </div>

        <div className="col-md-2 offset-md-1">
          <p style={{ color: '#d4a843', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 16 }}>Pages</p>
          {[['/', 'Home'], ['/products', 'Products'], ['/services', 'Services'], ['/about', 'About'], ['/contact', 'Contact']].map(([path, label]) => (
            <div key={path} className="mb-2">
              <Link to={path} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.85rem' }}>{label}</Link>
            </div>
          ))}
        </div>

        <div className="col-md-2">
          <p style={{ color: '#d4a843', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 16 }}>Hours</p>
          <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', lineHeight: 2 }}>
            <div>Mon–Fri: 9AM–8PM</div>
            <div>Saturday: 10AM–6PM</div>
            <div>Sunday: 11AM–4PM</div>
          </div>
        </div>

        <div className="col-md-3">
          <p style={{ color: '#d4a843', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 16 }}>Follow Us</p>
          <div className="d-flex gap-3">
            {['instagram', 'facebook', 'whatsapp', 'tiktok'].map(s => (
              <a key={s} href="#" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem' }}>
                <i className={`bi bi-${s}`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', margin: 0 }}>© 2026 Lebanese Glow. All rights reserved.</p>
        <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', margin: 0 }}>Made in Beirut 🇱🇧</p>
      </div>
    </div>
  </footer>
);

export default Footer;
