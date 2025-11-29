import React from 'react';
import { useTranslation } from 'react-i18next';

const UnauthorizedPage = () => {
  const { t } = useTranslation();
  return <h1>{t('unauthorizedTitle')}</h1>;
};

export default UnauthorizedPage;
