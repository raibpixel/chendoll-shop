import React from 'react';

function DetailPage({ product, onBack, onAddToCart }) {
  const fmt = (n) => 'Rp ' + parseInt(n).toLocaleString('id-ID');

  if (!product) return null;

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={onBack}>
        <i className="ti ti-arrow-left" aria-hidden="true"></i> Kembali
      </button>
      <div className="detail-hero">{product.emoji}</div>
      <div className="detail-name">{product.name}</div>
      <div className="detail-price">{fmt(product.price)}</div>
      <div className="detail-desc">{product.desc || 'Tidak ada deskripsi.'}</div>
      <button className="btn-checkout" onClick={onAddToCart}>
        <i className="ti ti-shopping-cart" aria-hidden="true"></i> Tambah ke Keranjang
      </button>
    </div>
  );
}

export default DetailPage;