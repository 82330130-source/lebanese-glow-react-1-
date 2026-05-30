import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS, CATEGORIES, PRICE_RANGES } from '../data/products';

const Products = () => {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activePriceRange, setActivePriceRange] = useState(0);
  const [sortBy, setSortBy] = useState('default');
  const [addedIds, setAddedIds] = useState({});

  useEffect(() => {
    const s = searchParams.get('search');
    if (s) setSearchQuery(s);
  }, [searchParams]);

  const handleAdd = (product) => {
    addToCart(product);
    setAddedIds(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedIds(prev => ({ ...prev, [product.id]: false })), 1500);
  };

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (activeCategory !== 'All') list = list.filter(p => p.category === activeCategory);
    const range = PRICE_RANGES[activePriceRange];
    list = list.filter(p => p.price >= range.min && p.price <= range.max);
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [searchQuery, activeCategory, activePriceRange, sortBy]);

  const clearFilters = () => { setSearchQuery(''); setActiveCategory('All'); setActivePriceRange(0); setSortBy('default'); };

  const sidebarBlock = (title, children) => (
    <div style={{ marginBottom: 24 }}>
      <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 2, color: '#7C3AED', fontWeight: 600, marginBottom: 12 }}>{title}</p>
      {children}
    </div>
  );

  return (
    <div className="page-enter">
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #2e1065, #4C1D95)', color: 'white', padding: '56px 0 40px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.4rem', marginBottom: 8 }}>All Products</h1>
        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.95rem' }}>Handcrafted in Lebanon with natural Mediterranean ingredients</p>
      </div>

      <div className="container" style={{ padding: '40px 15px' }}>
        <div className="row g-4">

          {/* Sidebar */}
          <div className="col-lg-3">
            <div style={{ background: '#fafafa', borderRadius: 14, padding: 24, border: '1px solid #f0f0f0', position: 'sticky', top: 80 }}>

              {sidebarBlock('Search', (
                <div style={{ position: 'relative' }}>
                  <input type="text" className="form-control"
                    style={{ paddingRight: 36, fontSize: '0.875rem', borderRadius: 8, border: '1px solid #e5e7eb' }}
                    placeholder="Product name..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')}
                      style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#9CA3AF', cursor: 'pointer', padding: 0 }}>✕</button>
                  )}
                </div>
              ))}

              {sidebarBlock('Category', (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => setActiveCategory(cat)}
                      style={{
                        background: activeCategory === cat ? '#7C3AED' : 'white',
                        color: activeCategory === cat ? 'white' : '#374151',
                        border: `1px solid ${activeCategory === cat ? '#7C3AED' : '#e5e7eb'}`,
                        borderRadius: 8, padding: '7px 14px',
                        fontSize: '0.83rem', fontWeight: activeCategory === cat ? 600 : 400,
                        cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
                        display: 'flex', justifyContent: 'space-between'
                      }}>
                      <span>{cat}</span>
                      <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>
                        {cat === 'All' ? PRODUCTS.length : PRODUCTS.filter(p => p.category === cat).length}
                      </span>
                    </button>
                  ))}
                </div>
              ))}

              {sidebarBlock('Price Range', (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {PRICE_RANGES.map((range, i) => (
                    <button key={i} onClick={() => setActivePriceRange(i)}
                      style={{
                        background: activePriceRange === i ? '#7C3AED' : 'white',
                        color: activePriceRange === i ? 'white' : '#374151',
                        border: `1px solid ${activePriceRange === i ? '#7C3AED' : '#e5e7eb'}`,
                        borderRadius: 8, padding: '7px 14px',
                        fontSize: '0.83rem', fontWeight: activePriceRange === i ? 600 : 400,
                        cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s'
                      }}>
                      {range.label}
                    </button>
                  ))}
                </div>
              ))}

              {(searchQuery || activeCategory !== 'All' || activePriceRange !== 0) && (
                <button onClick={clearFilters}
                  style={{ width: '100%', background: 'none', border: '1px solid #e5e7eb', borderRadius: 8, padding: '8px', color: '#6b7280', cursor: 'pointer', fontSize: '0.82rem' }}>
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Grid */}
          <div className="col-lg-9">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 10 }}>
              <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>
                <strong style={{ color: '#111' }}>{filtered.length}</strong> products
                {searchQuery && <> for "<strong>{searchQuery}</strong>"</>}
              </span>
              <select className="form-select form-select-sm"
                style={{ width: 'auto', fontSize: '0.85rem', borderRadius: 8, border: '1px solid #e5e7eb' }}
                value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="default">Default</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="name">Name: A–Z</option>
              </select>
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 0', color: '#9CA3AF' }}>
                <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔍</div>
                <h5 style={{ color: '#374151' }}>No products found</h5>
                <p style={{ fontSize: '0.875rem' }}>Try a different search term or reset filters</p>
                <button onClick={clearFilters}
                  style={{ background: '#7C3AED', color: 'white', border: 'none', borderRadius: 8, padding: '8px 20px', cursor: 'pointer', fontSize: '0.85rem' }}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="row g-4">
                {filtered.map(product => (
                  <div key={product.id} className="col-md-6 col-lg-4">
                    <div className="card-hover"
                      style={{ borderRadius: 14, overflow: 'hidden', background: 'white', border: '1px solid #f0f0f0', height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <div style={{ position: 'relative' }}>
                        <img src={product.img} alt={product.name}
                          style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                        {product.badge && (
                          <span style={{
                            position: 'absolute', top: 12, right: 12,
                            background: product.badge === 'BESTSELLER' ? '#d4a843' : product.badge === 'LIMITED' ? '#ef4444' : '#7C3AED',
                            color: 'white', fontSize: '0.68rem', fontWeight: 600,
                            padding: '4px 10px', borderRadius: 20, letterSpacing: 0.5
                          }}>
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                          <h6 style={{ fontWeight: 600, fontFamily: 'Playfair Display, serif', fontSize: '0.95rem', margin: 0, flex: 1 }}>
                            {product.name}
                          </h6>
                          <span style={{ fontSize: '0.68rem', background: '#EDE9FE', color: '#7C3AED', padding: '2px 8px', borderRadius: 20, marginLeft: 8, whiteSpace: 'nowrap', alignSelf: 'flex-start' }}>
                            {product.category}
                          </span>
                        </div>
                        <p style={{ color: '#6b7280', fontSize: '0.8rem', lineHeight: 1.5, flex: 1, marginBottom: 12 }}>
                          {product.description}
                        </p>
                        <div style={{ color: '#9CA3AF', fontSize: '0.72rem', marginBottom: 14 }}>
                          <i className="bi bi-box me-1"></i>{product.size}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 700, color: '#4C1D95', fontSize: '0.9rem' }}>
                            LBP {product.price.toLocaleString()}
                          </span>
                          <button onClick={() => handleAdd(product)}
                            style={{
                              background: addedIds[product.id] ? '#10B981' : '#7C3AED',
                              color: 'white', border: 'none', borderRadius: 8,
                              padding: '7px 14px', fontSize: '0.78rem', fontWeight: 600,
                              cursor: 'pointer', transition: 'background 0.2s'
                            }}>
                            {addedIds[product.id] ? '✓ Added' : 'Add to Cart'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
