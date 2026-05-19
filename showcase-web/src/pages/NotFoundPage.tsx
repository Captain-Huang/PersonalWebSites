import { Button, Result } from 'antd'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <Result
        status="404"
        title="页面不存在"
        subTitle="没有找到对应页面。"
        extra={
          <Button type="primary" href="/">
            返回首页
          </Button>
        }
      />
    </div>
  )
}
