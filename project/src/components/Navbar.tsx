import { Users, MessageCircle, User, LogOut, Search } from 'lucide-react';

interface NavbarProps {
  currentView: 'discover' | 'connections' | 'messages' | 'profile';
  onViewChange: (view: 'discover' | 'connections' | 'messages' | 'profile') => void;
  onLogout: () => void;
  unreadCount?: number;
  connectionRequestCount?: number;
}

export default function Navbar({
  currentView,
  onViewChange,
  onLogout,
  unreadCount = 0,
  connectionRequestCount = 0,
}: NavbarProps) {
  const navItems = [
    { id: 'discover' as const, icon: Search, label: 'Discover', badge: 0 },
    { id: 'connections' as const, icon: Users, label: 'Connections', badge: connectionRequestCount },
    { id: 'messages' as const, icon: MessageCircle, label: 'Messages', badge: unreadCount },
    { id: 'profile' as const, icon: User, label: 'Profile', badge: 0 },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-xl font-bold text-white">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">CollabSphere</h1>
              <p className="text-xs text-gray-500 hidden sm:block">Campus Collaboration Network</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`relative px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon size={20} />
                    <span className="hidden sm:inline">{item.label}</span>
                  </div>
                  {item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {item.badge > 9 ? '9+' : item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <button
              onClick={onLogout}
              className="ml-2 p-2 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
