import { useState, useMemo } from 'react';
import { Send, MessageCircle } from 'lucide-react';
import { Message, Profile, Connection } from '../types';

interface MessagesViewProps {
  messages: Message[];
  profiles: Profile[];
  connections: Connection[];
  currentUserId: string;
  onSendMessage: (receiverId: string, content: string) => void;
  onMarkAsRead: (messageId: string) => void;
}

export default function MessagesView({
  messages,
  profiles,
  connections,
  currentUserId,
  onSendMessage,
  onMarkAsRead,
}: MessagesViewProps) {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');

  const connectedUserIds = useMemo(() => {
    return connections
      .filter(c => c.status === 'accepted')
      .map(c => c.requester_id === currentUserId ? c.receiver_id : c.requester_id);
  }, [connections, currentUserId]);

  const connectedUsers = profiles.filter(p => connectedUserIds.includes(p.id));

  const getMessagesWithUser = (userId: string) => {
    return messages
      .filter(m =>
        (m.sender_id === currentUserId && m.receiver_id === userId) ||
        (m.sender_id === userId && m.receiver_id === currentUserId)
      )
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
  };

  const getLastMessage = (userId: string) => {
    const userMessages = getMessagesWithUser(userId);
    return userMessages[userMessages.length - 1];
  };

  const getUnreadCount = (userId: string) => {
    return messages.filter(
      m => m.sender_id === userId && m.receiver_id === currentUserId && !m.read
    ).length;
  };

  const handleSendMessage = () => {
    if (messageText.trim() && selectedUserId) {
      onSendMessage(selectedUserId, messageText.trim());
      setMessageText('');
    }
  };

  const handleSelectUser = (userId: string) => {
    setSelectedUserId(userId);
    messages
      .filter(m => m.sender_id === userId && m.receiver_id === currentUserId && !m.read)
      .forEach(m => onMarkAsRead(m.id));
  };

  const selectedUser = profiles.find(p => p.id === selectedUserId);
  const chatMessages = selectedUserId ? getMessagesWithUser(selectedUserId) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Messages</h2>
        <p className="text-gray-600">Chat with your connections</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 250px)' }}>
        <div className="flex h-full">
          <div className="w-80 border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">Conversations</h3>
            </div>

            <div className="flex-1 overflow-y-auto">
              {connectedUsers.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  <MessageCircle size={48} className="mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No connections yet</p>
                </div>
              ) : (
                <div>
                  {connectedUsers.map(user => {
                    const lastMessage = getLastMessage(user.id);
                    const unreadCount = getUnreadCount(user.id);
                    const isSelected = selectedUserId === user.id;

                    return (
                      <button
                        key={user.id}
                        onClick={() => handleSelectUser(user.id)}
                        className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                          isSelected ? 'bg-blue-50' : ''
                        }`}
                      >
                        <img
                          src={user.avatar_url}
                          alt={user.full_name}
                          className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0 text-left">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-gray-900 truncate">{user.full_name}</h4>
                            {unreadCount > 0 && (
                              <span className="bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {unreadCount}
                              </span>
                            )}
                          </div>
                          {lastMessage && (
                            <p className="text-sm text-gray-600 truncate">
                              {lastMessage.sender_id === currentUserId ? 'You: ' : ''}
                              {lastMessage.content}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            {selectedUser ? (
              <>
                <div className="p-4 border-b border-gray-200 flex items-center gap-3">
                  <img
                    src={selectedUser.avatar_url}
                    alt={selectedUser.full_name}
                    className="w-10 h-10 rounded-full bg-gray-200"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{selectedUser.full_name}</h3>
                    <p className="text-xs text-gray-500">{selectedUser.department}</p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.length === 0 ? (
                    <div className="text-center text-gray-500 mt-8">
                      <p>No messages yet. Start the conversation!</p>
                    </div>
                  ) : (
                    chatMessages.map(message => {
                      const isOwnMessage = message.sender_id === currentUserId;

                      return (
                        <div
                          key={message.id}
                          className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-md px-4 py-2 rounded-lg ${
                              isOwnMessage
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p
                              className={`text-xs mt-1 ${
                                isOwnMessage ? 'text-blue-100' : 'text-gray-500'
                              }`}
                            >
                              {new Date(message.created_at).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="p-4 border-t border-gray-200">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!messageText.trim()}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send size={20} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <MessageCircle size={64} className="mx-auto mb-4 text-gray-300" />
                  <p className="text-lg">Select a conversation to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
