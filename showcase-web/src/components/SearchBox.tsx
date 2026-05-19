import { Input } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import styles from './SearchBox.module.css'

interface SearchBoxProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBox({ onChange, value }: SearchBoxProps) {
  return (
    <Input
      allowClear
      className={styles.searchBox}
      prefix={<SearchOutlined />}
      placeholder="搜索名称、简介或标签"
      size="large"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
