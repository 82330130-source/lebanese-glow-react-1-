import React from 'react';
import { useCart } from '../context/CartContext';

const Toast = () => {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
      background: '#2e1065', color: 'white',
      padding: '12px 20px', borderRadius: 10,
      fontSize: '0.875rem', fontWeight: 500,
      boxShadow: '0 8px 30px rgba(46,16,101,0.4)',
      display: 'flex', alignItems: 'center', gap: 10,
      animation: 'slideUp 0.3s ease'
    }}>
      <span style={{ color: '#d4a843', fontSize: '1rem' }}>✓</span>
      {toast}
      <style>{`@keyframes slideUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
};

export default Toast;
