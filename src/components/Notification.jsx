import { useNotification } from '../contexts/NotificationContext';
import '../styles/notifications.css';

export const Notification = () => {
  const { notification, clearNotification } = useNotification();

  if (!notification) return null;

  return (
    <div className={`notification notification-${notification.type}`}>
      <span className="notification-message">{notification.message}</span>
      <button className="notification-close" onClick={clearNotification}>
        ×
      </button>
    </div>
  );
};

