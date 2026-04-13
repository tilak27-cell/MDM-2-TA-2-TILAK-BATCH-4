import React from 'react';
import { Minus, Plus, X, ShoppingBag } from 'lucide-react';

export const Cart = ({ items, onUpdateQuantity, onRemove }) => {
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const tax = subtotal * 0.18;
  const total = subtotal + tax;
  const totalItems = items.reduce((s, i) => s + i.quantity, 0);

  const fmt = n => n.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  const handleCheckout = () => {
    alert(`Order placed successfully!\n\nTotal: ₹${fmt(total)}\nItems: ${totalItems}\n\nThank you for choosing Ebazaar.`);
  };

  return (
    <div style={s.cart}>
      {/* Header */}
      <div style={s.header}>
        <h2 style={s.title}>Your Bag {totalItems > 0 && <span>({totalItems})</span>}</h2>
      </div>

      {items.length === 0 ? (
        <div style={s.empty}>
          <div style={s.emptyIcon}><ShoppingBag size={32} /></div>
          <p style={s.emptyText}>Your bag is empty.</p>
        </div>
      ) : (
        <>
          <div style={s.itemsList}>
            {items.map(item => (
              <div key={item.id} style={s.item}>
                <div style={s.imgBox}>
                  <img src={item.image} alt={item.name} style={s.img} />
                </div>
                
                <div style={s.itemDetails}>
                  <div style={s.itemTop}>
                    <div>
                      <h4 style={s.itemName} title={item.name}>{item.name}</h4>
                      <p style={s.itemCat}>{item.category}</p>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)} 
                      style={s.removeBtn}
                      aria-label="Remove item"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  
                  <div style={s.itemBottom}>
                    <div style={s.quantityControl}>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        style={s.qtyBtn}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={s.qtyNum}>{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        style={s.qtyBtn}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    
                    <span style={s.itemPrice}>₹{fmt(item.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={s.footer}>
            <div style={s.summaryBox}>
              <div style={s.summaryRow}>
                <span style={s.summaryLabel}>Subtotal</span>
                <span style={s.summaryVal}>₹{fmt(subtotal)}</span>
              </div>
              <div style={s.summaryRow}>
                <span style={s.summaryLabel}>Estimated Tax (18%)</span>
                <span style={s.summaryVal}>₹{fmt(tax)}</span>
              </div>
              <div style={s.totalRow}>
                <span>Total</span>
                <span>₹{fmt(total)}</span>
              </div>
            </div>
            
            <button style={s.checkoutBtn} onClick={handleCheckout}>
              Secure Checkout
            </button>
            <p style={s.secureNote}>🔒 Secured by Stripe</p>
          </div>
        </>
      )}
    </div>
  );
};

const s = {
  cart: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    backgroundColor: 'var(--surface)',
  },
  header: {
    padding: '1.5rem',
    borderBottom: '1px solid var(--border)',
  },
  title: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--text)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  empty: {
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  },
  emptyIcon: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'var(--surface-muted)',
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem',
  },
  emptyText: {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  itemsList: {
    flex: '1',
    overflowY: 'auto',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  item: {
    display: 'flex',
    gap: '1rem',
  },
  imgBox: {
    width: '80px',
    height: '80px',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'var(--surface-muted)',
    overflow: 'hidden',
    flexShrink: '0',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  itemDetails: {
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  itemTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemName: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: 'var(--text)',
    lineHeight: '1.3',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    paddingRight: '1rem',
  },
  itemCat: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    marginTop: '0.25rem',
  },
  removeBtn: {
    color: 'var(--text-muted)',
    padding: '4px',
    marginTop: '-4px',
    transition: 'color 0.2s',
  },
  itemBottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '0.5rem',
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'var(--surface-muted)',
    borderRadius: 'var(--radius-sm)',
    padding: '2px',
  },
  qtyBtn: {
    width: '28px',
    height: '28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-secondary)',
  },
  qtyNum: {
    width: '24px',
    textAlign: 'center',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  itemPrice: {
    fontWeight: '600',
    fontSize: '0.95rem',
    color: 'var(--primary)',
  },
  footer: {
    padding: '1.5rem',
    borderTop: '1px solid var(--border)',
    backgroundColor: 'var(--surface)',
  },
  summaryBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
  },
  summaryLabel: {
    color: 'var(--text-secondary)',
  },
  summaryVal: {
    fontWeight: '500',
    color: 'var(--text)',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--text)',
    paddingTop: '0.75rem',
    borderTop: '1px solid var(--border)',
    marginTop: '0.25rem',
  },
  checkoutBtn: {
    width: '100%',
    padding: '1rem',
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: 'var(--radius-full)',
    fontWeight: '600',
    fontSize: '1rem',
    transition: 'background-color 0.2s',
    marginBottom: '0.75rem',
  },
  secureNote: {
    textAlign: 'center',
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.25rem',
  }
};

export default Cart;
