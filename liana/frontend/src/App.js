// liana/frontend/src/App.js
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useNavigate }
    from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { useTranslation, Trans } from 'react-i18next';

import LanguageSwitcher from './components/LanguageSwitcher';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import StaffDashboardPage from './pages/StaffDashboardPage';
import ProfilePage from './pages/ProfilePage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import UserManagementPage from './pages/UserManagementPage';
import ProtectedRoute from './components/ProtectedRoute';

const AppNavActions = () => {
  const { currentUser, logout } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!currentUser) {
    return (
      <>
        <li><Link to="/login">{t('loginTitle')}</Link></li>
        <li><Link to="/register">{t('registerTitle')}</Link></li>
      </>
    );
  }
  return (
    <>
      <li><Link to="/profile">{t('profileLink')}</Link></li>
      {currentUser.role === 'admin' && <li><Link to="/admin">{t('adminDashboardLink')}</Link></li>}
      {(currentUser.role === 'staff' || currentUser.role === 'accountant') && <li><Link to="/staff">{t('staffDashboardLink')}</Link></li>}
      <li>
        <span style={{whiteSpace: 'nowrap'}}>{t('greeting', { username: currentUser.username, role: t(`role${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}`) })} </span>
        <button onClick={handleLogout}>{t('logoutButton')}</button>
      </li>
    </>
  );
};

function App() {
  const { i18n, t } = useTranslation();
  const { currentUser } = useAuth();

  useEffect(() => {
    const handleLanguageChange = (lng) => {
      if (lng === 'ar' || lng === 'fa') {
        document.documentElement.dir = 'rtl';
      } else {
        document.documentElement.dir = 'ltr';
      }
    };

    handleLanguageChange(i18n.resolvedLanguage); // Set initial direction

    i18n.on('languageChanged', handleLanguageChange);

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n, i18n.resolvedLanguage]);

  return (
    <Router>
      <div>
        <nav>
          <LanguageSwitcher />
          <ul>
            <AppNavActions />
          </ul>
        </nav>
        <hr />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/user-management" element={<UserManagementPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={['staff', 'accountant']} />}>
            <Route path="/staff" element={<StaffDashboardPage />} />
          </Route>
          <Route path="/" element={
             <div>
                 <h1>{t('welcomeMessage')}</h1>
                 {!currentUser &&
                    <p>
                        <Trans i18nKey="homePageMessage1">
                            Please <Link to="/login">login</Link> or <Link to="/register">register</Link>.
                        </Trans>
                    </p>
                 }
                 {currentUser && <p>{t('homePageMessage2')}</p>}
             </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
