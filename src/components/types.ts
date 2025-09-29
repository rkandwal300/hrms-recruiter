export interface Candidate {
    id: string;
    name: string;
    role: string;
    skills: string[];
    matchPercentage: number;
    location: string;
    experience: number;
    currentCompany: string;
    previousExperience: Experience[];
    email: string;
    phone: string;
  }
  
  export interface Experience {
    company: string;
    role: string;
    duration: string;
    description: string;
  }
  
  export interface ChatMessage {
    id: string;
    type: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    candidates?: Candidate[];
  }
  
  export interface ChatHistory {
    id: string;
    title: string;
    lastMessage: string;
    timestamp: Date;
    messages: ChatMessage[];
  }