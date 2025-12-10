import { createContext, useState, useContext, useCallback } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  const showSuccess = useCallback((message) => {
    setNotification({ type: 'success', message });
    setTimeout(() => setNotification(null), 4000);
  }, []);

  const showError = useCallback((message) => {
    setNotification({ type: 'error', message });
    setTimeout(() => setNotification(null), 4000);
  }, []);

  const showInfo = useCallback((message) => {
    setNotification({ type: 'info', message });
    setTimeout(() => setNotification(null), 4000);
  }, []);

  const clearNotification = useCallback(() => {
    setNotification(null);
  }, []);

  const contextValue = {
    notification,
    showSuccess,
    showError,
    showInfo,
    clearNotification
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};

