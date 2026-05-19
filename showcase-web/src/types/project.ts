export type ProjectType = 'app' | 'game' | 'tool' | 'experiment'

export type ProjectStatus =
  | 'planning'
  | 'developing'
  | 'playable'
  | 'released'
  | 'paused'
  | 'archived'

export interface ProjectLinks {
  demo: string
  download: string
  source: string
}

export interface Project {
  id: string
  name: string
  type: ProjectType
  status: ProjectStatus
  summary: string
  description: string
  tags: string[]
  cover: string
  screenshots: string[]
  techStack: string[]
  links: ProjectLinks
  updatedAt: string
}

export const projectTypeLabels: Record<ProjectType, string> = {
  app: 'App',
  game: '游戏',
  tool: '工具',
  experiment: '实验项目',
}

export const projectStatusLabels: Record<ProjectStatus, string> = {
  planning: '规划中',
  developing: '开发中',
  playable: '可体验',
  released: '已发布',
  paused: '暂停',
  archived: '归档',
}
