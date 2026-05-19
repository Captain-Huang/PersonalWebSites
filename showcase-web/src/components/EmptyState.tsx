import { Empty } from 'antd'
import { InboxOutlined } from '@ant-design/icons'
import styles from './EmptyState.module.css'

interface EmptyStateProps {
  description: string
  title: string
}

export function EmptyState({ description, title }: EmptyStateProps) {
  return (
    <section className={styles.emptyState}>
      <Empty
        description={
          <div>
            <strong>{title}</strong>
            <p>{description}</p>
          </div>
        }
        image={<InboxOutlined className={styles.icon} />}
      />
    </section>
  )
}
