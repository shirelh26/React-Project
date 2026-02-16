import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { Product, Review, User } from '../types';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReviewContent, setNewReviewContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  const userJson = localStorage.getItem('user');
  const currentUser: User | null = userJson ? JSON.parse(userJson) : null;

  useEffect(() => {
    const fetchFullData = async () => {
      try {
        setLoading(true);
        const productRes = await axios.get<Product>(`http://localhost:3001/products/${id}`);
        setProduct(productRes.data);

        const reviewsRes = await axios.get<Review[]>(`http://localhost:3001/reviews?productId=${id}`);
        setReviews(reviewsRes.data);
      } catch (error) {
        console.error("שגיאה בטעינה:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchFullData();
  }, [id]);

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return alert("עליך להתחבר!");
    if (!newReviewContent.trim()) return;

    const newReview = {
      productId: id,
      userId: currentUser.id,
      userName: currentUser.name,
      content: newReviewContent
    };

    try {
      const res = await axios.post<Review>(`http://localhost:3001/reviews`, newReview);
      setReviews([...reviews, res.data]);
      setNewReviewContent("");
    } catch (error) {
      alert("שגיאה בשמירת חוות הדעת");
    }
  };

  const deleteReview = async (reviewId: string) => {
    if (!window.confirm("למחוק את חוות הדעת שלך?")) return;
    try {
      await axios.delete(`http://localhost:3001/reviews/${reviewId}`);
      setReviews(reviews.filter(r => r.id !== reviewId));
    } catch (e) {
      alert("שגיאה במחיקה");
    }
  };

  if (loading) return <div className="loader">טוען נתונים מהשרת...</div>;
  if (!product) return <div className="error-msg">המוצר (ID: {id}) לא נמצא.</div>;

  return (
    <div className="product-details-page">
      <button className="back-btn" onClick={() => navigate('/')}>← חזור לחנות</button>
      
      <div className="product-info-container">
        <img src={product.image} alt={product.name} style={{ maxWidth: '300px' }} />
        <div className="info">
          <h1>{product.name}</h1>
          <p>קטגוריה: {product.category}</p>
          <p className="price">מחיר: {product.price} ₪</p>
          <p>נרכש {product.salesCount} פעמים</p>
        </div>
      </div>

      <hr />

      <div className="reviews-section">
        <h3>חוות דעת גולשים</h3>

        {currentUser ? (
          <form className="add-review-form" onSubmit={handleAddReview}>
            <textarea 
              placeholder="כתבי מה דעתך על המוצר..."
              value={newReviewContent}
              onChange={(e) => setNewReviewContent(e.target.value)}
              required
            />
            <button type="submit" className="submit-btn">שלח חוות דעת</button>
          </form>
        ) : (
          <p>יש להתחבר כדי לכתוב חוות דעת.</p>
        )}

        <div className="reviews-list">
          {reviews.length > 0 ? (
            reviews.map(rev => (
              <div key={rev.id} className="review-card">
                <div className="review-header">
                  <strong>{rev.userName}</strong>
                  {currentUser?.id === rev.userId && (
                    <button className="delete-btn" onClick={() => deleteReview(rev.id)}>🗑️</button>
                  )}
                </div>
                <p>{rev.content}</p>
              </div>
            ))
          ) : (
            <p>אין עדיין חוות דעת למוצר זה.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;