import React from 'react';
import { useTranslation } from 'react-i18next';

const StaffDashboardPage = () => {
  const { t } = useTranslation();
  return <h1>{t('staffDashboardTitle')}</h1>;
};

export default StaffDashboardPage;
