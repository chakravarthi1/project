import { useState } from 'react';
import { Check, X, Users, Clock } from 'lucide-react';
import { Connection, Profile } from '../types';

interface ConnectionsViewProps {
  connections: Connection[];
  profiles: Profile[];
  currentUserId: string;
  onAccept: (connectionId: string) => void;
  onReject: (connectionId: string) => void;
}

export default function ConnectionsView({
  connections,
  profiles,
  currentUserId,
  onAccept,
  onReject,
}: ConnectionsViewProps) {
  const [activeTab, setActiveTab] = useState<'pending' | 'accepted'>('pending');

  const getProfile = (userId: string) => {
    return profiles.find(p => p.id === userId);
  };

  const pendingRequests = connections.filter(
    c => c.status === 'pending' && c.receiver_id === currentUserId
  );

  const acceptedConnections = connections.filter(
    c => c.status === 'accepted' && (c.requester_id === currentUserId || c.receiver_id === currentUserId)
  );

  const renderPendingRequests = () => {
    if (pendingRequests.length === 0) {
      return (
        <div className="text-center py-12">
          <Clock size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No pending connection requests</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {pendingRequests.map(connection => {
          const requester = getProfile(connection.requester_id);
          if (!requester) return null;

          return (
            <div
              key={connection.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex items-start gap-4">
                <img
                  src={requester.avatar_url}
                  alt={requester.full_name}
                  className="w-16 h-16 rounded-full bg-gray-200"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-900">{requester.full_name}</h3>
                  <p className="text-sm text-gray-600 mb-1">{requester.department} - {requester.year}</p>
                  <p className="text-sm text-gray-700 mb-3">{requester.bio}</p>

                  {connection.message && (
                    <div className="bg-blue-50 border-l-4 border-blue-600 p-3 mb-4">
                      <p className="text-sm text-gray-700 italic">"{connection.message}"</p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={() => onAccept(connection.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Check size={18} />
                      Accept
                    </button>
                    <button
                      onClick={() => onReject(connection.id)}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <X size={18} />
                      Decline
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderAcceptedConnections = () => {
    if (acceptedConnections.length === 0) {
      return (
        <div className="text-center py-12">
          <Users size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No connections yet</p>
          <p className="text-gray-400 text-sm mt-2">Start connecting with collaborators!</p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {acceptedConnections.map(connection => {
          const otherUserId = connection.requester_id === currentUserId
            ? connection.receiver_id
            : connection.requester_id;
          const otherUser = getProfile(otherUserId);
          if (!otherUser) return null;

          return (
            <div
              key={connection.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 p-6"
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={otherUser.avatar_url}
                  alt={otherUser.full_name}
                  className="w-16 h-16 rounded-full bg-gray-200"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-900 truncate">{otherUser.full_name}</h3>
                  <p className="text-sm text-gray-600">{otherUser.department}</p>
                  <p className="text-xs text-gray-500">{otherUser.year}</p>
                </div>
              </div>

              <p className="text-sm text-gray-700 mb-4 line-clamp-2">{otherUser.bio}</p>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Check size={14} className="text-green-600" />
                Connected
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Connections</h2>
        <p className="text-gray-600">Manage your collaboration network</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm mb-6">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('pending')}
            className={`flex-1 px-6 py-4 font-medium transition-colors relative ${
              activeTab === 'pending'
                ? 'text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Pending Requests
            {pendingRequests.length > 0 && (
              <span className="ml-2 inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 rounded-full">
                {pendingRequests.length}
              </span>
            )}
            {activeTab === 'pending' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('accepted')}
            className={`flex-1 px-6 py-4 font-medium transition-colors relative ${
              activeTab === 'accepted'
                ? 'text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Connections ({acceptedConnections.length})
            {activeTab === 'accepted' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
        </div>
      </div>

      {activeTab === 'pending' ? renderPendingRequests() : renderAcceptedConnections()}
    </div>
  );
}
