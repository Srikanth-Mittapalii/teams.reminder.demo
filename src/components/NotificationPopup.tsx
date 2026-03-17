import React, { useEffect, useState } from 'react';
import { X, Clock, MessageCircle, Bell } from 'lucide-react';
import { Notification } from '../types';

interface NotificationPopupProps {
  notification: Notification | null;
  onDismiss: () => void;
}

const NotificationPopup: React.FC<NotificationPopupProps> = ({ notification, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (notification) {
      setIsVisible(true);
      setIsLeaving(false);
    } else {
      setIsLeaving(true);
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [notification]);

  const handleDismiss = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onDismiss();
      setIsVisible(false);
      setIsLeaving(false);
    }, 300);
  };

  if (!notification || !isVisible) return null;

  const getIcon = () => {
    switch (notification.type) {
      case 'reminder':
        return <Clock className="w-5 h-5 text-orange-500" />;
      case 'message':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed top-4 right-4 z-50 pointer-events-none">
      <div
        className={`
          pointer-events-auto transform transition-all duration-300 ease-out
          ${isLeaving ? 'translate-x-full opacity-0 scale-95' : 'translate-x-0 opacity-100 scale-100'}
        `}
      >
        <div className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-2xl max-w-sm">
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                {getIcon()}
                <span className="text-xs text-gray-500 font-medium">
                  {formatTime(notification.timestamp)}
                </span>
              </div>
              <button
                onClick={handleDismiss}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <h3 className="font-semibold text-gray-900 mb-1 text-sm">
              {notification.title}
            </h3>
            
            <p className="text-gray-700 text-sm leading-relaxed">
              {notification.message}
            </p>
          </div>
          
          <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 rounded-b-2xl" />
        </div>
      </div>
    </div>
  );
};

export default NotificationPopup;