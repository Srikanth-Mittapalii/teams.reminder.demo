export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar: string;
  status: 'online' | 'offline' | 'busy';
}

export interface Message {
  id: string;
  content: string;
  authorId: string;
  timestamp: Date;
  scheduledFor?: Date;
  recipients: string[];
  reminders: Reminder[];
}

export interface Reminder {
  id: string;
  messageId: string;
  scheduledFor: Date;
  triggered: boolean;
  type: 'advance' | 'immediate';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  type: 'reminder' | 'message' | 'system';
  read: boolean;
  messageId?: string;
}