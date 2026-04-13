import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';

export const Header = ({ cartCount, onToggleCart, isCartOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuBtn, setMobileMenuBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Clear search input on navigation
  useEffect(() => {
    if (location.pathname !== '/products') {
      setQuery('');
    }
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header style={{
      ...s.header,
      ...(scrolled ? s.headerScrolled : {}),
      ...(isCartOpen ? s.headerCartOpen : {})
    }}>
      <div style={s.container}>
        {/* Left: Mobile Menu Toggle & Logo */}
        <div style={s.leftGroup}>
          <button style={s.mobileBtn} onClick={() => setMobileMenuBtn(!mobileMenuBtn)}>
            {mobileMenuBtn ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <Link to="/" style={s.logo}>
            ebazaar<span style={s.logoDot}>.</span>
          </Link>
        </div>

        {/* Center: Navigation */}
        <nav style={{ ...s.nav, ...(mobileMenuBtn ? s.navMobileOpen : {}) }}>
          <NavLink to="/" end style={({ isActive }) => ({ ...s.navLink, ...(isActive ? s.navLinkActive : {}) })} onClick={() => setMobileMenuBtn(false)}>Home</NavLink>
          <NavLink to="/products" style={({ isActive }) => ({ ...s.navLink, ...(isActive ? s.navLinkActive : {}) })} onClick={() => setMobileMenuBtn(false)}>Shop</NavLink>
          <NavLink to="/contact" style={({ isActive }) => ({ ...s.navLink, ...(isActive ? s.navLinkActive : {}) })} onClick={() => setMobileMenuBtn(false)}>Contact</NavLink>
        </nav>

        {/* Right: Search & Cart */}
        <div style={s.rightGroup}>
          <form onSubmit={handleSearch} style={s.searchForm}>
            <Search size={16} style={s.searchIcon} />
            <input
              type="text"
              placeholder="Search..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              style={s.searchInput}
            />
          </form>

          <button onClick={onToggleCart} style={s.cartBtn} aria-label="Toggle Cart">
            <ShoppingBag size={20} />
            {!isCartOpen && cartCount > 0 && <span style={s.cartBadge}>{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};

const s = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    backgroundColor: 'var(--surface)',
    borderBottom: '1px solid transparent',
    transition: 'all 0.3s ease',
  },
  headerScrolled: {
    borderBottomColor: 'var(--border)',
    boxShadow: 'var(--shadow-sm)',
  },
  headerCartOpen: {
    borderBottomColor: 'var(--border)', // Keep border when cart is open to separate from content
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 1.5rem',
    height: '72px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  mobileBtn: {
    display: 'none', // Hidden on desktop, normally handled by media queries
    color: 'var(--text)',
    padding: '0.25rem',
  },
  logo: {
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    fontSize: '1.5rem',
    fontWeight: '800',
    letterSpacing: '-0.03em',
    color: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
  },
  logoDot: {
    color: 'var(--accent)',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
  },
  navLink: {
    fontSize: '0.95rem',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    position: 'relative',
    padding: '0.5rem 0',
  },
  navLinkActive: {
    color: 'var(--primary)',
    fontWeight: '600',
  },
  rightGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  searchForm: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
  },
  searchInput: {
    backgroundColor: 'var(--surface-muted)',
    border: '1px solid transparent',
    borderRadius: 'var(--radius-full)',
    padding: '0.5rem 1rem 0.5rem 2.25rem',
    fontSize: '0.9rem',
    width: '200px',
    transition: 'all 0.2s ease',
  },
  cartBtn: {
    position: 'relative',
    color: 'var(--text)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.25rem',
    transition: 'color 0.2s ease',
  },
  cartBadge: {
    position: 'absolute',
    top: '-4px',
    right: '-6px',
    backgroundColor: 'var(--accent)',
    color: 'white',
    fontSize: '0.7rem',
    fontWeight: '700',
    height: '18px',
    minWidth: '18px',
    borderRadius: '9px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 4px',
    border: '2px solid var(--surface)',
  }
};
