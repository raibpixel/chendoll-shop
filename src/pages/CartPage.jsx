import React from 'react';
import CartItem from '../components/CartItem';

function CartPage({ cart, cartTotal, onChangeQty, onRemove, onCheckout }) {
  const fmt = (n) => 'Rp ' + parseInt(n).toLocaleString('id-ID');
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <div>Keranjang kosong</div>
          <div style={{marginTop:'8px', fontSize:'12px'}}>Tambah produk dulu ya!</div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-title">Keranjang ({cartCount} item)</div>
      <div className="cart-list">
        {cart.map(item => (
          <CartItem 
            key={item.id}
            item={item}
            onChangeQty={onChangeQty}
            onRemove={onRemove}
          />
        ))}
      </div>
      <div className="cart-summary">
        {cart.map(item => (
          <div key={item.id} className="summary-row">
            <span>{item.name} x{item.qty}</span>
            <span>{fmt(item.price * item.qty)}</span>
          </div>
        ))}
        <div className="summary-total">
          <span>Total</span>
          <span>{fmt(cartTotal)}</span>
        </div>
        <button className="btn-checkout" onClick={onCheckout}>
          <i className="ti ti-credit-card" aria-hidden="true"></i> Lanjut Pembayaran
        </button>
      </div>
    </div>
  );
}

export default CartPage;