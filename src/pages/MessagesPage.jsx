import Avatar from '../components/Avatar'
import { whoToFollow } from '../data/mockData'
import styles from './Page.module.css'

const threads = [
  { ...whoToFollow[0], preview: 'Sounds good — I’ll send a draft tonight.' },
  { ...whoToFollow[1], preview: 'Are we still on for the design review?' },
  { ...whoToFollow[2], preview: 'Pushed the latest to the shared board.' },
]

export default function MessagesPage() {
  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Messages</h1>
        <p className={styles.pageSub}>Direct conversations</p>
      </header>
      <div className={styles.panel}>
        <p className={styles.panelText}>
          Inbox preview using mock threads. Wire up real messaging when your backend is
          available.
        </p>
        <ul className={styles.messageList}>
          {threads.map((t) => (
            <li key={t.handle}>
              <button type="button" className={styles.messageRow}>
                <Avatar src={t.avatar} alt="" size={44} />
                <div className={styles.messageBody}>
                  <div className={styles.messageName}>{t.name}</div>
                  <p className={styles.messagePreview}>{t.preview}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
