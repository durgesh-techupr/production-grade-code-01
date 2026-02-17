
export enum ArchitectureLayer {
  CONTROLLER = 'Controller',
  SERVICE = 'Service',
  REPOSITORY = 'Repository',
  MODEL = 'Model',
  MIDDLEWARE = 'Middleware',
  CONFIG = 'Config',
  SHARED = 'Shared'
}

export interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'folder';
  content?: string;
  layer?: ArchitectureLayer;
  children?: FileNode[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
