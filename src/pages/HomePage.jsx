import React from 'react';
import ProductCard from '../components/ProductCard';

function HomePage({ products, search, onSearch, onAddProduct, onAddToCart, onEdit, onDelete, onViewDetail }) {
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="search-row">
        <input 
          placeholder="Cari produk..." 
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        <button className="nav-btn" onClick={onAddProduct}>
          <i className="ti ti-plus" aria-hidden="true"></i> Tambah
        </button>
      </div>
      <div className="product-grid">
        {filtered.length > 0 ? (
          filtered.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              onAddToCart={() => onAddToCart(product)}
              onEdit={() => onEdit(product)}
              onDelete={() => onDelete(product.id)}
              onViewDetail={() => onViewDetail(product.id)}
            />
          ))
        ) : (
          <div style={{color:'var(--color-text-secondary)', fontSize:'13px', padding:'20px'}}>
            Produk tidak ditemukan.
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;