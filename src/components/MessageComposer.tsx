import React, { useState } from 'react';
import { Send, Clock, Users } from 'lucide-react';
import { TeamMember } from '../types';

interface MessageComposerProps {
  teamMembers: TeamMember[];
  onSendMessage: (message: string, scheduledFor?: Date, recipients?: string[]) => void;
}

const MessageComposer: React.FC<MessageComposerProps> = ({ teamMembers, onSendMessage }) => {
  const [message, setMessage] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [selectedRecipients, setSelectedRecipients] = useState<string[]>([]);
  const [isScheduled, setIsScheduled] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    let scheduledFor: Date | undefined;
    if (isScheduled && scheduleDate && scheduleTime) {
      scheduledFor = new Date(`${scheduleDate}T${scheduleTime}`);
    }

    onSendMessage(
      message, 
      scheduledFor, 
      selectedRecipients.length > 0 ? selectedRecipients : undefined
    );
    
    setMessage('');
    setScheduleDate('');
    setScheduleTime('');
    setSelectedRecipients([]);
    setIsScheduled(false);
  };

  const toggleRecipient = (memberId: string) => {
    setSelectedRecipients(prev => 
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  const getCurrentDateTime = () => {
    const now = new Date();
    const date = now.toISOString().split('T')[0];
    const time = now.toTimeString().slice(0, 5);
    return { date, time };
  };

  const getMinDateTime = () => {
    const now = new Date();
    const minDate = now.toISOString().split('T')[0];
    const minTime = now.toTimeString().slice(0, 5);
    return { minDate, minTime };
  };

  const { minDate, minTime } = getMinDateTime();

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <Send className="w-5 h-5 mr-2 text-blue-500" />
        Send Team Message
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Message Content
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            rows={3}
            placeholder="Type your team message here..."
            required
          />
        </div>

        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="schedule"
            checked={isScheduled}
            onChange={(e) => setIsScheduled(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <label htmlFor="schedule" className="text-sm font-medium text-gray-700 flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            Schedule message
          </label>
        </div>

        {isScheduled && (
          <div className="grid grid-cols-2 gap-4 p-4 bg-blue-50 rounded-xl">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input
                type="date"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
                min={minDate}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required={isScheduled}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time
              </label>
              <input
                type="time"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                min={scheduleDate === minDate ? minTime : undefined}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required={isScheduled}
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Users className="w-4 h-4 mr-1" />
            Recipients (Leave empty to send to all)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {teamMembers.map((member) => (
              <label
                key={member.id}
                className="flex items-center space-x-2 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedRecipients.includes(member.id)}
                  onChange={() => toggleRecipient(member.id)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-lg">{member.avatar}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {member.name}
                  </div>
                  <div className={`text-xs ${
                    member.status === 'online' ? 'text-green-600' : 
                    member.status === 'busy' ? 'text-orange-600' : 'text-gray-500'
                  }`}>
                    {member.status}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!message.trim()}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 focus:ring-4 focus:ring-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {isScheduled ? 'Schedule Message' : 'Send Message'}
        </button>
      </form>
    </div>
  );
};

export default MessageComposer;