import React from 'react';

function ProductModal({ type, form, onFormChange, emojis, onSave, onClose }) {
  const handleInputChange = (field, value) => {
    onFormChange({...form, [field]: value});
  };

  const handleEmojiSelect = (emoji) => {
    onFormChange({...form, emoji});
  };

  return (
    <div 
      className="modal-bg" 
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal">
        <div className="modal-title">
          <span>{type === 'add' ? 'Tambah Produk' : 'Edit Produk'}</span>
          <button 
            style={{background:'none', border:'none', cursor:'pointer', color:'var(--color-text-secondary)', fontSize:'18px'}}
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <label>Nama Produk</label>
        <input 
          value={form.name} 
          onChange={(e) => handleInputChange('name', e.target.value)}
          placeholder="Nama produk"
        />

        <label>Harga (Rp)</label>
        <input 
          type="number" 
          value={form.price} 
          onChange={(e) => handleInputChange('price', e.target.value)}
          placeholder="contoh: 50000"
        />

        <label>Emoji Produk</label>
        <div style={{display:'flex', flexWrap:'wrap', gap:'6px', marginBottom:'4px'}}>
          {emojis.map(emoji => (
            <span 
              key={emoji}
              style={{
                fontSize:'22px',
                cursor:'pointer',
                padding:'2px',
                borderRadius:'4px',
                border: form.emoji === emoji ? '1.5px solid var(--color-border-primary)' : '1.5px solid transparent'
              }}
              onClick={() => handleEmojiSelect(emoji)}
            >
              {emoji}
            </span>
          ))}
        </div>

        <label>Deskripsi</label>
        <textarea 
          value={form.desc} 
          onChange={(e) => handleInputChange('desc', e.target.value)}
          placeholder="Deskripsi singkat..."
        />

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Batal</button>
          <button className="btn-primary" onClick={onSave}>Simpan</button>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;