import React, { useState, useEffect } from 'react';
import axios from 'axios';
import authService from '../services/authService'; // To get the token
import { useTranslation } from 'react-i18next';

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const { t } = useTranslation();

  const fetchUsers = async () => {
    setIsLoading(true);
    setError('');
    try {
      const token = authService.getToken();
      const response = await axios.get('http://localhost:5001/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(response.data);
    } catch (err) {
      setError(err.response?.data?.msg || t('fetchUsersError'));
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [t]); // Added t to useEffect dep array as it's used in error messages

  const handleRoleChange = async (userId, newRole) => {
    setError('');
    setSuccessMessage('');
    try {
      const token = authService.getToken();
      await axios.put(
        `http://localhost:5001/api/admin/users/${userId}/role`,
        { role: newRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccessMessage(t('roleUpdateSuccess', { userId }));
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.msg || t('roleUpdateError', { userId }));
    }
  };

  if (isLoading) return <p>{t('loadingUsersMessage')}</p>;
  if (error && users.length === 0) return <p style={{ color: 'red' }}>{t('errorMessage', { message: error })}</p>;

  return (
    <div>
      <h1>{t('userManagementTitle')}</h1>
      {error && !users.length && <p style={{ color: 'red' }}>{t('errorMessage', { message: error })}</p>}
      {/* Display general error if users list is populated but an error occurred during role change */}
      {error && users.length > 0 && <p style={{ color: 'red' }}>{t('errorMessage', { message: error })}</p>}
      {successMessage && <p style={{ color: 'green' }}>{t('successMessage', { message: successMessage })}</p>}

      {users.length === 0 && !isLoading && !error && <p>{t('noUsersFound')}</p>}
      {users.length > 0 && (
         <table>
         <thead>
             <tr>
             <th>{t('usersTableIdHeader')}</th>
             <th>{t('usersTableUsernameHeader')}</th>
             <th>{t('usersTableEmailHeader')}</th>
             <th>{t('usersTableRoleHeader')}</th>
             <th>{t('usersTableActionsHeader')}</th>
             </tr>
         </thead>
         <tbody>
             {users.map((user) => (
             <tr key={user._id}>
                 <td>{user._id}</td>
                 <td>{user.username}</td>
                 <td>{user.email}</td>
                 <td>{t('role' + user.role.charAt(0).toUpperCase() + user.role.slice(1))}</td>
                 <td>
                 <select
                     defaultValue={user.role}
                     onChange={(e) => handleRoleChange(user._id, e.target.value)}
                 >
                     <option value="staff">{t('roleStaff')}</option>
                     <option value="accountant">{t('roleAccountant')}</option>
                     <option value="admin">{t('roleAdmin')}</option>
                 </select>
                 </td>
             </tr>
             ))}
         </tbody>
         </table>
      )}
    </div>
  );
};

export default UserManagementPage;
