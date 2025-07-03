export interface User {
  id?: string;
  email: string;
  name: string;
  password?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  summary?: string;
}

export interface Experience {
  company: string;
  position: string;
  jobTitle: string;
  startDate: Date | string;
  endDate?: Date | string;
  description: string;
  current: boolean;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  fieldOfStudy: string;
  startDate?: Date | string;
  endDate?: Date | string;
  graduationYear?: number;
  gpa?: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Certification {
  name: string;
  issuer: string;
  issueDate: Date;
  expiryDate?: Date;
  credentialId?: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  startDate: Date;
  endDate?: Date;
}

export interface CV {
  id?: string;
  userId?: string;
  personalInfo: PersonalInfo;
  experience?: Experience[];
  education?: Education[];
  skills?: string[];
  languages?: Language[];
  certifications?: Certification[];
  projects?: Project[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface SalaryRange {
  min: number;
  max: number;
  currency: string;
}

export interface JobPosting {
  id?: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  skills: string[];
  salary: SalaryRange;
  type: string; // full-time, part-time, contract
  remote: boolean;
  postedBy?: string;
  postedAt?: Date;
  expiresAt?: Date;
  active?: boolean;
}

export interface Application {
  id?: string;
  jobId: string;
  userId?: string;
  cvId: string;
  coverLetter: string;
  status: string; // pending, reviewed, accepted, rejected
  appliedAt?: Date;
  updatedAt?: Date;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
