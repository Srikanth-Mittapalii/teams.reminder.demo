import React from 'react';
import { Clock, MessageCircle, Users } from 'lucide-react';
import { Message, TeamMember } from '../types';
import { format, formatDistanceToNow, isPast } from 'date-fns';

interface MessageHistoryProps {
  messages: Message[];
  teamMembers: TeamMember[];
}

const MessageHistory: React.FC<MessageHistoryProps> = ({ messages, teamMembers }) => {
  const getAuthorName = (authorId: string) => {
    const author = teamMembers.find(member => member.id === authorId);
    return author ? author.name : 'Unknown';
  };

  const getRecipientNames = (recipientIds: string[]) => {
    if (recipientIds.length === teamMembers.length) {
      return 'Everyone';
    }
    return recipientIds
      .map(id => teamMembers.find(member => member.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  const sortedMessages = [...messages].sort(
    (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
  );

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <MessageCircle className="w-5 h-5 mr-2 text-green-500" />
        Message History
      </h2>
      
      {sortedMessages.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No messages sent yet</p>
        </div>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {sortedMessages.map((message) => {
            const isScheduled = message.scheduledFor && !isPast(message.scheduledFor);
            const isDelivered = !message.scheduledFor || isPast(message.scheduledFor);
            
            return (
              <div
                key={message.id}
                className={`p-4 rounded-xl border-l-4 ${
                  isScheduled
                    ? 'bg-blue-50 border-l-blue-500'
                    : isDelivered
                    ? 'bg-green-50 border-l-green-500'
                    : 'bg-gray-50 border-l-gray-500'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900">
                      {getAuthorName(message.authorId)}
                    </span>
                    {isScheduled && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        <Clock className="w-3 h-3 mr-1" />
                        Scheduled
                      </span>
                    )}
                    {isDelivered && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Delivered
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-gray-500">
                    {formatDistanceToNow(message.timestamp, { addSuffix: true })}
                  </span>
                </div>
                
                <p className="text-gray-800 mb-3">{message.content}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <Users className="w-3 h-3 mr-1" />
                      To: {getRecipientNames(message.recipients)}
                    </span>
                    {message.scheduledFor && (
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {isScheduled ? 'Scheduled for: ' : 'Sent at: '}
                        {format(message.scheduledFor, 'MMM d, yyyy h:mm a')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MessageHistory;