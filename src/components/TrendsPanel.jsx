import { trendingTopics, whoToFollow } from '../data/mockData'
import Avatar from './Avatar'
import styles from './TrendsPanel.module.css'

export default function TrendsPanel() {
  return (
    <aside className={styles.aside} aria-label="Suggestions">
      <div className={styles.searchWrap}>
        <label htmlFor="search" className={styles.srOnly}>
          Search PingUp
        </label>
        <input
          id="search"
          type="search"
          className={styles.search}
          placeholder="Search PingUp"
        />
      </div>
      <section className={styles.card}>
        <h2 className={styles.title}>Trending</h2>
        <ul className={styles.list}>
          {trendingTopics.map((t) => (
            <li key={t.tag}>
              <button type="button" className={styles.topic}>
                <span className={styles.tag}>#{t.tag}</span>
                <span className={styles.posts}>{t.posts}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.card}>
        <h2 className={styles.title}>Who to follow</h2>
        <ul className={styles.followList}>
          {whoToFollow.map((u) => (
            <li key={u.handle} className={styles.followRow}>
              <Avatar src={u.avatar} alt="" size={40} />
              <div className={styles.followText}>
                <span className={styles.followName}>{u.name}</span>
                <span className={styles.followHandle}>@{u.handle}</span>
              </div>
              <button type="button" className={styles.followBtn}>
                Follow
              </button>
            </li>
          ))}
        </ul>
      </section>
      <p className={styles.footer}>© {new Date().getFullYear()} PingUp</p>
    </aside>
  )
}
