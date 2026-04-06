import Avatar from './Avatar'
import styles from './PostCard.module.css'

export default function PostCard({ post, onToggleLike }) {
  const { id, author, handle, avatar, time, content, likes, comments, reposts, liked } =
    post

  return (
    <article className={styles.card}>
      <Avatar src={avatar} alt="" size={48} />
      <div className={styles.body}>
        <header className={styles.header}>
          <span className={styles.name}>{author}</span>
          <span className={styles.meta}>
            @{handle} · {time}
          </span>
        </header>
        <p className={styles.content}>{content}</p>
        <div className={styles.actions}>
          <button type="button" className={styles.action} aria-label="Comments">
            <IconComment />
            <span>{comments}</span>
          </button>
          <button type="button" className={styles.action} aria-label="Reposts">
            <IconRepost />
            <span>{reposts}</span>
          </button>
          <button
            type="button"
            className={`${styles.action} ${liked ? styles.liked : ''}`}
            aria-pressed={liked}
            aria-label={liked ? 'Unlike' : 'Like'}
            onClick={() => onToggleLike(id)}
          >
            <IconHeart filled={liked} />
            <span>{likes}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

function IconComment() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 4h16v12H7l-3 3V4zm2 2v10.2l1.2-1.2H18V6H6z"
      />
    </svg>
  )
}

function IconRepost() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6 14H4V6h8V4H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2v-2zm4-2V8h8v8H10zm8 2v2h2a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2v2h2v8h-2z"
      />
    </svg>
  )
}

function IconHeart({ filled }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {filled ? (
        <path
          fill="currentColor"
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41 1 4.5 2.09C12.09 5 13.76 4 15.5 4 18 4 20 6 20 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      ) : (
        <path
          fill="currentColor"
          d="M12.1 18.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04 1 3.57 2.36h1.87C13.46 6 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05zM16.5 3c-1.74 0-3.41 1-4.5 2.09C10.91 4 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.53L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3z"
        />
      )}
    </svg>
  )
}
