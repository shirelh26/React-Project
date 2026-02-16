import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; 
import type { Product } from '../types';

const AddProduct: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    imagePath: ''
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileName = e.target.files[0].name;
      setFormData({ ...formData, imagePath: fileName });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newProduct: Omit<Product, 'id'> = {
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      image: `/images/${formData.imagePath}`,
      salesCount: 0
    };

    try {
      await axios.post('http://localhost:3001/products', newProduct);
      
      alert('המוצר נוסף בהצלחה לשרת!');
      navigate('/'); 
    } catch (error) {
      console.error("Error adding product:", error);
      alert('שגיאה בהוספת המוצר. וודאי שהשרת (json-server) מופעל בפורט 3001');
    }
  };

  return (
    <div className="form-container">
      <h2>הוספת מוצר חדש</h2>
      <form onSubmit={handleSubmit}>
        
        <div className="form-group">
          <label>שם המוצר</label>
          <input 
            type="text" 
            placeholder="הזינו את שם המוצר"
            required 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
          />
        </div>

        <div className="form-group">
          <label>קטגוריה</label>
          <select 
            required 
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          >
            <option value="">בחרו קטגוריה</option>
            <option value="Weights">משקולות</option>
            <option value="Cardio">אירובי</option>
            <option value="Yoga">יוגה ופילאטיס</option>
            <option value="Accessories">אביזרים</option>
          </select>
        </div>

        <div className="form-group">
          <label>מחיר (₪)</label>
          <input 
            type="number" 
            placeholder="0"
            required 
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: e.target.value})} 
          />
        </div>

        <div className="form-group">
          <label>תמונת מוצר (מתיקיית public/images)</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input 
              type="file" 
              ref={fileInputRef}
              style={{ display: 'none' }} 
              accept="image/*"
              onChange={handleFileChange}
            />
            <button 
              type="button" 
              className="load-more-btn" 
              style={{ margin: 0, padding: '10px 20px', fontSize: '0.9rem' }}
              onClick={() => fileInputRef.current?.click()}
            >
              עיון בתיקייה
            </button>
            <span style={{ fontSize: '0.85rem', color: '#e2ff00', direction: 'ltr' }}>
              {formData.imagePath || 'לא נבחר קובץ'}
            </span>
          </div>
        </div>

        <button type="submit" className="submit-btn" style={{ marginTop: '20px' }}>
          פרסם מוצר בחנות
        </button>
        
      </form>
    </div>
  );
};

export default AddProduct;