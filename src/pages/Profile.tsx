import React, { useState } from 'react';
import type { User } from '../types';

const Profile: React.FC = () => {
  const userJson = localStorage.getItem('user');
  const initialUser: User | null = userJson ? JSON.parse(userJson) : null;

  const [name, setName] = useState(initialUser?.name || '');
  const [email, setEmail] = useState(initialUser?.email || '');

  const handleUpdate = () => {
    if (initialUser) {
      const updatedUser: User = { ...initialUser, name, email };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      alert('הפרטים עודכנו בהצלחה!');
      window.location.reload(); 
    }
  };

  if (!initialUser) return <h2>עליך להתחבר כדי לצפות בעמוד זה.</h2>;

  return (
    <div className="profile-page">
      <h2>הפרטים שלי</h2>
      <div className="field">
        <label>שם מלא:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="field">
        <label>אימייל:</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <button onClick={handleUpdate}>שמור שינויים</button>
    </div>
  );
};

export default Profile;

