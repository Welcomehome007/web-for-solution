export enum Page {
  Home = 'HOME',
  Instructions = 'INSTRUCTIONS',
  IconSelect = 'ICON_SELECT',
  Game = 'GAME',
  Results = 'RESULTS',
  Science = 'SCIENCE',
}

export enum SocialIcon {
  Instagram = 'INSTAGRAM',
  YouTube = 'YOUTUBE',
  Twitter = 'TWITTER',
  TikTok = 'TIKTOK',
  Facebook = 'FACEBOOK',
}

export interface GameResults {
  hits: number;
  misses: number;
  falseAlarms: number;
  totalSignals: number;
  finalStreak: number;
  longestStreak: number;
}

export interface StoredProgress {
  longestStreak: number;
  bestAccuracy: number;
}