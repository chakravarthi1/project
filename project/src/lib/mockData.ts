import { Profile, Skill, Connection, Message } from '../types';

export const mockProfiles: Profile[] = [
  {
    id: '1',
    full_name: 'Alex Chen',
    bio: 'Computer Science senior passionate about AI and machine learning. Always looking for hackathon teammates!',
    department: 'Computer Science',
    year: 'Senior',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    full_name: 'Sarah Martinez',
    bio: 'Design enthusiast with a love for creating intuitive user experiences. Skilled in Figma and front-end development.',
    department: 'Design',
    year: 'Junior',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    full_name: 'Marcus Johnson',
    bio: 'Mechanical Engineering student who loves robotics and 3D printing. Team captain of the university robotics club.',
    department: 'Mechanical Engineering',
    year: 'Sophomore',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    full_name: 'Emily Wong',
    bio: 'Business major with strong public speaking skills. Looking to collaborate on startup ideas and pitch competitions.',
    department: 'Business Administration',
    year: 'Senior',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    full_name: 'David Kim',
    bio: 'Data Science enthusiast exploring the intersection of statistics and software engineering.',
    department: 'Data Science',
    year: 'Junior',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    full_name: 'Rachel Green',
    bio: 'Psychology major with interests in user research and behavioral design. Love working on meaningful projects!',
    department: 'Psychology',
    year: 'Freshman',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const mockSkills: Skill[] = [
  { id: 's1', user_id: '1', skill_name: 'Python', category: 'Technical', proficiency_level: 'Expert', verified: true, created_at: new Date().toISOString(), endorsement_count: 12 },
  { id: 's2', user_id: '1', skill_name: 'Machine Learning', category: 'Technical', proficiency_level: 'Advanced', verified: true, created_at: new Date().toISOString(), endorsement_count: 8 },
  { id: 's3', user_id: '1', skill_name: 'React', category: 'Technical', proficiency_level: 'Intermediate', verified: false, created_at: new Date().toISOString(), endorsement_count: 5 },

  { id: 's4', user_id: '2', skill_name: 'UI/UX Design', category: 'Creative', proficiency_level: 'Expert', verified: true, created_at: new Date().toISOString(), endorsement_count: 15 },
  { id: 's5', user_id: '2', skill_name: 'Figma', category: 'Creative', proficiency_level: 'Expert', verified: true, created_at: new Date().toISOString(), endorsement_count: 14 },
  { id: 's6', user_id: '2', skill_name: 'JavaScript', category: 'Technical', proficiency_level: 'Intermediate', verified: false, created_at: new Date().toISOString(), endorsement_count: 6 },

  { id: 's7', user_id: '3', skill_name: 'CAD Design', category: 'Technical', proficiency_level: 'Advanced', verified: true, created_at: new Date().toISOString(), endorsement_count: 10 },
  { id: 's8', user_id: '3', skill_name: '3D Printing', category: 'Technical', proficiency_level: 'Expert', verified: true, created_at: new Date().toISOString(), endorsement_count: 11 },
  { id: 's9', user_id: '3', skill_name: 'Arduino Programming', category: 'Technical', proficiency_level: 'Advanced', verified: false, created_at: new Date().toISOString(), endorsement_count: 7 },

  { id: 's10', user_id: '4', skill_name: 'Public Speaking', category: 'Communication', proficiency_level: 'Expert', verified: true, created_at: new Date().toISOString(), endorsement_count: 20 },
  { id: 's11', user_id: '4', skill_name: 'Business Strategy', category: 'Business', proficiency_level: 'Advanced', verified: true, created_at: new Date().toISOString(), endorsement_count: 9 },
  { id: 's12', user_id: '4', skill_name: 'Market Research', category: 'Business', proficiency_level: 'Intermediate', verified: false, created_at: new Date().toISOString(), endorsement_count: 4 },

  { id: 's13', user_id: '5', skill_name: 'Python', category: 'Technical', proficiency_level: 'Advanced', verified: true, created_at: new Date().toISOString(), endorsement_count: 8 },
  { id: 's14', user_id: '5', skill_name: 'Data Visualization', category: 'Technical', proficiency_level: 'Advanced', verified: true, created_at: new Date().toISOString(), endorsement_count: 10 },
  { id: 's15', user_id: '5', skill_name: 'SQL', category: 'Technical', proficiency_level: 'Intermediate', verified: false, created_at: new Date().toISOString(), endorsement_count: 6 },

  { id: 's16', user_id: '6', skill_name: 'User Research', category: 'Research', proficiency_level: 'Intermediate', verified: false, created_at: new Date().toISOString(), endorsement_count: 3 },
  { id: 's17', user_id: '6', skill_name: 'Survey Design', category: 'Research', proficiency_level: 'Beginner', verified: false, created_at: new Date().toISOString(), endorsement_count: 2 },
  { id: 's18', user_id: '6', skill_name: 'Empathy Mapping', category: 'Creative', proficiency_level: 'Intermediate', verified: false, created_at: new Date().toISOString(), endorsement_count: 4 },
];

export const mockConnections: Connection[] = [];

export const mockMessages: Message[] = [];
