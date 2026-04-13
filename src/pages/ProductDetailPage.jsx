import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { products } from '../data/products';

const ProductDetailPage = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div style={s.notFound}>
        <h2>Product not found</h2>
        <p>This item doesn't exist or has been removed.</p>
        <Link to="/products" style={s.btnPrimary}>Return to Shop</Link>
      </div>
    );
  }

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) onAddToCart(product);
  };

  return (
    <div className="fade-in" style={s.page}>
      <div style={s.container}>
        {/* Navigation Bar */}
        <div style={s.topNav}>
          <button onClick={() => navigate(-1)} style={s.backBtn}>
            <ArrowLeft size={18} />
            <span>Back</span>
          </button>
          
          <nav style={s.breadcrumb}>
            <Link to="/">Home</Link>
            <span style={s.divider}>/</span>
            <Link to="/products">Products</Link>
            <span style={s.divider}>/</span>
            <span style={s.current}>{product.category}</span>
          </nav>
        </div>

        {/* Product Layout */}
        <div style={s.layout}>
          {/* Image Gallery (Simplified to one large image) */}
          <div style={s.imageSection}>
            <div style={s.mainImageWrap}>
              {product.isNew && <span style={s.badge}>New Release</span>}
              <img src={product.image} alt={product.name} style={s.mainImage} />
            </div>
          </div>

          {/* Product Details */}
          <div style={s.detailsSection}>
            <div style={s.header}>
              <span style={s.category}>{product.category}</span>
              <h1 style={s.title}>{product.name}</h1>
              
              <div style={s.ratingRow}>
                <div style={s.stars}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      fill={i < Math.floor(product.rating) ? 'var(--warning)' : 'none'} 
                      color={i < Math.floor(product.rating) ? 'var(--warning)' : 'var(--border)'} 
                    />
                  ))}
                </div>
                <span style={s.ratingNum}>{product.rating}</span>
                <span style={s.reviewCount}>({product.reviews?.toLocaleString('en-IN')} reviews)</span>
              </div>
            </div>

            <div style={s.priceBlock}>
              <span style={s.price}>₹{product.price.toLocaleString('en-IN')}</span>
              <span style={s.tax}>Inclusive of all taxes</span>
            </div>

            <p style={s.description}>{product.description}</p>

            {/* Actions */}
            <div style={s.actionBlock}>
              <div style={s.quantitySelector}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={s.qtyBtn}>−</button>
                <span style={s.qtyNum}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={s.qtyBtn}>+</button>
              </div>

              <button onClick={handleAdd} style={s.addBtn}>
                <ShoppingBag size={18} />
                <span>Add to Bag</span>
              </button>
            </div>

            {/* Value Props */}
            <div style={s.valueProps}>
              <div style={s.valueProp}>
                <Truck size={20} color="var(--text-muted)" />
                <span>Free delivery over ₹999</span>
              </div>
              <div style={s.valueProp}>
                <ShieldCheck size={20} color="var(--text-muted)" />
                <span>1 Year Warranty included</span>
              </div>
            </div>

            {/* Specifications */}
            {product.specs && (
              <div style={s.specsBlock}>
                <h3 style={s.specsTitle}>Tech Specs</h3>
                <div style={s.specsList}>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} style={s.specRow}>
                      <span style={s.specKey}>{key}</span>
                      <span style={s.specVal}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const s = {
  notFound: {
    padding: '8rem 2rem',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  page: {
    padding: '2rem 0 6rem',
    backgroundColor: 'var(--surface)',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 1.5rem',
  },
  topNav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '3rem',
  },
  backBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text)',
    fontSize: '0.95rem',
    fontWeight: '500',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
  },
  divider: {
    color: 'var(--border)',
  },
  current: {
    color: 'var(--text)',
    fontWeight: '500',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '4rem',
    alignItems: 'start',
  },
  imageSection: {
    position: 'sticky',
    top: '100px',
  },
  mainImageWrap: {
    position: 'relative',
    aspectRatio: '1',
    backgroundColor: 'var(--surface-muted)',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
  },
  mainImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  badge: {
    position: 'absolute',
    top: '1.5rem',
    left: '1.5rem',
    backgroundColor: 'var(--surface)',
    color: 'var(--primary)',
    fontWeight: '600',
    fontSize: '0.8rem',
    padding: '0.4rem 1rem',
    borderRadius: 'var(--radius-full)',
    boxShadow: 'var(--shadow-sm)',
  },
  detailsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
    paddingTop: '2rem',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  category: {
    fontSize: '0.85rem',
    fontWeight: '600',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: 'var(--text-secondary)',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '800',
    letterSpacing: '-0.02em',
    lineHeight: '1.2',
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  stars: {
    display: 'flex',
    gap: '2px',
  },
  ratingNum: {
    fontWeight: '600',
    color: 'var(--text)',
  },
  reviewCount: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
  },
  priceBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  price: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--primary)',
  },
  tax: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: '1.7',
    color: 'var(--text-secondary)',
  },
  actionBlock: {
    display: 'grid',
    gridTemplateColumns: 'auto 1fr',
    gap: '1rem',
  },
  quantitySelector: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'var(--surface-muted)',
    borderRadius: 'var(--radius-md)',
    padding: '0.25rem',
  },
  qtyBtn: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.25rem',
    color: 'var(--text)',
  },
  qtyNum: {
    width: '32px',
    textAlign: 'center',
    fontWeight: '600',
  },
  addBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.75rem',
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: 'var(--radius-md)',
    fontWeight: '600',
    fontSize: '1.05rem',
    transition: 'all 0.2s ease',
  },
  btnPrimary: {
    backgroundColor: 'var(--primary)',
    color: 'white',
    padding: '0.875rem 2rem',
    borderRadius: 'var(--radius-full)',
    fontWeight: '600',
  },
  valueProps: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    padding: '1.5rem',
    backgroundColor: 'var(--surface-muted)',
    borderRadius: 'var(--radius-lg)',
  },
  valueProp: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    color: 'var(--text)',
    fontWeight: '500',
  },
  specsBlock: {
    borderTop: '1px solid var(--border)',
    paddingTop: '2.5rem',
  },
  specsTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    marginBottom: '1.5rem',
  },
  specsList: {
    display: 'flex',
    flexDirection: 'column',
  },
  specRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    padding: '1rem 0',
    borderBottom: '1px solid var(--border)',
  },
  specKey: {
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  specVal: {
    color: 'var(--text)',
    fontWeight: '500',
  }
};

export default ProductDetailPage;
