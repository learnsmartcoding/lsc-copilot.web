export type CopilotLanguage = 'auto' | 'en' | 'ta';
export type CopilotMode = 'recommend_only' | 'answer_plus_recommend';

export interface CopilotQueryRequest {
  question: string;
  mode: CopilotMode;
  language: CopilotLanguage;
  topK: number;
}

export interface VideoRecommendationDto {
  videoId: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  publishedAt: string;
  why: string;
  score: number;
}

export interface CitationDto {
  id: number;
  videoId: string;
  title: string;
  url: string;
  chunkIndex: number;
  snippet: string;
  score: number;
}

export interface CopilotQueryResponse {
  languageUsed: string;
  modeUsed: string;
  answer?: string | null;
  recommendations: VideoRecommendationDto[];
  citations?: CitationDto[]; // ✅ add this
}

export interface CopilotHistoryItemDto {
  queryId: string;
  question: string;
  language: string;
  responseMode: string;
  createdAt: string;
}

export interface CopilotPreferenceDto {
  language: string;
  responseMode: string;
}
