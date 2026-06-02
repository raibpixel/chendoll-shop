import React from 'react';

function Navbar({ page, cartCount, onNavigate }) {
  return (
    <nav className="navbar">
      <span className="navbar-brand" onClick={() => onNavigate('home')}>
        chendoll
      </span>
      <div className="navbar-actions">
        <button 
          className={`nav-btn ${page === 'home' ? 'active' : ''}`} 
          onClick={() => onNavigate('home')}
          aria-label="Home"
        >
          <i className="ti ti-home" aria-hidden="true"></i>
        </button>
        <button 
          className={`nav-btn ${page === 'cart' || page === 'checkout' ? 'active' : ''}`}
          onClick={() => onNavigate('cart')}
          aria-label="Cart"
        >
          <i className="ti ti-shopping-cart" aria-hidden="true"></i> my cart
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;