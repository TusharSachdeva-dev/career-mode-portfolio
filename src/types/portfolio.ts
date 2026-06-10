/** Kit (theme) — Home (white/navy/gold), Away (dark green), Third (pink) */
export type Kit = 'home' | 'away' | 'third';

/** Short attribute shown on the hero player card, FC-style */
export interface CardAttribute {
  /** 3-letter code, e.g. "REA" for React */
  code: string;
  /** 0–99 rating */
  value: number;
}

export interface PlayerCard {
  overall: number;
  position: string;
  shirtNumber: number;
  initials: string;
  surname: string;
  /** Set to a path like "/tushar.jpg" (file in /public) to replace initials */
  photoSrc?: string;
  attributes: CardAttribute[];
  footnote: string;
}

export interface Attribute {
  name: string;
  value: number;
}

export interface AttributeGroup {
  /** e.g. "Attack · Frontend" */
  title: string;
  attributes: Attribute[];
}

export interface Campaign {
  name: string;
  subtitle?: string;
  /** Supports **bold** highlights */
  description: string;
}

export interface Season {
  period: string;
  club: string;
  role: string;
  campaigns: Campaign[];
}

export interface Match {
  competition: string;
  title: string;
  rating: number;
  description: string;
  stack: string[];
  featured?: boolean;
  link?: string;
}

export interface Trophy {
  icon: string;
  value: string;
  name: string;
  description: string;
}

export interface QuickStat {
  target: number;
  suffix?: string;
  label: string;
  gold?: boolean;
}

export interface Academy {
  institute: string;
  degree: string;
  period: string;
  badgeLetter: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  phoneDisplay: string;
  linkedin: string;
  github: string;
  location: string;
  /** Path or URL to the CV file for the Scout Report button */
  cvUrl: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  tagline: string;
  bio: string;
  card: PlayerCard;
  stats: QuickStat[];
  seasons: Season[];
  attributeGroups: AttributeGroup[];
  matches: Match[];
  trophies: Trophy[];
  academy: Academy;
  contact: ContactInfo;
}
