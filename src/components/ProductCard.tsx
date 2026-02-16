import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import type { Product } from '../types';

interface Props {
  product: Product;
  isAdmin: boolean;
}

const ProductCard: React.FC<Props> = ({ product, isAdmin }) => {
  const navigate = useNavigate();

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation(); 

    if (!window.confirm(`את בטוחה שברצונך למחוק את ${product.name}?`)) return;

    try {
      await axios.delete(`http://localhost:3001/products/${product.id}`);
      alert('המוצר נמחק בהצלחה');
      window.location.reload(); 
    } catch (error) {
      console.error("Delete error:", error);
      alert('שגיאה במחיקת המוצר מהשרת');
    }
  };

  const goToDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-card" onClick={goToDetails} style={{ cursor: 'pointer' }}>
      <img src={product.image} alt={product.name} />
      <div className="category">{product.category}</div>
      <h3>{product.name}</h3>
      <div className="price">₪{product.price}</div>
      
      {isAdmin && (
        <button 
          className="delete-btn-admin"
          onClick={handleDelete}
          style={{
            marginTop: '10px',
            background: '#ff4d4d',
            color: 'white',
            border: 'none',
            padding: '8px 15px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          מחק מוצר
        </button>
      )}
    </div>
  );
};

export default ProductCard;