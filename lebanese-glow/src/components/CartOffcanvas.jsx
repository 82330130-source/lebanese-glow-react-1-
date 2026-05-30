import React from 'react';
import { useCart } from '../context/CartContext';

const CartOffcanvas = () => {
  const { cart, removeFromCart, updateQty, clearCart, total, cartOpen, setCartOpen } = useCart();
  const fmt = (n) => `LBP ${n.toLocaleString()}`;

  return (
    <>
      {cartOpen && <div className="modal-backdrop show" style={{ zIndex: 1040 }} onClick={() => setCartOpen(false)} />}

      <div style={{
        position: 'fixed', top: 0, right: 0, height: '100vh',
        width: 400, background: 'white', zIndex: 1050,
        transform: cartOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column',
        boxShadow: '-4px 0 40px rgba(0,0,0,0.15)'
      }}>
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h5 style={{ margin: 0, fontFamily: 'Playfair Display, serif', fontWeight: 600 }}>Your Cart</h5>
            {cart.length > 0 && <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>{cart.reduce((s, i) => s + i.qty, 0)} items</span>}
          </div>
          <button onClick={() => setCartOpen(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#6b7280', padding: 4 }}>
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
          {cart.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 12 }}>
              <i className="bi bi-bag" style={{ fontSize: '3rem', color: '#d1d5db' }}></i>
              <p style={{ color: '#9CA3AF', margin: 0, fontSize: '0.9rem' }}>Your cart is empty</p>
              <button onClick={() => setCartOpen(false)}
                style={{ background: '#7C3AED', color: 'white', border: 'none', borderRadius: 8, padding: '8px 20px', cursor: 'pointer', fontSize: '0.85rem' }}>
                Browse Products
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: 14, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid #f5f5f5' }}>
                <img src={item.img} alt={item.name} style={{ width: 70, height: 70, objectFit: 'cover', borderRadius: 10, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 2 }}>{item.name}</div>
                  <div style={{ color: '#6b7280', fontSize: '0.75rem', marginBottom: 8 }}>{item.size}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button onClick={() => updateQty(item.id, item.qty - 1)}
                        style={{ width: 26, height: 26, borderRadius: '50%', border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                      <span style={{ fontSize: '0.88rem', fontWeight: 600, minWidth: 18, textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}
                        style={{ width: 26, height: 26, borderRadius: '50%', border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                    </div>
                    <div style={{ fontWeight: 700, color: '#4C1D95', fontSize: '0.85rem' }}>{fmt(item.price * item.qty)}</div>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id)}
                  style={{ background: 'none', border: 'none', color: '#d1d5db', cursor: 'pointer', alignSelf: 'flex-start', padding: 0, fontSize: '0.8rem' }}>
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid #f0f0f0', background: '#fafafa' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontWeight: 600 }}>Total</span>
              <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#4C1D95' }}>{fmt(total)}</span>
            </div>
            <button style={{ width: '100%', background: '#2e1065', color: 'white', border: 'none', borderRadius: 10, padding: '13px', fontWeight: 600, cursor: 'pointer', marginBottom: 8, fontSize: '0.9rem' }}>
              Checkout
            </button>
            <button onClick={clearCart}
              style={{ width: '100%', background: 'none', border: '1px solid #e5e7eb', borderRadius: 10, padding: '10px', color: '#6b7280', cursor: 'pointer', fontSize: '0.82rem' }}>
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartOffcanvas;
