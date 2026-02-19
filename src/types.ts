export interface TechInfo {
  id: string;
  name: string;
  company: string;
  color: string;
  introduction: string;
  uiPath: string;
  logicBridge: string;
  themePath: string;
  aiTip: string;
  structure: string;
  architecture: string;
}

export interface Slide {
  id: string;
  title: string;
  content?: string;
  tech?: TechInfo;
  type: 'intro' | 'tech' | 'summary' | 'structure';
}
