/**
 * ============================================================
 * MOCK DATA — SkillSaathi AI Phase 3
 *
 * These objects are REALISTIC SAMPLE DATA used ONLY to preview
 * the UI in Phase 3. They are NOT connected to the backend and
 * do not represent real users, courses, or analytics.
 * Every surface that renders this data shows a "Demo data" badge
 * so it is never mistaken for live platform functionality.
 * ============================================================
 */

export const MOCK_FLAG = true; // used to render "Demo data" badges

export const mockStudent = {
  name: 'Ananya Sharma',
  role: 'student',
  education: 'Class 12 (Biology + Computer Science)',
  state: 'Bihar',
  district: 'Patna',
  interests: ['Graphic Design', 'Coding', 'Digital Marketing'],
  strengths: ['Visual thinking', 'Fast learner', 'Teamwork'],
  onboardingProgress: 80,
};

export const mockParent = {
  name: 'Rajesh Kumar',
  role: 'parent',
  child: 'Ananya Sharma',
  state: 'Bihar',
  district: 'Patna',
  topConcerns: ['Career stability', 'Cost of courses', 'Local job availability'],
};

export const mockCourses = [
  {
    id: 'c1',
    title: 'Full Stack Web Development',
    provider: 'SkillSaathi Partner Institute',
    category: 'Technology',
    duration: '6 months',
    location: 'Online + Patna centre',
    cost: '₹18,000',
    rating: 4.6,
  },
  {
    id: 'c2',
    title: 'Digital Marketing & Content Writing',
    provider: 'SkillSaathi Partner Institute',
    category: 'Marketing',
    duration: '4 months',
    location: 'Online',
    cost: '₹12,000',
    rating: 4.4,
  },
  {
    id: 'c3',
    title: 'Data Analytics (Python & SQL)',
    provider: 'SkillSaathi Partner Institute',
    category: 'Technology',
    duration: '8 months',
    location: 'Online + Kharagpur centre',
    cost: '₹24,000',
    rating: 4.7,
  },
  {
    id: 'c4',
    title: 'Graphic Design & UI Essentials',
    provider: 'SkillSaathi Partner Institute',
    category: 'Creative',
    duration: '3 months',
    location: 'Online',
    cost: '₹9,500',
    rating: 4.2,
  },
];

export const mockRecommendations = [
  {
    id: 'r1',
    title: 'Digital Marketing & Content Writing',
    description: 'Strong match with your creative interests and fast-learner strength.',
    confidence: 92,
    reasons: [
      'Matches your listed interest in digital marketing',
      'Short duration suits tight timelines',
      'Remote-friendly with local job demand in Patna',
    ],
  },
  {
    id: 'r2',
    title: 'Data Analytics (Python & SQL)',
    description: 'Higher-earning path; pairs well with your CS background.',
    confidence: 78,
    reasons: [
      'Leverages Class 12 Computer Science knowledge',
      'Good demand in nearby metros',
      'Moderate course load over 8 months',
    ],
  },
];

export const mockPathways = [
  {
    id: 'p1',
    title: 'Creative Tech Pathway',
    summary: 'Design + marketing skills for freelance and agency work.',
    steps: [
      { title: 'Graphic Design & UI Essentials', duration: '3 months', completed: true, description: 'Foundations of visual design and interface layout.' },
      { title: 'Digital Marketing & Content Writing', duration: '4 months', completed: false, description: 'Campaign planning, SEO basics, and content strategy.' },
      { title: 'Freelance Portfolio & Client Handling', duration: '1 month', completed: false, description: 'Build a portfolio and learn client communication.' },
    ],
  },
  {
    id: 'p2',
    title: 'Data & Technology Pathway',
    summary: 'Programming to analytics for corporate and startup roles.',
    steps: [
      { title: 'Full Stack Web Development', duration: '6 months', completed: false, description: 'HTML/JS fundamentals through full app building.' },
      { title: 'Data Analytics (Python & SQL)', duration: '8 months', completed: false, description: 'Data cleaning, dashboards, and SQL reporting.' },
    ],
  },
];

export const mockOutcomes = [
  { label: 'Median starting salary', value: '₹3.2 LPA', trend: '+8% vs. 2024', icon: 'wallet', tone: 'teal' },
  { label: 'Reported placement rate', value: '71%', trend: 'Within 6 months of completion', icon: 'briefcase', tone: 'success' },
  { label: 'Skill demand trend', value: 'Rising', trend: 'Searches up 24% YoY', icon: 'trending', tone: 'info' },
];

export const mockAdminStats = [
  { label: 'Active students', value: '1,284', delta: 12, deltaLabel: 'vs last week', mock: true },
  { label: 'Open counselling requests', value: '96', delta: -4, deltaLabel: 'vs last week', mock: true },
  { label: 'Counsellors on board', value: '23', delta: 2, deltaLabel: 'this month', mock: true },
  { label: 'Avg. session rating', value: '4.6 / 5', delta: 1, deltaLabel: 'vs last month', mock: true },
];

export const mockParentalConcerns = [
  { name: 'Career stability', value: 84 },
  { name: 'Course cost', value: 72 },
  { name: 'Local jobs', value: 65 },
  { name: 'Online trust', value: 48 },
  { name: 'Skill relevance', value: 41 },
];

export const mockSentiment = [
  { name: 'Positive', value: 58 },
  { name: 'Neutral', value: 27 },
  { name: 'Concerned', value: 15 },
];

export const mockEngagement = [
  { name: 'Technology', value: 320 },
  { name: 'Marketing', value: 245 },
  { name: 'Creative', value: 180 },
  { name: 'Healthcare', value: 122 },
  { name: 'Skilled Trades', value: 88 },
];

export const mockSuggestedQuestions = [
  'Which courses match my interest in graphic design?',
  'How much does the digital marketing course cost?',
  'What jobs can I get after 6 months of training?',
  'Will this course be helpful in my district?',
];

export const mockChat = [
  { role: 'user', content: 'I liked graphic design in school but I am not sure if it can become a real career.' },
  {
    role: 'assistant',
    content:
      'That is a very common question. Graphic design skills pair well with digital marketing and UI work, both of which have growing demand in India. Based on your interests, I have prepared two sample pathways — one creative-focused and one data-focused. Would you like to see which one fits your budget and timeline better?',
    evidence: { source: 'Career Pathway Preview', note: 'Sample recommendation — not a live result.' },
  },
];
