import React from 'react';

function CartItem({ item, onChangeQty, onRemove }) {
  const fmt = (n) => 'Rp ' + parseInt(n).toLocaleString('id-ID');

  return (
    <div className="cart-item">
      <div className="cart-item-emoji">{item.emoji}</div>
      <div className="cart-item-info">
        <div className="cart-item-name">{item.name}</div>
        <div className="cart-item-price">{fmt(item.price)}</div>
      </div>
      <div className="qty-ctrl">
        <button className="qty-btn" onClick={() => onChangeQty(item.id, -1)}>−</button>
        <span className="qty-num">{item.qty}</span>
        <button className="qty-btn" onClick={() => onChangeQty(item.id, 1)}>+</button>
      </div>
      <button className="btn-del" onClick={() => onRemove(item.id)} aria-label="Hapus">
        <i className="ti ti-trash" style={{fontSize:'14px'}} aria-hidden="true"></i>
      </button>
    </div>
  );
}

export default CartItem;