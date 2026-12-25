export interface NavLink {
  label: string;
  href: string;
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  modalDescription?: string;
  tags: string[];
  category: string;
  domain?: string; // short domain badge e.g. "WEB", "AI", "MOBILE", "TOOL"
  liveUrl?: string;
  liveUrlLabel?: string;
  repoUrl?: string;
  imageUrl?: string;
  /** Set when the image isn't a plain screenshot; defaults to the title */
  imageAlt?: string;
  challenges?: string[];
  featured?: boolean;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface SiteMetadata {
  name: string;
  fullName: string;
  handle: string;
  resumeUrl: string;
  title: string;
  description: string;
  role: string;
  email: string;
  github: string;
  linkedin: string;
}

/* ===========================
   Coding Platform Types
   =========================== */
export interface PlatformProblemBreakdown {
  label: string;
  solved: number;
  total: number;
  color: string;
}

export interface IndexDistribution {
  index: string;
  count: number;
  color: string;
}

export interface RatingDistribution {
  rating: string;
  count: number;
  color: string;
}

export interface TagDistribution {
  tag: string;
  count: number;
  color: string;
}

export interface CodingPlatform {
  id: string;
  name: string;
  username: string;
  profileUrl: string;
  accentColor: string;
  totalSolved: number;
  totalProblems?: number;
  rating?: number;
  rank?: string;
  globalRanking?: number;
  contestsAttended?: number;
  topPercentage?: number;

  // LeetCode specific
  breakdown?: PlatformProblemBreakdown[];

  // Codeforces specific
  maxRating?: number;
  indexDistribution?: IndexDistribution[];
  ratingDistribution?: RatingDistribution[];
  tagDistribution?: TagDistribution[];

  // CodeChef specific
  division?: number;
  stars?: number;
  certificates?: string[];
  maxStreak?: number;
  currentStreak?: number;
  highestRating?: number;
  globalRank?: number;
  countryRank?: number;

  // TUF (Striver A2Z / SDE Sheet) specific
  tufSolved?: number;
  tufTotal?: number;
  tufBreakdown?: PlatformProblemBreakdown[];
}

export interface CodingStatsData {
  platforms: CodingPlatform[];
  lastUpdated: string;
}
