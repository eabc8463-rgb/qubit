
export enum AppView {
  KNOWLEDGE = 'KNOWLEDGE',
  MAPS = 'MAPS',
  VISUALS = 'VISUALS',
  FARM = 'FARM',
  SPORT = 'SPORT',
  SUMMARY = 'SUMMARY',
  STATS = 'STATS',
  SAVED = 'SAVED'
}

export type Language = 'en' | 'hi' | 'mr';

export interface GroundingLink {
  uri: string;
  title: string;
}

export interface SearchResult {
  text: string;
  links: GroundingLink[];
}

export interface MapResult {
  text: string;
  links: GroundingLink[];
}

export interface GeneratedImage {
  url: string;
  prompt: string;
}

export interface StatData {
  name: string;
  value: number;
}

export interface HistoryItem {
  id: string;
  query: string;
  view: AppView;
  timestamp: number;
}

export interface SavedItem {
  id: string;
  type: AppView;
  title: string;
  content: string;
  links?: GroundingLink[];
  imageUrl?: string;
  timestamp: number;
}
