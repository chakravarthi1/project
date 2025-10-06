import { useState, useEffect } from 'react';
import AuthForm from './components/AuthForm';
import Navbar from './components/Navbar';
import DiscoverView from './components/DiscoverView';
import ConnectionsView from './components/ConnectionsView';
import MessagesView from './components/MessagesView';
import ProfileView from './components/ProfileView';
import { Profile, Skill, Connection, Message } from './types';
import { mockProfiles, mockSkills, mockConnections, mockMessages } from './lib/mockData';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string>('1');
  const [currentView, setCurrentView] = useState<'discover' | 'connections' | 'messages' | 'profile'>('discover');

  const [profiles, setProfiles] = useState<Profile[]>(mockProfiles);
  const [skills, setSkills] = useState<Skill[]>(mockSkills);
  const [connections, setConnections] = useState<Connection[]>(mockConnections);
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const currentProfile = profiles.find(p => p.id === currentUserId) || profiles[0];
  const currentUserSkills = skills.filter(s => s.user_id === currentUserId);

  const handleAuth = async (email: string, password: string, isSignUp: boolean) => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleConnect = (userId: string, message: string) => {
    const newConnection: Connection = {
      id: `conn-${Date.now()}`,
      requester_id: currentUserId,
      receiver_id: userId,
      status: 'pending',
      message,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setConnections([...connections, newConnection]);
  };

  const handleAcceptConnection = (connectionId: string) => {
    setConnections(connections.map(c =>
      c.id === connectionId ? { ...c, status: 'accepted' as const, updated_at: new Date().toISOString() } : c
    ));
  };

  const handleRejectConnection = (connectionId: string) => {
    setConnections(connections.filter(c => c.id !== connectionId));
  };

  const handleSendMessage = (receiverId: string, content: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      sender_id: currentUserId,
      receiver_id: receiverId,
      content,
      read: false,
      created_at: new Date().toISOString(),
    };
    setMessages([...messages, newMessage]);
  };

  const handleMarkAsRead = (messageId: string) => {
    setMessages(messages.map(m =>
      m.id === messageId ? { ...m, read: true } : m
    ));
  };

  const handleUpdateProfile = (updates: Partial<Profile>) => {
    setProfiles(profiles.map(p =>
      p.id === currentUserId ? { ...p, ...updates, updated_at: new Date().toISOString() } : p
    ));
  };

  const handleAddSkill = async (skillName: string, proficiencyLevel: string) => {
    const category = await classifySkill(skillName);

    const newSkill: Skill = {
      id: `skill-${Date.now()}`,
      user_id: currentUserId,
      skill_name: skillName,
      category,
      proficiency_level: proficiencyLevel as any,
      verified: false,
      created_at: new Date().toISOString(),
      endorsement_count: 0,
    };
    setSkills([...skills, newSkill]);
  };

  const handleDeleteSkill = (skillId: string) => {
    setSkills(skills.filter(s => s.id !== skillId));
  };

  const classifySkill = async (skillName: string): Promise<string> => {
    const technicalKeywords = ['programming', 'code', 'python', 'javascript', 'java', 'react', 'sql', 'data', 'machine learning', 'ai', 'web', 'software', 'engineering', 'cad', '3d printing', 'arduino'];
    const creativeKeywords = ['design', 'ui', 'ux', 'figma', 'photoshop', 'art', 'video', 'editing', 'animation', 'graphics'];
    const communicationKeywords = ['public speaking', 'presentation', 'writing', 'communication', 'debate', 'negotiation'];
    const businessKeywords = ['business', 'marketing', 'strategy', 'management', 'finance', 'accounting', 'sales'];
    const researchKeywords = ['research', 'analysis', 'statistics', 'survey', 'study'];

    const lowerSkill = skillName.toLowerCase();

    if (technicalKeywords.some(k => lowerSkill.includes(k))) return 'Technical';
    if (creativeKeywords.some(k => lowerSkill.includes(k))) return 'Creative';
    if (communicationKeywords.some(k => lowerSkill.includes(k))) return 'Communication';
    if (businessKeywords.some(k => lowerSkill.includes(k))) return 'Business';
    if (researchKeywords.some(k => lowerSkill.includes(k))) return 'Research';

    return 'Other';
  };

  const unreadCount = messages.filter(m => m.receiver_id === currentUserId && !m.read).length;
  const connectionRequestCount = connections.filter(c => c.receiver_id === currentUserId && c.status === 'pending').length;

  if (!isAuthenticated) {
    return <AuthForm onAuth={handleAuth} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        currentView={currentView}
        onViewChange={setCurrentView}
        onLogout={handleLogout}
        unreadCount={unreadCount}
        connectionRequestCount={connectionRequestCount}
      />

      {currentView === 'discover' && (
        <DiscoverView
          profiles={profiles}
          skills={skills}
          currentUserId={currentUserId}
          onConnect={handleConnect}
        />
      )}

      {currentView === 'connections' && (
        <ConnectionsView
          connections={connections}
          profiles={profiles}
          currentUserId={currentUserId}
          onAccept={handleAcceptConnection}
          onReject={handleRejectConnection}
        />
      )}

      {currentView === 'messages' && (
        <MessagesView
          messages={messages}
          profiles={profiles}
          connections={connections}
          currentUserId={currentUserId}
          onSendMessage={handleSendMessage}
          onMarkAsRead={handleMarkAsRead}
        />
      )}

      {currentView === 'profile' && (
        <ProfileView
          profile={currentProfile}
          skills={currentUserSkills}
          onUpdateProfile={handleUpdateProfile}
          onAddSkill={handleAddSkill}
          onDeleteSkill={handleDeleteSkill}
        />
      )}
    </div>
  );
}

export default App;
