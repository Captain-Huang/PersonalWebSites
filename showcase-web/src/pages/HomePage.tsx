import { useMemo, useState } from 'react'
import { AppstoreOutlined, FolderOpenOutlined } from '@ant-design/icons'
import { Statistic } from 'antd'
import { EmptyState } from '../components/EmptyState'
import { FilterBar, type ProjectFilter } from '../components/FilterBar'
import { ProjectCard } from '../components/ProjectCard'
import { SearchBox } from '../components/SearchBox'
import projectsData from '../data/projects.json'
import type { Project } from '../types/project'
import styles from './HomePage.module.css'

const projects = projectsData as Project[]

export function HomePage() {
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const [query, setQuery] = useState('')

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesType = filter === 'all' || project.type === filter
      const searchText = [
        project.name,
        project.summary,
        project.description,
        ...project.tags,
      ]
        .join(' ')
        .toLowerCase()

      return matchesType && (!normalizedQuery || searchText.includes(normalizedQuery))
    })
  }, [filter, query])

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>Personal Showcase</span>
          <h1>作品展示站</h1>
          <p>
            集中整理已经开发过的 App、游戏和工具项目，先用本地 JSON 数据驱动，
            后续逐步补充真实截图、演示和下载入口。
          </p>
        </div>

        <div className={styles.stats}>
          <Statistic
            prefix={<FolderOpenOutlined />}
            title="项目总数"
            value={projects.length}
          />
          <Statistic
            prefix={<AppstoreOutlined />}
            title="当前显示"
            value={filteredProjects.length}
          />
        </div>
      </header>

      <section className={styles.toolbar} aria-label="作品筛选工具">
        <FilterBar value={filter} onChange={setFilter} />
        <SearchBox value={query} onChange={setQuery} />
      </section>

      {projects.length === 0 ? (
        <EmptyState
          title="还没有录入作品"
          description="先在 projects.json 中添加项目数据，首页会自动显示。"
        />
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          title="没有匹配的作品"
          description="换一个分类或关键词，再试一次。"
        />
      ) : (
        <section className={styles.grid} aria-label="作品列表">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </section>
      )}
    </div>
  )
}
