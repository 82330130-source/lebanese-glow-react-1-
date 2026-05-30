import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { count, setCartOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchVal.trim())}`);
      setSearchVal('');
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark sticky-top"
      style={{
        background: '#2e1065',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.3)' : 'none',
        transition: 'box-shadow 0.3s',
        padding: '12px 0'
      }}
    >
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/" style={{ textDecoration: 'none' }}>
          <span style={{ color: '#d4a843', fontSize: '1.4rem' }}>✦</span>
          <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem', letterSpacing: '0.5px' }}>
            Lebanese Glow
          </span>
        </Link>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-1">
            {[['/', 'Home'], ['/products', 'Products'], ['/services', 'Services'], ['/about', 'About'], ['/contact', 'Contact']].map(([path, label]) => (
              <li key={path} className="nav-item">
                <Link
                  className="nav-link px-3"
                  to={path}
                  style={{
                    color: isActive(path) ? '#d4a843' : 'rgba(255,255,255,0.85)',
                    fontWeight: isActive(path) ? '600' : '400',
                    fontSize: '0.9rem',
                    borderBottom: isActive(path) ? '2px solid #d4a843' : '2px solid transparent',
                    transition: 'all 0.2s'
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="d-flex align-items-center gap-2">
            <form className="d-flex" onSubmit={handleSearch}>
              <div className="input-group input-group-sm">
                <input
                  type="text"
                  className="form-control border-0"
                  placeholder="Search..."
                  style={{ background: 'rgba(255,255,255,0.1)', color: 'white', maxWidth: 160, fontSize: '0.85rem' }}
                  value={searchVal}
                  onChange={e => setSearchVal(e.target.value)}
                />
                <button className="btn btn-sm" type="submit"
                  style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none' }}>
                  <i className="bi bi-search"></i>
                </button>
              </div>
            </form>

            <button
              className="btn btn-sm position-relative"
              onClick={() => setCartOpen(true)}
              style={{ background: '#d4a843', color: '#2e1065', fontWeight: '600', borderRadius: 8, padding: '6px 14px' }}
            >
              <i className="bi bi-bag me-1"></i>
              Cart
              {count > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: '0.6rem' }}>
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
