import { useState, useMemo } from 'react';
import { Search, Filter, Award, UserPlus, X } from 'lucide-react';
import { Profile, Skill } from '../types';

interface DiscoverViewProps {
  profiles: Profile[];
  skills: Skill[];
  currentUserId: string;
  onConnect: (userId: string, message: string) => void;
}

export default function DiscoverView({ profiles, skills, currentUserId, onConnect }: DiscoverViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [connectMessage, setConnectMessage] = useState('');

  const categories = useMemo(() => {
    const cats = new Set(skills.map(s => s.category));
    return ['all', ...Array.from(cats)];
  }, [skills]);

  const filteredProfiles = useMemo(() => {
    return profiles.filter(profile => {
      if (profile.id === currentUserId) return false;

      const userSkills = skills.filter(s => s.user_id === profile.id);
      const matchesSearch =
        profile.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profile.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        userSkills.some(s => s.skill_name.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory =
        selectedCategory === 'all' ||
        userSkills.some(s => s.category === selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [profiles, skills, currentUserId, searchTerm, selectedCategory]);

  const getUserSkills = (userId: string) => {
    return skills.filter(s => s.user_id === userId);
  };

  const handleConnect = () => {
    if (selectedProfile) {
      onConnect(selectedProfile.id, connectMessage);
      setSelectedProfile(null);
      setConnectMessage('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Discover Collaborators</h2>
        <p className="text-gray-600">Find students with complementary skills for your next project</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, department, or skills..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={20} className="text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProfiles.map(profile => {
          const userSkills = getUserSkills(profile.id);

          return (
            <div
              key={profile.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={profile.avatar_url}
                    alt={profile.full_name}
                    className="w-16 h-16 rounded-full bg-gray-200"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 truncate">{profile.full_name}</h3>
                    <p className="text-sm text-gray-600">{profile.department}</p>
                    <p className="text-xs text-gray-500">{profile.year}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-700 mb-4 line-clamp-2">{profile.bio}</p>

                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={16} className="text-blue-600" />
                    <span className="text-sm font-medium text-gray-900">Skills</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {userSkills.slice(0, 4).map(skill => (
                      <span
                        key={skill.id}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-md"
                      >
                        {skill.skill_name}
                      </span>
                    ))}
                    {userSkills.length > 4 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md">
                        +{userSkills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProfile(profile)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <UserPlus size={18} />
                  Connect
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProfiles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No collaborators found matching your criteria</p>
        </div>
      )}

      {selectedProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Connect with {selectedProfile.full_name}</h3>
              <button
                onClick={() => setSelectedProfile(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Send a message to introduce yourself and explain why you'd like to collaborate.
            </p>

            <textarea
              value={connectMessage}
              onChange={(e) => setConnectMessage(e.target.value)}
              placeholder="Hi! I'd love to collaborate on..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={4}
            />

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setSelectedProfile(null)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConnect}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
