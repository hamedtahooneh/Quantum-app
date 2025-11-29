import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { register } = useAuth();
  const { t } = useTranslation();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await register(username, email, password);
      setMessage(t('registrationSuccessRedirect'));
      setTimeout(() => navigate('/login'), 2000);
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
     <h1>{t('registerTitle')}</h1>
     <form onSubmit={handleRegister}>
       <div>
         <label htmlFor="username">{t('usernameLabel')}</label>
         <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)} required />
       </div>
       <div>
         <label htmlFor="email">{t('emailLabel')}</label>
         <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
       </div>
       <div>
         <label htmlFor="password">{t('passwordLabel')}</label>
         <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
       </div>
       <button type="submit">{t('registerButton')}</button>
     </form>
     {message && <p>{message}</p>}
   </div>
 );
};
export default RegisterPage;
