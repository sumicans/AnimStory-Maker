export type AnimationStyleId = 
  | '3d_pixar'
  | 'anime_ghibli'
  | 'claymation'
  | 'cyberpunk'
  | 'vintage_2d'
  | 'stop_motion'
  | 'dark_noir'
  | 'watercolor'
  | 'low_poly'
  | 'chibi_cute';

export interface StylePreset {
  id: AnimationStyleId;
  name: string;
  badge: string;
  description: string;
  icon: string;
  promptModifier: string;
  sampleKeywords: string[];
  gradient: string;
  accentColor: string;
}

export interface SceneShot {
  shotNumber: number;
  shotTitle: string;
  timestamp: string;
  durationSeconds: number;
  narrationDialogue: string;
  visualDescription: string;
  cameraLighting: string;
  imageToVideoPrompt: string;
  audioSFX: string;
}

export interface StoryMetadata {
  title: string;
  logline: string;
  genre: string;
  targetAudience: string;
  colorPalette: string[];
  moodTheme: string;
  totalDuration: string;
  suggestedBGM: string;
  directorNotes: string;
}

export interface StoryboardProject {
  id: string;
  premise: string;
  styleId: AnimationStyleId;
  styleName: string;
  shotCount: number;
  targetAiModel: string;
  aspectRatio: string;
  language: string;
  createdAt: string;
  metadata: StoryMetadata;
  scenes: SceneShot[];
}

export interface GenerateStoryboardRequest {
  premise: string;
  styleId: AnimationStyleId;
  styleName?: string;
  customStyleDetails?: string;
  shotCount: number; // 5 to 10
  targetAiModel: string; // 'Kling AI' | 'Runway Gen-3' | 'Luma Dream Machine' | 'Sora / Veo 2' | 'Hailuo AI'
  aspectRatio: string; // '16:9' | '9:16' | '1:1' | '2.39:1'
  language: string; // 'id' | 'en'
}

export interface GenerateSingleShotRequest {
  premise: string;
  styleName: string;
  shotNumber: number;
  totalShots: number;
  currentShot?: Partial<SceneShot>;
  instruction: string;
  targetAiModel: string;
}
