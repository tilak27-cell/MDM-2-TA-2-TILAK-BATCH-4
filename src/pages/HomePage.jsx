import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, RefreshCcw, Truck, HeadphonesIcon } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

const HomePage = ({ onAddToCart }) => {
  const trendingProducts = products.filter(p => p.rating >= 4.3).slice(0, 4);

  return (
    <div className="fade-in">
      {/* Premium Minimal Hero */}
      <section style={s.hero}>
        <div style={s.container}>
          <div style={s.heroInner}>
            <div style={s.heroContent}>
              <span style={s.heroLabel}>New Collection 2026</span>
              <h1 style={s.heroTitle}>Elevate Your<br />Digital Life.</h1>
              <p style={s.heroDesc}>
                Curated electronics and premium accessories designed for 
                creators, professionals, and tech enthusiasts.
              </p>
              <div style={s.heroActions}>
                <Link to="/products" style={s.btnPrimary}>
                  Explore Products
                </Link>
                <Link to="/contact" style={s.btnSecondary}>
                  Contact Sales
                </Link>
              </div>
            </div>
            
            {/* Minimalist Visual (Replacing messy graphics with clean blocks) */}
            <div style={s.heroVisual}>
              <div style={s.visualCardMain}>
                <img 
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80" 
                  alt="Premium Headphones" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
              <div style={s.visualCardAccent}>
                <p style={{ fontWeight: '600', fontSize: '2rem', lineHeight: 1 }}>4.8<span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/5</span></p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Average customer rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section style={s.featuresSection}>
        <div style={s.container}>
          <div style={s.featuresGrid}>
            {[
              { icon: <Truck size={24} strokeWidth={1.5} />, title: 'Free Express Delivery', desc: 'On all orders above ₹999.' },
              { icon: <ShieldCheck size={24} strokeWidth={1.5} />, title: 'Secure Checkouts', desc: 'Encrypted and safe payments.' },
              { icon: <RefreshCcw size={24} strokeWidth={1.5} />, title: '30-Day Returns', desc: 'No questions asked return policy.' },
              { icon: <HeadphonesIcon size={24} strokeWidth={1.5} />, title: 'Premium Support', desc: '24/7 dedicated customer service.' }
            ].map(f => (
              <div key={f.title} style={s.featureItem}>
                <div style={s.featureIcon}>{f.icon}</div>
                <h3 style={s.featureTitle}>{f.title}</h3>
                <p style={s.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section style={s.trendingSection}>
        <div style={s.container}>
          <div style={s.sectionHeader}>
            <h2 style={s.sectionTitle}>Trending Now</h2>
            <Link to="/products" style={s.linkAccent}>
              Shop all <ArrowRight size={16} />
            </Link>
          </div>
          
          <div style={s.productsGrid}>
            {trendingProducts.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const s = {
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 1.5rem',
  },
  hero: {
    padding: '4rem 0',
    backgroundColor: 'var(--surface-muted)',
    overflow: 'hidden',
  },
  heroInner: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '3rem',
    alignItems: 'center',
  },
  heroContent: {
    padding: '2rem 0',
  },
  heroLabel: {
    display: 'inline-block',
    fontSize: '0.85rem',
    fontWeight: '600',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--text-secondary)',
    marginBottom: '1.5rem',
  },
  heroTitle: {
    fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
    fontWeight: '800',
    letterSpacing: '-0.04em',
    color: 'var(--primary)',
    lineHeight: '1.05',
    marginBottom: '1.5rem',
  },
  heroDesc: {
    fontSize: '1.125rem',
    color: 'var(--text-secondary)',
    maxWidth: '480px',
    marginBottom: '2.5rem',
    lineHeight: '1.6',
  },
  heroActions: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
  },
  btnPrimary: {
    backgroundColor: 'var(--primary)',
    color: 'white',
    padding: '0.875rem 2rem',
    borderRadius: 'var(--radius-full)',
    fontWeight: '600',
    fontSize: '1rem',
    transition: 'all 0.2s ease',
    boxShadow: 'var(--shadow-md)',
  },
  btnSecondary: {
    backgroundColor: 'transparent',
    color: 'var(--primary)',
    padding: '0.875rem 2rem',
    borderRadius: 'var(--radius-full)',
    fontWeight: '600',
    fontSize: '1rem',
    border: '1px solid var(--border)',
    transition: 'all 0.2s ease',
  },
  heroVisual: {
    position: 'relative',
    height: '600px',
  },
  visualCardMain: {
    position: 'absolute',
    top: '5%',
    right: '0',
    width: '85%',
    height: '90%',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-float)',
  },
  visualCardAccent: {
    position: 'absolute',
    bottom: '10%',
    left: '0',
    backgroundColor: 'var(--surface)',
    padding: '1.5rem 2rem',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-md)',
    zIndex: 10,
  },
  featuresSection: {
    padding: '5rem 0',
    backgroundColor: 'var(--surface)',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '2.5rem',
  },
  featureItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  featureIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    backgroundColor: 'var(--surface-muted)',
    color: 'var(--primary)',
    borderRadius: 'var(--radius-full)',
    marginBottom: '0.5rem',
  },
  featureTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
  },
  featureDesc: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
  },
  trendingSection: {
    padding: '5rem 0',
    backgroundColor: 'var(--bg)',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: '3rem',
  },
  sectionTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    letterSpacing: '-0.02em',
  },
  linkAccent: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--primary)',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'opacity 0.2s ease',
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '2rem',
  }
};

export default HomePage;
