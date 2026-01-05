import axios from "axios";

// Types
export type Role = "candidate" | "recruiter";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract";
  salary: string;
  description: string;
  matchScore?: number; // AI score for candidates
  postedAt: string;
}

// Mock Data
export const MOCK_JOBS: Job[] = [
  {
    id: "1",
    title: "Senior AI Engineer",
    company: "NeuralNet Corp",
    location: "San Francisco, CA (Remote)",
    type: "Full-time",
    salary: "$180k - $250k",
    description: "Building the next generation of LLMs. Requires deep PyTorch experience.",
    matchScore: 98,
    postedAt: "2 days ago",
  },
  {
    id: "2",
    title: "Frontend Architect",
    company: "Vercel",
    location: "Remote",
    type: "Full-time",
    salary: "$160k - $220k",
    description: "Lead the frontend infrastructure team using Next.js and React Server Components.",
    matchScore: 85,
    postedAt: "1 week ago",
  },
  {
    id: "3",
    title: "Product Designer",
    company: "Linear",
    location: "New York, NY",
    type: "Full-time",
    salary: "$140k - $190k",
    description: "Design beautiful, functional interfaces for developer tools.",
    matchScore: 42,
    postedAt: "3 days ago",
  },
  {
    id: "4",
    title: "Machine Learning Ops",
    company: "Anthropic",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$200k - $300k",
    description: "Scale our training infrastructure.",
    matchScore: 92,
    postedAt: "Just now",
  },
];

// API Service Placeholder
// In a real app, these would make axios.get/post calls
export const api = {
  getJobs: async (): Promise<Job[]> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    return MOCK_JOBS;
  },
  
  applyToJob: async (jobId: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    console.log(`Applied to job ${jobId}`);
  },

  postJob: async (job: Omit<Job, "id" | "postedAt" | "matchScore">): Promise<Job> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      ...job,
      id: Math.random().toString(),
      postedAt: "Just now",
      matchScore: 0,
    };
  }
};
