import React, { useState, useEffect } from 'react';
import axios from 'axios';
import type { Product, User } from '../types';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]); 
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]); 
  const [search, setSearch] = useState<string>("");
  const [limit, setLimit] = useState<number>(8);

  const userJson = localStorage.getItem('user');
  const user: User | null = userJson ? JSON.parse(userJson) : null;

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await axios.get('http://localhost:3001/products');
        setAllProducts(res.data);
      } catch (e) {
        console.error("Failed to load products", e);
      }
    };
    loadProducts();
  }, []);

  useEffect(() => {
    const results = allProducts.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredProducts(results);
  }, [search, allProducts]);

  const visibleProducts = filteredProducts.slice(0, limit);

  return (
    <div className="home-container">
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="חפשי מוצר..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="products-grid">
        {visibleProducts.length > 0 ? (
          visibleProducts.map(p => (
            <ProductCard key={p.id} product={p} isAdmin={user?.isAdmin || false} />
          ))
        ) : (
          <div style={{gridColumn: '1/-1', textAlign: 'center', padding: '50px'}}>
             <h3>לא נמצאו מוצרים. וודאי שהשרת מופעל.</h3>
          </div>
        )}
      </div>

      {limit < filteredProducts.length && (
        <button className="load-more-btn" onClick={() => setLimit(prev => prev + 4)}>
          טען עוד מוצרים
        </button>
      )}
    </div>
  );
};

export default Home;