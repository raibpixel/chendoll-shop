import React from 'react';

function CheckoutPage({ 
  cart, 
  cartTotal, 
  orderDone, 
  paymentMethod, 
  checkoutForm, 
  onPaymentMethodChange, 
  onCheckoutFormChange,
  onPlaceOrder,
  onBackToHome 
}) {
  const fmt = (n) => 'Rp ' + parseInt(n).toLocaleString('id-ID');

  if (orderDone) {
    return (
      <div className="page">
        <div className="success-state">
          <div className="success-icon">✅</div>
          <div className="success-title">Pesanan Berhasil!</div>
          <div className="success-sub">
            Terima kasih sudah belanja di Chendoll.<br/>
            Pesanan akan segera diproses.
          </div>
          <button className="btn-checkout" style={{maxWidth:'200px', margin:'0 auto'}} onClick={onBackToHome}>
            Belanja Lagi
          </button>
        </div>
      </div>
    );
  }

  const payments = [
    {val:'transfer', label:'Transfer Bank', icon:'ti-building-bank'},
    {val:'cod', label:'COD (Bayar di Tempat)', icon:'ti-motorbike'},
    {val:'ewallet', label:'E-Wallet (GoPay/OVO)', icon:'ti-wallet'},
  ];

  return (
    <div className="page">
      <div className="page-title">Checkout</div>
      <div className="checkout-two">
        <div>
          <div className="checkout-form">
            <div className="form-group">
              <label>Nama Penerima</label>
              <input 
                value={checkoutForm.nama} 
                onChange={(e) => onCheckoutFormChange({...checkoutForm, nama: e.target.value})}
                placeholder="Nama lengkap"
              />
            </div>
            <div className="form-group">
              <label>No. HP</label>
              <input 
                value={checkoutForm.phone} 
                onChange={(e) => onCheckoutFormChange({...checkoutForm, phone: e.target.value})}
                placeholder="08xx..."
              />
            </div>
            <div className="form-group">
              <label>Alamat</label>
              <input 
                value={checkoutForm.alamat} 
                onChange={(e) => onCheckoutFormChange({...checkoutForm, alamat: e.target.value})}
                placeholder="Jalan, No. rumah..."
              />
            </div>
            <div className="form-group">
              <label>Kota</label>
              <input 
                value={checkoutForm.kota} 
                onChange={(e) => onCheckoutFormChange({...checkoutForm, kota: e.target.value})}
                placeholder="Kota / Kabupaten"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="cart-summary" style={{marginTop:0}}>
            <div style={{fontSize:'13px', fontWeight:500, color:'var(--color-text-primary)', marginBottom:'8px'}}>
              Ringkasan Pesanan
            </div>
            {cart.map(item => (
              <div key={item.id} className="summary-row">
                <span>{item.emoji} {item.name} x{item.qty}</span>
                <span>{fmt(item.price * item.qty)}</span>
              </div>
            ))}
            <div className="summary-total">
              <span>Total</span>
              <span>{fmt(cartTotal)}</span>
            </div>
          </div>

          <div className="payment-section" style={{marginTop:'10px'}}>
            <div className="payment-title">
              <i className="ti ti-credit-card" style={{fontSize:'14px', verticalAlign:'-1px'}} aria-hidden="true"></i>
              {' '}Metode Pembayaran
            </div>
            {payments.map(p => (
              <label key={p.val} className={`payment-option ${paymentMethod === p.val ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="pay" 
                  value={p.val} 
                  checked={paymentMethod === p.val}
                  onChange={() => onPaymentMethodChange(p.val)}
                />
                <i className={`ti ${p.icon}`} style={{fontSize:'16px'}} aria-hidden="true"></i>
                {' '}{p.label}
              </label>
            ))}
          </div>
        </div>
      </div>

      <button className="btn-checkout" style={{marginTop:'16px'}} onClick={onPlaceOrder}>
        <i className="ti ti-check" aria-hidden="true"></i> Konfirmasi Pesanan
      </button>
    </div>
  );
}

export default CheckoutPage;