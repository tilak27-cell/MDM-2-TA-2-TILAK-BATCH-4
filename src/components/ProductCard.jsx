import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';

export const ProductCard = ({ product, onAddToCart }) => {
  const { id, name, price, category, image, isNew, rating, reviews } = product;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      style={s.card} 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div style={s.imageBox}>
        {isNew && <span style={s.badge}>New</span>}
        <Link to={`/products/${id}`} style={{ display: 'block', height: '100%' }}>
          <img 
            src={image} 
            alt={name} 
            style={{
              ...s.image,
              transform: isHovered ? 'scale(1.05)' : 'scale(1)'
            }} 
            loading="lazy" 
          />
        </Link>
        
        {/* Quick Add Button (appears on hover) */}
        <button 
          style={{
            ...s.quickAdd,
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? 'translateY(0)' : 'translateY(10px)'
          }}
          onClick={(e) => {
            e.preventDefault();
            onAddToCart(product);
          }}
          aria-label={`Add ${name} to cart`}
        >
          <ShoppingBag size={16} />
          <span>Add to Bag</span>
        </button>
      </div>

      {/* Content */}
      <div style={s.content}>
        <div style={s.meta}>
          <span style={s.category}>{category}</span>
          <div style={s.rating}>
            <Star size={12} fill="currentColor" style={{ color: 'var(--warning)' }} />
            <span>{rating}</span>
            <span style={{ color: 'var(--text-muted)' }}>({reviews})</span>
          </div>
        </div>
        
        <Link to={`/products/${id}`} style={s.title}>{name}</Link>
        
        <div style={s.price}>₹{price.toLocaleString('en-IN')}</div>
      </div>
    </div>
  );
};

const s = {
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    position: 'relative',
    transition: 'transform 0.2s ease',
  },
  imageBox: {
    position: 'relative',
    aspectRatio: '4/5',
    backgroundColor: 'var(--surface-muted)',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  badge: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    backgroundColor: 'var(--surface)',
    color: 'var(--primary)',
    fontSize: '0.75rem',
    fontWeight: '600',
    padding: '4px 8px',
    borderRadius: 'var(--radius-sm)',
    zIndex: 2,
    boxShadow: 'var(--shadow-sm)',
  },
  quickAdd: {
    position: 'absolute',
    bottom: '12px',
    left: '12px',
    right: '12px',
    backgroundColor: 'var(--surface)',
    color: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '0.75rem',
    borderRadius: 'var(--radius-md)',
    fontWeight: '600',
    fontSize: '0.9rem',
    boxShadow: 'var(--shadow-md)',
    transition: 'all 0.2s ease',
    zIndex: 2,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    padding: '0 0.25rem',
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: '0.8rem',
    fontWeight: '500',
    color: 'var(--text-secondary)',
  },
  rating: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '0.8rem',
    fontWeight: '500',
    color: 'var(--text)',
  },
  title: {
    fontSize: '1rem',
    fontWeight: '500',
    color: 'var(--text)',
    lineHeight: '1.4',
    display: '-webkit-box',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  price: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'var(--primary)',
    marginTop: '0.25rem',
  }
};
