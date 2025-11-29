import React, { useEffect, useState } from 'react';
import axios from 'axios';
import authService from '../services/authService'; // For token
import { useTranslation } from 'react-i18next';

const ProfilePage = () => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = authService.getToken();
        const response = await axios.get('http://localhost:5001/api/users/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserData(response.data);
      } catch (err) {
        setError(err.response?.data?.msg || t('fetchProfileError'));
      }
    };
    fetchUserData();
  }, [t]); // Added t to dependency array as it's used in error message

  if (error) return <p>{t('errorMessage', { message: error })}</p>;
  if (!userData) return <p>{t('loadingProfileMessage')}</p>;

  // Dynamically translate role
  const userRole = userData.role ? t('role' + userData.role.charAt(0).toUpperCase() + userData.role.slice(1)) : '';


  return (
    <div>
      <h1>{t('profileLink')}</h1> {/* Using profileLink for "Profile" title */}
      <p><strong>{t('usersTableIdHeader')}:</strong> {userData.id}</p>
      <p><strong>{t('usersTableUsernameHeader')}:</strong> {userData.username}</p>
      <p><strong>{t('usersTableRoleHeader')}:</strong> {userRole}</p>
    </div>
  );
};
export default ProfilePage;
