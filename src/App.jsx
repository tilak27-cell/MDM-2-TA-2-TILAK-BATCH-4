import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Cart } from './components/Cart';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ContactPage from './pages/ContactPage';
import { Check } from 'lucide-react';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const cartCount = cartItems.reduce((t, i) => t + i.quantity, 0);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...product, quantity: 1 }];
    });
    
    // Auto-open logic can be annoying. Instead, just show the premium toast.
    showToast(`Added ${product.name} to your bag`);
  };

  const handleUpdateQuantity = (id, qty) => {
    if (qty < 1) return;
    setCartItems(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i));
  };

  const handleRemove = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div style={s.app}>
      <Header
        cartCount={cartCount}
        onToggleCart={() => setIsCartOpen(o => !o)}
        isCartOpen={isCartOpen}
      />

      <div style={s.mainLayout}>
        <main style={{ ...s.mainContent, marginRight: isCartOpen ? '400px' : '0' }}>
          <Routes>
            <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
            <Route path="/products" element={<ProductsPage onAddToCart={handleAddToCart} />} />
            <Route path="/products/:id" element={<ProductDetailPage onAddToCart={handleAddToCart} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={
              <div style={s.notFound}>
                <h2 style={s.notFound404}>404</h2>
                <h3 style={s.notFoundTitle}>Page not found</h3>
                <p style={s.notFoundDesc}>Sorry, we couldn't find the page you're looking for.</p>
                <a href="/" style={s.homeBtn}>Go back home</a>
              </div>
            } />
          </Routes>
        </main>

        {/* Cart Sidebar */}
        <aside style={{ ...s.sidebar, transform: isCartOpen ? 'translateX(0)' : 'translateX(100%)' }}>
          <Cart
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemove}
          />
        </aside>

        {/* Black overlay for mobile mostly, or generic dimming */}
        {isCartOpen && (
          <div 
            style={s.overlay} 
            onClick={() => setIsCartOpen(false)}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Premium Toast Notification */}
      <div style={{...s.toastWrapper, transform: toast ? 'translateY(0)' : 'translateY(150%)', opacity: toast ? 1 : 0}}>
        {toast && (
          <div role="status" aria-live="polite" style={s.toast}>
            <div style={s.toastIcon}><Check size={14} /></div>
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg)',
  },
  mainLayout: {
    display: 'flex',
    flex: 1,
    position: 'relative',
    overflow: 'hidden', // contained context for sidebar sliding
  },
  mainContent: {
    flex: 1,
    minWidth: 0,
    transition: 'margin-right 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    width: '100%',
  },
  sidebar: {
    position: 'fixed',
    top: '72px', // matches header height
    right: 0,
    bottom: 0,
    width: '400px',
    backgroundColor: 'var(--surface)',
    borderLeft: '1px solid var(--border)',
    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    zIndex: 90,
    boxShadow: '-4px 0 15px rgba(0,0,0,0.03)',
  },
  overlay: {
    position: 'fixed',
    top: '72px',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.2)',
    zIndex: 80,
    backdropFilter: 'blur(2px)',
    cursor: 'pointer',
  },
  toastWrapper: {
    position: 'fixed',
    bottom: '2rem',
    left: '0',
    right: '0',
    display: 'flex',
    justifyContent: 'center',
    pointerEvents: 'none',
    zIndex: 200,
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },
  toast: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    backgroundColor: 'var(--primary)',
    color: 'white',
    padding: '0.75rem 1.25rem 0.75rem 1rem',
    borderRadius: 'var(--radius-full)',
    fontSize: '0.9rem',
    fontWeight: '500',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2)',
    pointerEvents: 'auto',
  },
  toastIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: 'var(--success)',
    color: 'white',
  },
  notFound: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8rem 2rem',
    textAlign: 'center',
  },
  notFound404: {
    fontSize: '6rem',
    fontWeight: '800',
    color: 'var(--text-muted)',
    lineHeight: 1,
    marginBottom: '1rem',
  },
  notFoundTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    marginBottom: '1rem',
  },
  notFoundDesc: {
    color: 'var(--text-secondary)',
    marginBottom: '2rem',
    fontSize: '1.1rem',
  },
  homeBtn: {
    padding: '0.875rem 2rem',
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: 'var(--radius-full)',
    fontWeight: '600',
  }
};

export default App;
