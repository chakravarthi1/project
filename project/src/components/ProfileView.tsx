import { useState } from 'react';
import { Plus, X, Award, Trash2 } from 'lucide-react';
import { Profile, Skill } from '../types';

interface ProfileViewProps {
  profile: Profile;
  skills: Skill[];
  onUpdateProfile: (updates: Partial<Profile>) => void;
  onAddSkill: (skillName: string, proficiencyLevel: string) => void;
  onDeleteSkill: (skillId: string) => void;
}

export default function ProfileView({
  profile,
  skills,
  onUpdateProfile,
  onAddSkill,
  onDeleteSkill,
}: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(profile);
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newProficiency, setNewProficiency] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'>('Beginner');

  const handleSaveProfile = () => {
    onUpdateProfile(editedProfile);
    setIsEditing(false);
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      onAddSkill(newSkill.trim(), newProficiency);
      setNewSkill('');
      setNewProficiency('Beginner');
      setShowAddSkill(false);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Technical: 'bg-blue-100 text-blue-800',
      Creative: 'bg-purple-100 text-purple-800',
      Communication: 'bg-green-100 text-green-800',
      Business: 'bg-yellow-100 text-yellow-800',
      Research: 'bg-pink-100 text-pink-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-cyan-500"></div>

        <div className="px-8 pb-8">
          <div className="flex items-start gap-6 -mt-16 mb-6">
            <img
              src={profile.avatar_url}
              alt={profile.full_name}
              className="w-32 h-32 rounded-full border-4 border-white bg-gray-200"
            />
            <div className="flex-1 mt-16">
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.full_name}
                  onChange={(e) => setEditedProfile({ ...editedProfile, full_name: e.target.value })}
                  className="text-3xl font-bold text-gray-900 border-b-2 border-blue-600 focus:outline-none mb-2 w-full"
                />
              ) : (
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.full_name}</h1>
              )}
              {isEditing ? (
                <div className="flex gap-4 mb-2">
                  <input
                    type="text"
                    value={editedProfile.department}
                    onChange={(e) => setEditedProfile({ ...editedProfile, department: e.target.value })}
                    placeholder="Department"
                    className="px-2 py-1 border border-gray-300 rounded"
                  />
                  <select
                    value={editedProfile.year}
                    onChange={(e) => setEditedProfile({ ...editedProfile, year: e.target.value })}
                    className="px-2 py-1 border border-gray-300 rounded"
                  >
                    <option value="Freshman">Freshman</option>
                    <option value="Sophomore">Sophomore</option>
                    <option value="Junior">Junior</option>
                    <option value="Senior">Senior</option>
                    <option value="Graduate">Graduate</option>
                  </select>
                </div>
              ) : (
                <p className="text-gray-600 mb-2">{profile.department} - {profile.year}</p>
              )}
            </div>
            <button
              onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
              className="mt-16 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {isEditing ? 'Save' : 'Edit Profile'}
            </button>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">About</h2>
            {isEditing ? (
              <textarea
                value={editedProfile.bio}
                onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
                placeholder="Tell others about yourself..."
              />
            ) : (
              <p className="text-gray-700">{profile.bio || 'No bio added yet.'}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Skills</h2>
              <button
                onClick={() => setShowAddSkill(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={18} />
                Add Skill
              </button>
            </div>

            {Object.keys(groupedSkills).length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <Award size={48} className="text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500">No skills added yet</p>
                <p className="text-sm text-gray-400 mt-1">Start adding your skills to attract collaborators!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {Object.entries(groupedSkills).map(([category, categorySkills]) => (
                  <div key={category}>
                    <h3 className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${getCategoryColor(category)}`}>
                      {category}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {categorySkills.map(skill => (
                        <div
                          key={skill.id}
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-gray-900">{skill.skill_name}</h4>
                              {skill.verified && (
                                <Award size={16} className="text-blue-600" />
                              )}
                            </div>
                            <p className="text-sm text-gray-600">{skill.proficiency_level}</p>
                            {skill.endorsement_count && skill.endorsement_count > 0 && (
                              <p className="text-xs text-gray-500 mt-1">
                                {skill.endorsement_count} endorsement{skill.endorsement_count !== 1 ? 's' : ''}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => onDeleteSkill(skill.id)}
                            className="text-red-600 hover:text-red-700 p-2"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showAddSkill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Add New Skill</h3>
              <button
                onClick={() => setShowAddSkill(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Skill Name
                </label>
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="e.g., Python, Public Speaking, Video Editing"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Proficiency Level
                </label>
                <select
                  value={newProficiency}
                  onChange={(e) => setNewProficiency(e.target.value as any)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>

              <p className="text-sm text-gray-500">
                AI will automatically categorize your skill when you add it.
              </p>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddSkill(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSkill}
                disabled={!newSkill.trim()}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Skill
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
