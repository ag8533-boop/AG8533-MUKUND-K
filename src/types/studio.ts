export type PageRoute = 'home' | 'studio' | 'guides' | 'tools' | 'learn' | 'about';

export type GalleryCategory = 'All' | '3D Render' | 'VFX' | 'Cyberpunk' | 'Unreal Engine 5' | 'Abstract';

export interface ShowcaseItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  aspectClass: string;
  engine: string;
  resolution: string;
  breakdownNote: string;
  lightingRecipe: string;
}

export type AiTopicId =
  | 'general'
  | '3d-blender'
  | 'vfx-compositing'
  | 'shaders-lighting'
  | 'graphic-design'
  | 'unreal-engine';

export type ZinterModeId = 'core' | 'pro' | 'coach';

export interface AiTopicOption {
  id: AiTopicId;
  label: string;
  hint: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  topic: AiTopicId;
  mode?: ZinterModeId;
  followUps?: string[];
  createdAt: number;
}

export interface ChatThread {
  id: string;
  title: string;
  topic: AiTopicId;
  mode: ZinterModeId;
  messages: ChatMessage[];
  updatedAt: number;
}

export interface GuideStep {
  id: string;
  title: string;
  detail: string;
  tip: string;
}

export interface WorkflowGuide {
  id: string;
  number: string;
  title: string;
  category: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Pro';
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  pipelineRecipe: string;
  aiQuestion: string;
  steps: GuideStep[];
}

export type ToolTag = 'Free' | 'Freemium' | 'Open Source' | '3D' | 'VFX' | '2D & Design' | 'Video';

export interface ToolItem {
  id: string;
  name: string;
  maker: string;
  pricing: 'Free' | 'Freemium' | 'Open Source';
  categories: Exclude<ToolTag, 'Free' | 'Freemium' | 'Open Source'>[];
  description: string;
  bestFor: string;
  platform: string;
  url: string;
  accent: 'cyan' | 'purple';
}

export type LearningTrack = 'Beginner' | 'Intermediate' | 'Pro';

export interface VideoTutorial {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  track: LearningTrack;
  topic: string;
  duration: string;
  recommendedApp: string;
  summary: string;
  keyTakeaways: string[];
  aiQuestion: string;
  searchUrl: string;
  thumbnailFallback: string;
}

export interface DailyChallenge {
  id: string;
  dayLabel: string;
  title: string;
  brief: string;
  aiQuestion: string;
  constraints: string;
}
