import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import DetailPage from './pages/DetailPage';
import ProductModal from './components/ProductModal';

const EMOJIS = ['🎀', '🧸', '👗', '👒', '💄', '💅', '🌸', '🎁'];

const INITIAL_PRODUCTS = [
  {id:1,name:'Dress Floral',price:120000,emoji:'👗',desc:'Dress bunga-bunga cantik, bahan adem.'},
  {id:2,name:'Topi Lucu',price:65000,emoji:'👒',desc:'Topi anyaman buat ke pantai atau jalan-jalan.'},
  {id:3,name:'Set Lipstik',price:89000,emoji:'💄',desc:'Set lipstik 3 warna, tahan lama 8 jam.'},
  {id:4,name:'Boneka Bear',price:75000,emoji:'🧸',desc:'Boneka beruang fluffy, cocok buat hadiah.'},
  {id:5,name:'Ribbon Set',price:45000,emoji:'🎀',desc:'Set pita rambut warna-warni isi 10 pcs.'},
  {id:6,name:'Buket Bunga',price:150000,emoji:'🌸',desc:'Buket bunga segar mix, cocok buat hadiah.'},
];

function App() {
  const [page, setPage] = useState('home');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);
  const [editId, setEditId] = useState(null);
  const [detailId, setDetailId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('transfer');
  const [orderDone, setOrderDone] = useState(false);
  const [nextId, setNextId] = useState(10);
  const [form, setForm] = useState({name:'',price:'',emoji:'🎁',desc:''});
  const [checkoutForm, setCheckoutForm] = useState({nama:'',alamat:'',kota:'',phone:''});

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  const addToCart = (product) => {
    const existing = cart.find(c => c.id === product.id);
    if (existing) {
      setCart(cart.map(c => c.id === product.id ? {...c, qty: c.qty + 1} : c));
    } else {
      setCart([...cart, {...product, qty: 1}]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(c => c.id !== id));
  };

  const changeQty = (id, delta) => {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    const newQty = item.qty + delta;
    if (newQty < 1) {
      removeFromCart(id);
    } else {
      setCart(cart.map(c => c.id === id ? {...c, qty: newQty} : c));
    }
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    setCart(cart.filter(c => c.id !== id));
  };

  const openAdd = () => {
    setModal('add');
    setEditId(null);
    setForm({name:'',price:'',emoji:'🎁',desc:''});
  };

  const openEdit = (product) => {
    setModal('edit');
    setEditId(product.id);
    setForm({name:product.name,price:product.price,emoji:product.emoji,desc:product.desc});
  };

  const closeModal = () => {
    setModal(null);
  };

  const saveProduct = () => {
    const {name, price, emoji, desc} = form;
    if (!name || !price) return;

    if (modal === 'add') {
      setProducts([...products, {id: nextId, name, price: parseInt(price), emoji: emoji || '🎁', desc}]);
      setNextId(nextId + 1);
    } else {
      setProducts(products.map(p => 
        p.id === editId 
          ? {id: p.id, name, price: parseInt(price), emoji: emoji || p.emoji, desc}
          : p
      ));
    }
    setModal(null);
  };

  const placeOrder = () => {
    setOrderDone(true);
    setCart([]);
  };

  const handleSetPage = (newPage) => {
    setPage(newPage);
    setOrderDone(false);
  };

  return (
    <div className="wrapper">
      <div className="app">
        <Navbar 
          page={page}
          cartCount={cartCount}
          onNavigate={handleSetPage}
        />
        
        {page === 'detail' && detailId ? (
          <DetailPage 
            product={products.find(p => p.id === detailId)}
            onBack={() => handleSetPage('home')}
            onAddToCart={() => {
              const prod = products.find(p => p.id === detailId);
              if (prod) addToCart(prod);
              handleSetPage('cart');
            }}
          />
        ) : page === 'cart' ? (
          <CartPage 
            cart={cart}
            cartTotal={cartTotal}
            onChangeQty={changeQty}
            onRemove={removeFromCart}
            onCheckout={() => handleSetPage('checkout')}
          />
        ) : page === 'checkout' ? (
          <CheckoutPage 
            cart={cart}
            cartTotal={cartTotal}
            orderDone={orderDone}
            paymentMethod={paymentMethod}
            checkoutForm={checkoutForm}
            onPaymentMethodChange={setPaymentMethod}
            onCheckoutFormChange={setCheckoutForm}
            onPlaceOrder={placeOrder}
            onBackToHome={() => handleSetPage('home')}
          />
        ) : (
          <HomePage 
            products={products}
            search={search}
            onSearch={setSearch}
            onAddProduct={openAdd}
            onAddToCart={addToCart}
            onEdit={openEdit}
            onDelete={deleteProduct}
            onViewDetail={(id) => {
              setDetailId(id);
              handleSetPage('detail');
            }}
          />
        )}
      </div>

      {modal && (
        <ProductModal 
          type={modal}
          form={form}
          onFormChange={setForm}
          emojis={EMOJIS}
          onSave={saveProduct}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;