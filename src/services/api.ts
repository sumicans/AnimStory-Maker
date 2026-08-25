import { GenerateStoryboardRequest, StoryboardProject, SceneShot, GenerateSingleShotRequest } from '../types';

export async function generateStoryboard(request: GenerateStoryboardRequest): Promise<StoryboardProject> {
  const response = await fetch('/api/generate-storyboard', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error ${response.status}: Failed to generate storyboard`);
  }

  const result = await response.json();
  if (!result.success || !result.data) {
    throw new Error('Invalid response structure from server.');
  }

  const data = result.data;
  const project: StoryboardProject = {
    id: 'proj_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    premise: request.premise,
    styleId: request.styleId,
    styleName: request.styleName || 'Custom Animation Style',
    shotCount: request.shotCount,
    targetAiModel: request.targetAiModel,
    aspectRatio: request.aspectRatio,
    language: request.language,
    createdAt: new Date().toISOString(),
    metadata: {
      title: data.title || 'Untitled Animation Project',
      logline: data.logline || '',
      genre: data.genre || 'Animation',
      targetAudience: data.targetAudience || 'General Audience',
      colorPalette: Array.isArray(data.colorPalette) ? data.colorPalette : ['#f59e0b', '#3b82f6', '#10b981', '#ec4899'],
      moodTheme: data.moodTheme || 'Cinematic & Dynamic',
      totalDuration: data.totalDuration || '30s',
      suggestedBGM: data.suggestedBGM || 'Orchestral Score',
      directorNotes: data.directorNotes || 'Maintain consistent character silhouettes and lighting angles throughout the shot sequence.',
    },
    scenes: Array.isArray(data.scenes) ? data.scenes : [],
  };

  return project;
}

export async function refineSingleShot(request: GenerateSingleShotRequest): Promise<SceneShot> {
  const response = await fetch('/api/refine-shot', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Failed to refine shot ${request.shotNumber}`);
  }

  const result = await response.json();
  return result.data;
}

export async function fetchPremiseSuggestions(styleName: string, genre: string = 'Any') {
  const response = await fetch('/api/suggest-premises', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ styleName, genre }),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch suggestions');
  }

  const result = await response.json();
  return result.suggestions || [];
}

export async function fetchAstroCode() {
  const response = await fetch('/api/astro-code');
  if (!response.ok) {
    throw new Error('Failed to fetch Astro code');
  }
  return response.json();
}
