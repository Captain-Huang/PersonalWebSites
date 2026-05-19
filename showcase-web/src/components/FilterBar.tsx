import { Segmented } from 'antd'
import {
  AppstoreOutlined,
  ExperimentOutlined,
  MobileOutlined,
  ToolOutlined,
  TrophyOutlined,
} from '@ant-design/icons'
import type { ProjectType } from '../types/project'
import styles from './FilterBar.module.css'

export type ProjectFilter = 'all' | ProjectType

interface FilterBarProps {
  value: ProjectFilter
  onChange: (value: ProjectFilter) => void
}

const options: Array<{
  label: string
  value: ProjectFilter
  icon: React.ReactNode
}> = [
  { label: '全部', value: 'all', icon: <AppstoreOutlined /> },
  { label: 'App', value: 'app', icon: <MobileOutlined /> },
  { label: '游戏', value: 'game', icon: <TrophyOutlined /> },
  { label: '工具', value: 'tool', icon: <ToolOutlined /> },
  { label: '实验项目', value: 'experiment', icon: <ExperimentOutlined /> },
]

export function FilterBar({ onChange, value }: FilterBarProps) {
  return (
    <Segmented
      block
      className={styles.segmented}
      options={options}
      value={value}
      onChange={(nextValue) => onChange(nextValue as ProjectFilter)}
    />
  )
}
