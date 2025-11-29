import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const AdminDashboardPage = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h1>{t('adminDashboardTitle')}</h1>
      <p>{t('welcomeMessage')} {/* Re-using welcomeMessage, or could add a more specific one */}</p>
      <nav>
        <ul>
          <li>
            <Link to="/admin/user-management">{t('manageUsersLink')}</Link>
          </li>
          {/* Add other admin links here */}
        </ul>
      </nav>
    </div>
  );
};

export default AdminDashboardPage;
