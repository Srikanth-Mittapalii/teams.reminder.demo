import React from 'react';
import { Users } from 'lucide-react';
import { TeamMember } from '../types';

interface TeamStatusProps {
  teamMembers: TeamMember[];
}

const TeamStatus: React.FC<TeamStatusProps> = ({ teamMembers }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'busy':
        return 'bg-orange-500';
      case 'offline':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  const statusCounts = teamMembers.reduce((acc, member) => {
    acc[member.status] = (acc[member.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <Users className="w-5 h-5 mr-2 text-indigo-500" />
        Team Status
      </h2>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-green-50 rounded-xl">
          <div className="text-2xl font-bold text-green-600">
            {statusCounts.online || 0}
          </div>
          <div className="text-sm text-green-700">Online</div>
        </div>
        <div className="text-center p-3 bg-orange-50 rounded-xl">
          <div className="text-2xl font-bold text-orange-600">
            {statusCounts.busy || 0}
          </div>
          <div className="text-sm text-orange-700">Busy</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-xl">
          <div className="text-2xl font-bold text-gray-600">
            {statusCounts.offline || 0}
          </div>
          <div className="text-sm text-gray-700">Offline</div>
        </div>
      </div>

      <div className="space-y-3">
        {teamMembers.map((member) => (
          <div key={member.id} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
            <div className="relative">
              <span className="text-2xl">{member.avatar}</span>
              <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(member.status)}`} />
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-900">{member.name}</div>
              <div className="text-sm text-gray-500">{member.email}</div>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              member.status === 'online' 
                ? 'bg-green-100 text-green-800'
                : member.status === 'busy'
                ? 'bg-orange-100 text-orange-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              {member.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamStatus;