import type { Candidate, ChatHistory, ChatMessage } from './types';

export const mockCandidates: Candidate[] = [
  {
    id: '1',
    name: 'John Doe',
    role: 'Frontend Engineer',
    skills: ['React', 'TypeScript', 'Redux', 'Next.js', 'Tailwind CSS'],
    matchPercentage: 95,
    location: 'Bangalore',
    experience: 6,
    currentCompany: 'Tech Corp',
    email: 'john.doe@email.com',
    phone: '+91 9876543210',
    previousExperience: [
      {
        company: 'Tech Corp',
        role: 'Senior Frontend Developer',
        duration: '2021 - Present',
        description: 'Led frontend development for multiple React applications, mentored junior developers.'
      },
      {
        company: 'StartupXYZ',
        role: 'Frontend Developer',
        duration: '2019 - 2021',
        description: 'Built responsive web applications using React and Redux.'
      }
    ]
  },
  {
    id: '2',
    name: 'Sarah Wilson',
    role: 'Full Stack Developer',
    skills: ['React', 'Node.js', 'MongoDB', 'Express', 'AWS'],
    matchPercentage: 88,
    location: 'Mumbai',
    experience: 5,
    currentCompany: 'Innovation Labs',
    email: 'sarah.wilson@email.com',
    phone: '+91 9876543211',
    previousExperience: [
      {
        company: 'Innovation Labs',
        role: 'Full Stack Developer',
        duration: '2022 - Present',
        description: 'Developed end-to-end web applications using MERN stack.'
      },
      {
        company: 'WebSolutions',
        role: 'Backend Developer',
        duration: '2020 - 2022',
        description: 'Built REST APIs and managed database architecture.'
      }
    ]
  },
  {
    id: '3',
    name: 'Michael Chen',
    role: 'React Developer',
    skills: ['React', 'JavaScript', 'Redux', 'Material-UI', 'Jest'],
    matchPercentage: 82,
    location: 'Hyderabad',
    experience: 4,
    currentCompany: 'Digital Solutions',
    email: 'michael.chen@email.com',
    phone: '+91 9876543212',
    previousExperience: [
      {
        company: 'Digital Solutions',
        role: 'React Developer',
        duration: '2021 - Present',
        description: 'Specialized in React component development and state management.'
      },
      {
        company: 'CodeCraft',
        role: 'Junior Developer',
        duration: '2020 - 2021',
        description: 'Learned React fundamentals and contributed to team projects.'
      }
    ]
  },
  {
    id: '4',
    name: 'Emily Rodriguez',
    role: 'Frontend Engineer',
    skills: ['React', 'Vue.js', 'TypeScript', 'Sass', 'Webpack'],
    matchPercentage: 79,
    location: 'Pune',
    experience: 7,
    currentCompany: 'Enterprise Tech',
    email: 'emily.rodriguez@email.com',
    phone: '+91 9876543213',
    previousExperience: [
      {
        company: 'Enterprise Tech',
        role: 'Senior Frontend Engineer',
        duration: '2020 - Present',
        description: 'Led frontend architecture decisions and team coordination.'
      },
      {
        company: 'WebFlow Inc',
        role: 'Frontend Developer',
        duration: '2018 - 2020',
        description: 'Developed responsive interfaces using React and Vue.js.'
      }
    ]
  },
  {
    id: '5',
    name: 'David Kumar',
    role: 'UI Developer',
    skills: ['React', 'Angular', 'HTML5', 'CSS3', 'Bootstrap'],
    matchPercentage: 75,
    location: 'Chennai',
    experience: 3,
    currentCompany: 'UI Masters',
    email: 'david.kumar@email.com',
    phone: '+91 9876543214',
    previousExperience: [
      {
        company: 'UI Masters',
        role: 'UI Developer',
        duration: '2022 - Present',
        description: 'Created pixel-perfect user interfaces using modern frameworks.'
      },
      {
        company: 'Design Studio',
        role: 'Junior UI Developer',
        duration: '2021 - 2022',
        description: 'Converted design mockups to responsive web components.'
      }
    ]
  }
];

export const createMockChatHistory = (): ChatHistory[] => [
  {
    id: '1',
    title: 'Frontend React Developer',
    lastMessage: 'Found 8 matching candidates with React experience',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    messages: [
      {
        id: '1',
        type: 'user',
        content: 'I need a Frontend React Developer with 3+ years experience',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        id: '2',
        type: 'assistant',
        content: 'I found 8 matching candidates for Frontend React Developer with 3+ years experience. Here are the top matches based on skills, experience, and location preferences.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        candidates: mockCandidates.slice(0, 3)
      }
    ]
  },
  {
    id: '2',
    title: 'Full Stack Developer - MERN',
    lastMessage: 'Showing candidates with MERN stack experience',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    messages: [
      {
        id: '3',
        type: 'user',
        content: 'Looking for Full Stack Developer with MERN stack experience',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        id: '4',
        type: 'assistant',
        content: 'Found 5 candidates with MERN stack experience. These candidates have strong background in MongoDB, Express.js, React, and Node.js.',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        candidates: [mockCandidates[1], mockCandidates[3]]
      }
    ]
  },
  {
    id: '3',
    title: 'Senior Frontend Engineer',
    lastMessage: 'Candidates with leadership experience',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    messages: [
      {
        id: '5',
        type: 'user',
        content: 'Senior Frontend Engineer with team leadership experience',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: '6',
        type: 'assistant',
        content: 'Here are senior frontend engineers with proven leadership experience and 5+ years in the field.',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        candidates: [mockCandidates[3], mockCandidates[0]]
      }
    ]
  }
];