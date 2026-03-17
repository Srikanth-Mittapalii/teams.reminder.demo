import React from 'react';
import { useNotifications } from './hooks/useNotifications';
import { useTeamMessages } from './hooks/useTeamMessages';
import NotificationPopup from './components/NotificationPopup';
import MessageComposer from './components/MessageComposer';
import MessageHistory from './components/MessageHistory';
import NotificationCenter from './components/NotificationCenter';
import TeamStatus from './components/TeamStatus';

function App() {
  const {
    notifications,
    activeNotification,
    showNotification,
    dismissNotification,
    markAsRead,
    clearAll,
  } = useNotifications();

  const {
    messages,
    teamMembers,
    sendMessage,
  } = useTeamMessages();

  // Demo function to show a sample notification
  const showDemoNotification = () => {
    showNotification({
      title: '✨ Demo Notification',
      message: 'This is how notifications will appear with iPhone-style animations!',
      type: 'system',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">TeamReminder</h1>
                <p className="text-sm text-gray-600">Smart team notifications with 10-min advance reminders</p>
              </div>
            </div>
            <button
              onClick={showDemoNotification}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 active:scale-95"
            >
              Demo Notification
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <MessageComposer 
              teamMembers={teamMembers}
              onSendMessage={sendMessage}
            />
            <MessageHistory 
              messages={messages}
              teamMembers={teamMembers}
            />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <NotificationCenter
              notifications={notifications}
              onMarkAsRead={markAsRead}
              onClearAll={clearAll}
            />
            <TeamStatus teamMembers={teamMembers} />
          </div>
        </div>
      </main>

      {/* Notification Popup */}
      <NotificationPopup
        notification={activeNotification}
        onDismiss={dismissNotification}
      />

      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" />
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000" />
      </div>
    </div>
  );
}

export default App;