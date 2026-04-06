import { useState } from 'react'
import Avatar from './Avatar'
import { currentUser } from '../data/mockData'
import styles from './PostComposer.module.css'

export default function PostComposer({ onPost }) {
  const [text, setText] = useState('')

  function submit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onPost(trimmed)
    setText('')
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <Avatar src={currentUser.avatar} alt="" size={48} />
      <div className={styles.field}>
        <label htmlFor="compose-input" className={styles.srOnly}>
          What is happening?
        </label>
        <textarea
          id="compose-input"
          className={styles.input}
          rows={3}
          placeholder="What is happening?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={280}
        />
        <div className={styles.toolbar}>
          <span className={styles.count} aria-live="polite">
            {text.length}/280
          </span>
          <button type="submit" className={styles.submit} disabled={!text.trim()}>
            Post
          </button>
        </div>
      </div>
    </form>
  )
}
