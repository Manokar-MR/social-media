import { useState } from 'react'
import PostComposer from '../components/PostComposer'
import PostCard from '../components/PostCard'
import { currentUser, initialPosts } from '../data/mockData'
import styles from './Page.module.css'

let nextId = 100

export default function HomePage() {
  const [posts, setPosts] = useState(initialPosts)

  function handlePost(content) {
    const post = {
      id: String(nextId++),
      author: currentUser.name,
      handle: currentUser.handle,
      avatar: currentUser.avatar,
      time: 'now',
      content,
      likes: 0,
      comments: 0,
      reposts: 0,
      liked: false,
    }
    setPosts((p) => [post, ...p])
  }

  function handleToggleLike(id) {
    setPosts((list) =>
      list.map((p) =>
        p.id === id
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p,
      ),
    )
  }

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Home</h1>
        <p className={styles.pageSub}>Latest from people you follow</p>
      </header>
      <PostComposer onPost={handlePost} />
      <div>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onToggleLike={handleToggleLike} />
        ))}
      </div>
    </div>
  )
}
