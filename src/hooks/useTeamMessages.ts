import { useState, useEffect, useCallback } from 'react';
import { Message, TeamMember, Reminder } from '../types';
import { useNotifications } from './useNotifications';

const MOCK_TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@company.com',
    avatar: '👨‍💻',
    status: 'online',
  },
  {
    id: '2',
    name: 'Sarah Davis',
    email: 'sarah@company.com',
    avatar: '👩‍💼',
    status: 'online',
  },
  {
    id: '3',
    name: 'Mike Chen',
    email: 'mike@company.com',
    avatar: '👨‍🎨',
    status: 'busy',
  },
  {
    id: '4',
    name: 'Emma Wilson',
    email: 'emma@company.com',
    avatar: '👩‍🔬',
    status: 'offline',
  },
];

export const useTeamMessages = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [teamMembers] = useState<TeamMember[]>(MOCK_TEAM_MEMBERS);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const { showNotification } = useNotifications();

  const scheduleReminder = useCallback((message: Message) => {
    if (message.scheduledFor) {
      const reminderTime = new Date(message.scheduledFor.getTime() - 10 * 60 * 1000); // 10 minutes before
      
      const reminder: Reminder = {
        id: Date.now().toString(),
        messageId: message.id,
        scheduledFor: reminderTime,
        triggered: false,
        type: 'advance',
      };

      setReminders(prev => [...prev, reminder]);

      // Schedule the reminder notification
      const timeUntilReminder = reminderTime.getTime() - Date.now();
      if (timeUntilReminder > 0) {
        setTimeout(() => {
          showNotification({
            title: '⏰ Upcoming Message Reminder',
            message: `"${message.content}" is scheduled in 10 minutes`,
            type: 'reminder',
            messageId: message.id,
          });
          
          setReminders(prev => 
            prev.map(r => 
              r.id === reminder.id ? { ...r, triggered: true } : r
            )
          );
        }, timeUntilReminder);
      }
    }
  }, [showNotification]);

  const sendMessage = useCallback((content: string, scheduledFor?: Date, recipients: string[] = []) => {
    const message: Message = {
      id: Date.now().toString(),
      content,
      authorId: '1', // Current user
      timestamp: new Date(),
      scheduledFor,
      recipients: recipients.length > 0 ? recipients : teamMembers.map(m => m.id),
      reminders: [],
    };

    setMessages(prev => [...prev, message]);

    if (scheduledFor) {
      scheduleReminder(message);
    } else {
      // Immediate message notification
      showNotification({
        title: '💬 New Team Message',
        message: content,
        type: 'message',
        messageId: message.id,
      });
    }

    return message;
  }, [teamMembers, scheduleReminder, showNotification]);

  return {
    messages,
    teamMembers,
    reminders,
    sendMessage,
  };
};