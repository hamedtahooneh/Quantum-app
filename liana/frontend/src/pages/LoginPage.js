import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useTranslation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await login(email, password);
      setMessage(t('loginSuccessRedirect'));
      setTimeout(() => navigate('/profile'), 1000);
    } catch (error) {
      const resMessage =
        (error.response &&
          error.response.data &&
          error.response.data.msg) ||
        error.message ||
        error.toString();
      setMessage(t('errorMessage', { message: resMessage }));
    }
  };

  return (
   <div>
     <h1>{t('loginTitle')}</h1>
     <form onSubmit={handleLogin}>
       <div>
         <label htmlFor="email">{t('emailLabel')}</label>
         <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
       </div>
       <div>
         <label htmlFor="password">{t('passwordLabel')}</label>
         <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
       </div>
       <button type="submit">{t('loginButton')}</button>
     </form>
     {message && <p>{message}</p>}
   </div>
 );
};
export default LoginPage;
