import styles from './Page.module.css'

export default function ExplorePage() {
  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Explore</h1>
        <p className={styles.pageSub}>Topics and communities on PingUp</p>
      </header>
      <div className={styles.panel}>
        <h2 className={styles.panelTitle}>Popular this week</h2>
        <p className={styles.panelText}>
          Discover posts and tags from across the network. Connect this view to your API
          when you are ready to go beyond static layout.
        </p>
        <div className={styles.grid} aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className={styles.tile} />
          ))}
        </div>
      </div>
    </div>
  )
}
