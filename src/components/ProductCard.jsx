import React from 'react';

function ProductCard({ product, onAddToCart, onEdit, onDelete, onViewDetail }) {
  const fmt = (n) => 'Rp ' + parseInt(n).toLocaleString('id-ID');

  return (
    <div className="product-card">
      <div className="product-img" onClick={onViewDetail}>
        {product.emoji}
      </div>
      <div className="product-info">
        <div className="product-name" onClick={onViewDetail} style={{cursor:'pointer'}}>
          {product.name}
        </div>
        <div className="product-price">{fmt(product.price)}</div>
        <div style={{display:'flex', gap:'4px'}}>
          <button className="btn-add" style={{flex:1}} onClick={onAddToCart}>
            + Keranjang
          </button>
          <button 
            className="btn-add" 
            style={{flex:0, padding:'6px 8px'}} 
            onClick={onEdit}
            aria-label="Edit"
          >
            <i className="ti ti-edit" style={{fontSize:'13px'}} aria-hidden="true"></i>
          </button>
          <button 
            className="btn-add" 
            style={{flex:0, padding:'6px 8px', color:'#E24B4A', borderColor:'#E24B4A'}} 
            onClick={onDelete}
            aria-label="Hapus"
          >
            <i className="ti ti-trash" style={{fontSize:'13px'}} aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;