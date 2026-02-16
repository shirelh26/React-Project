import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema: Yup.object({
      name: Yup.string().min(2, 'שם קצר מדי').required('חובה להזין שם'),
      email: Yup.string().email('אימייל לא תקין').required('חובה'),
      password: Yup.string()
        .min(8, 'לפחות 8 תווים')
        .matches(/[A-Z]/, 'חובה אות גדולה אחת')
        .matches(/[a-z]/, 'חובה אות קטנה אחת')
        .matches(/[0-9]/, 'חובה לפחות מספר אחד')
        .required('חובה להזין סיסמה'),
    }),
    onSubmit: async (values) => {
      try {
        await axios.post('http://localhost:3001/users', {
          ...values,
          isAdmin: false,
        });
        setSubmitted(true); 
      } catch (error) {
        alert('שגיאה ברישום המשתמש');
      }
    },
  });

  if (submitted) {
    return (
      <div className="success-msg">
        <h2>הרישום בוצע בהצלחה! 🎉</h2>
        <p>עכשיו אפשר להיכנס למערכת.</p>
        <Link to="/login">לחצי כאן למעבר לדף ההתחברות</Link>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <h2>הרשמה לאתר</h2>
      <form onSubmit={formik.handleSubmit}>
        <input placeholder="שם מלא" {...formik.getFieldProps('name')} />
        {formik.touched.name && formik.errors.name && <span>{formik.errors.name}</span>}

        <input placeholder="אימייל" {...formik.getFieldProps('email')} />
        {formik.touched.email && formik.errors.email && <span>{formik.errors.email}</span>}

        <input type="password" placeholder="סיסמה חזקה" {...formik.getFieldProps('password')} />
        {formik.touched.password && formik.errors.password && <span>{formik.errors.password}</span>}

        <button type="submit">הירשם עכשיו</button>
      </form>
    </div>
  );
};

export default Register;