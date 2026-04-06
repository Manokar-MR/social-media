import styles from './Page.module.css'

const items = [
  { id: '1', text: <><strong>Maya Chen</strong> liked your post.</> },
  { id: '2', text: <><strong>Jordan Lee</strong> reposted your update.</> },
  { id: '3', text: <>New followers from <strong>#WebDesign</strong>.</> },
]

export default function NotificationsPage() {
  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Notifications</h1>
        <p className={styles.pageSub}>Mentions, follows, and activity</p>
      </header>
      <div className={styles.panel}>
        <ul className={styles.notifList}>
          {items.map((n) => (
            <li key={n.id} className={styles.notifItem}>
              {n.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
