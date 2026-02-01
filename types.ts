
export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  publishedAt: string;
  views: string;
}

export interface ClipSuggestion {
  timestamp: string;
  duration: number;
  description: string;
  viralScore: number;
  suggestedCaption: string;
  hashtags: string[];
}

export interface AutomationTask {
  id: string;
  videoId: string;
  videoTitle: string;
  status: 'pending' | 'analyzing' | 'clipping' | 'posting' | 'completed' | 'failed';
  platform: 'tiktok';
  createdAt: string;
  log?: string[];
}

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export type AppTab = 'dashboard' | 'source' | 'automation' | 'monetization' | 'settings';
