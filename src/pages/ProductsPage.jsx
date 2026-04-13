import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';

const ALL_CATEGORIES = ['All Products', ...new Set(products.map(p => p.category))];

const ProductsPage = ({ onAddToCart }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All Products');
  const [sort, setSort] = useState(searchParams.get('sort') || 'default');

  useEffect(() => {
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  useEffect(() => {
    const p = {};
    if (search) p.search = search;
    if (category !== 'All Products') p.category = category;
    if (sort !== 'default') p.sort = sort;
    setSearchParams(p, { replace: true });
  }, [search, category, sort]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (category !== 'All Products') list = list.filter(p => p.category === category);
    
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    
    return list;
  }, [search, category, sort]);

  const hasFilters = search || category !== 'All Products' || sort !== 'default';

  return (
    <div className="fade-in" style={s.page}>
      <div style={s.container}>
        {/* Page Header */}
        <div style={s.header}>
          <h1 style={s.title}>{category}</h1>
          <p style={s.count}>Showing {filtered.length} products</p>
        </div>

        {/* Toolbar */}
        <div style={s.toolbar}>
          {/* Category Pills */}
          <div style={s.categories} role="tablist">
            {ALL_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{ ...s.catPill, ...(category === cat ? s.catPillActive : {}) }}
                role="tab"
                aria-selected={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={s.controls}>
            {/* Search */}
            <div style={s.searchBox}>
              <Search size={16} style={s.searchIcon} />
              <input
                type="text"
                placeholder="Search catalog..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={s.searchInput}
              />
            </div>

            {/* Sort */}
            <div style={s.sortBox}>
              <SlidersHorizontal size={16} style={{ color: 'var(--text-muted)' }} />
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                style={s.select}
              >
                <option value="default">Sort by Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            
            {hasFilters && (
              <button 
                onClick={() => { setSearch(''); setCategory('All Products'); setSort('default'); }}
                style={s.clearBtn}
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div style={s.grid}>
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <div style={s.empty}>
            <div style={s.emptyIcon}><Search size={32} /></div>
            <h3 style={s.emptyTitle}>No products found</h3>
            <p style={s.emptyDesc}>Try adjusting your search or filters to find what you're looking for.</p>
            <button 
              onClick={() => { setSearch(''); setCategory('All Products'); setSort('default'); }}
              style={s.resetBtn}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const s = {
  page: {
    padding: '4rem 0',
    backgroundColor: 'var(--bg)',
    minHeight: '100vh',
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 1.5rem',
  },
  header: {
    marginBottom: '3rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    letterSpacing: '-0.02em',
    marginBottom: '0.5rem',
  },
  count: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
  },
  toolbar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    marginBottom: '3rem',
  },
  categories: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  catPill: {
    padding: '0.5rem 1.25rem',
    borderRadius: 'var(--radius-full)',
    fontSize: '0.9rem',
    fontWeight: '500',
    border: '1px solid var(--border)',
    backgroundColor: 'var(--surface)',
    color: 'var(--text-secondary)',
    transition: 'all 0.2s ease',
  },
  catPillActive: {
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderColor: 'var(--primary)',
  },
  controls: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '1rem',
  },
  searchBox: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    flex: '1',
    minWidth: '250px',
  },
  searchIcon: {
    position: 'absolute',
    left: '1rem',
    color: 'var(--text-muted)',
  },
  searchInput: {
    width: '100%',
    padding: '0.75rem 1rem 0.75rem 2.75rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border)',
    backgroundColor: 'var(--surface)',
    transition: 'border-color 0.2s',
  },
  sortBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    backgroundColor: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
  },
  select: {
    border: 'none',
    backgroundColor: 'transparent',
    fontWeight: '500',
    color: 'var(--text)',
    outline: 'none',
    paddingRight: '1.5rem',
    cursor: 'pointer',
  },
  clearBtn: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    fontWeight: '500',
    textDecoration: 'underline',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '2.5rem 2rem',
  },
  empty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6rem 2rem',
    textAlign: 'center',
    backgroundColor: 'var(--surface)',
    borderRadius: 'var(--radius-lg)',
    border: '1px dashed var(--border)',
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
    marginBottom: '1.5rem',
  },
  emptyTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  emptyDesc: {
    color: 'var(--text-secondary)',
    marginBottom: '2rem',
  },
  resetBtn: {
    padding: '0.75rem 1.5rem',
    backgroundColor: 'var(--primary)',
    color: 'white',
    borderRadius: 'var(--radius-full)',
    fontWeight: '500',
  }
};

export default ProductsPage;
