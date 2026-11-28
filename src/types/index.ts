export interface Project {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  category: 'Embedded & IoT' | 'Robotics & Hardware' | 'VLSI & Logic';
  badge: 'REAL PROJECT' | 'PROTOTYPE' | 'HARDWARE DEV';
  tags: string[];
  githubUrl: string;
  hasGithub: boolean;
  problemStatement: string;
  proposedSolution: string;
  systemArchitecture: {
    overview: string;
    blocks: string[];
    dataFlow: string;
  };
  hardwareComponents: { name: string; role: string }[];
  softwareTechnologies: string[];
  workingPrinciple: string;
  developmentChallenges: string;
  resultsStatus: string;
  circuitHighlights: string[];
  accentColor: string;
}

export interface SkillItem {
  name: string;
  tag: string;
  highlight?: boolean;
}

export interface SkillCategory {
  category: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  status: string;
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  score: string;
  scoreLabel: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  skillsAcquired: string[];
}

export interface ExploringTopic {
  title: string;
  description: string;
  techTags: string[];
  progress: string;
}
