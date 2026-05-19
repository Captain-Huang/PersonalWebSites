import { ArrowRightOutlined } from '@ant-design/icons'
import { Button, Card, Tag } from 'antd'
import { Link } from 'react-router-dom'
import type { Project } from '../types/project'
import { projectStatusLabels, projectTypeLabels } from '../types/project'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card
      className={styles.card}
      hoverable
      cover={
        <Link
          aria-label={`查看 ${project.name} 详情`}
          className={`${styles.cover} ${styles[project.type]}`}
          to={`/projects/${project.id}`}
        >
          {project.cover ? (
            <img alt={`${project.name} 封面`} src={project.cover} />
          ) : (
            <span>{projectTypeLabels[project.type]}</span>
          )}
        </Link>
      }
    >
      <div className={styles.meta}>
        <Tag color="blue">{projectTypeLabels[project.type]}</Tag>
        <Tag color={project.status === 'released' ? 'green' : 'gold'}>
          {projectStatusLabels[project.status]}
        </Tag>
      </div>

      <Link className={styles.titleLink} to={`/projects/${project.id}`}>
        <h2>{project.name}</h2>
      </Link>
      <p className={styles.summary}>{project.summary}</p>

      <div className={styles.tags} aria-label="项目标签">
        {project.tags.slice(0, 3).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <div className={styles.footer}>
        <span>更新于 {project.updatedAt}</span>
        <Button
          icon={<ArrowRightOutlined />}
          iconPlacement="end"
          type="link"
          href={`/projects/${project.id}`}
        >
          查看详情
        </Button>
      </div>
    </Card>
  )
}
