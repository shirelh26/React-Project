import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import type{ User } from '../types';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('אימייל לא תקין').required('שדה חובה'),
      password: Yup.string().required('שדה חובה'),
    }),
    onSubmit: async (values) => {
      try {
        const res = await axios.get<User[]>(
          `http://localhost:3001/users?email=${values.email}&password=${values.password}`
        );

        if (res.data.length > 0) {
          localStorage.setItem('user', JSON.stringify(res.data[0]));
          navigate('/');
          window.location.reload(); 
        } else {
          alert('אימייל או סיסמה אינם נכונים');
        }
      } catch (error) {
        console.error("Login error", error);
      }
    },
  });

  return (
    <div className="auth-container">
      <h2>כניסה למערכת</h2>
      <form onSubmit={formik.handleSubmit}>
        <div className="field">
          <input
            type="email"
            placeholder="אימייל"
            {...formik.getFieldProps('email')}
          />
          {formik.touched.email && formik.errors.email ? <div className="error">{formik.errors.email}</div> : null}
        </div>

        <div className="field">
          <input
            type="password"
            placeholder="סיסמה"
            {...formik.getFieldProps('password')}
          />
          {formik.touched.password && formik.errors.password ? <div className="error">{formik.errors.password}</div> : null}
        </div>

        <button type="submit">התחבר</button>
      </form>
    </div>
  );
};

export default Login;