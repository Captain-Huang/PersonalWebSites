import {
  ArrowLeftOutlined,
  DownloadOutlined,
  ExportOutlined,
  GithubOutlined,
} from '@ant-design/icons'
import { Button, Divider, Result, Space, Tag } from 'antd'
import { Link, useParams } from 'react-router-dom'
import projectsData from '../data/projects.json'
import type { Project } from '../types/project'
import { projectStatusLabels, projectTypeLabels } from '../types/project'
import styles from './ProjectDetailPage.module.css'

const projects = projectsData as Project[]

export function ProjectDetailPage() {
  const { projectId } = useParams()
  const project = projects.find((item) => item.id === projectId)

  if (!project) {
    return (
      <Result
        status="404"
        title="项目不存在"
        subTitle="这个作品 ID 没有匹配到本地项目数据。"
        extra={
          <Button type="primary" href="/">
            返回首页
          </Button>
        }
      />
    )
  }

  const availableLinks = [
    {
      key: 'demo',
      label: '访问演示',
      href: project.links.demo,
      icon: <ExportOutlined />,
    },
    {
      key: 'download',
      label: '下载',
      href: project.links.download,
      icon: <DownloadOutlined />,
    },
    {
      key: 'source',
      label: '源码',
      href: project.links.source,
      icon: <GithubOutlined />,
    },
  ].filter((link) => Boolean(link.href))

  return (
    <div className={styles.page}>
      <Link className={styles.backLink} to="/">
        <ArrowLeftOutlined />
        返回作品列表
      </Link>

      <header className={styles.header}>
        <div
          className={`${styles.cover} ${styles[project.type]}`}
          aria-label={`${project.name} 封面`}
        >
          {project.cover ? (
            <img alt={`${project.name} 封面`} src={project.cover} />
          ) : (
            <span>{projectTypeLabels[project.type]}</span>
          )}
        </div>

        <div className={styles.summary}>
          <Space wrap size={[8, 8]}>
            <Tag color="blue">{projectTypeLabels[project.type]}</Tag>
            <Tag color={project.status === 'released' ? 'green' : 'gold'}>
              {projectStatusLabels[project.status]}
            </Tag>
            <Tag>更新于 {project.updatedAt}</Tag>
          </Space>

          <h1>{project.name}</h1>
          <p>{project.summary}</p>

          <div className={styles.actionRow}>
            {availableLinks.length > 0 ? (
              availableLinks.map((link) => (
                <Button
                  key={link.key}
                  href={link.href}
                  icon={link.icon}
                  target="_blank"
                  type={link.key === 'demo' ? 'primary' : 'default'}
                >
                  {link.label}
                </Button>
              ))
            ) : (
              <span className={styles.muted}>访问、下载和源码入口待补充。</span>
            )}
          </div>
        </div>
      </header>

      <section className={styles.content}>
        <section className={styles.section}>
          <h2>项目介绍</h2>
          <p>{project.description}</p>
        </section>

        <section className={styles.section}>
          <h2>技术栈</h2>
          <div className={styles.tagList}>
            {project.techStack.map((item) => (
              <Tag key={item} color="cyan">
                {item}
              </Tag>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2>项目标签</h2>
          <div className={styles.tagList}>
            {project.tags.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2>截图</h2>
          {project.screenshots.length > 0 ? (
            <div className={styles.screenshotGrid}>
              {project.screenshots.map((screenshot) => (
                <img key={screenshot} alt={`${project.name} 截图`} src={screenshot} />
              ))}
            </div>
          ) : (
            <div className={styles.placeholder}>截图素材待补充</div>
          )}
        </section>

        <Divider />

        <section className={styles.section}>
          <h2>运行方式</h2>
          <p className={styles.muted}>运行命令、安装包路径或演示地址将在录入真实项目时补充。</p>
        </section>
      </section>
    </div>
  )
}
