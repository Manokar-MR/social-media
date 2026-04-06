import { NavLink, useNavigate } from 'react-router-dom'
import Avatar from './Avatar'
import { currentUser } from '../data/mockData'
import { clearSession, isSignedIn } from '../auth/session'
import styles from './Sidebar.module.css'

const mainNav = [
  { to: '/', label: 'Home', icon: IconHome },
  { to: '/explore', label: 'Explore', icon: IconExplore },
  { to: '/messages', label: 'Messages', icon: IconMessages },
  { to: '/notifications', label: 'Notifications', icon: IconBell },
  { to: '/profile', label: 'Profile', icon: IconUser },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const signedIn = isSignedIn()

  function handleSignOut() {
    clearSession()
    navigate('/login', { replace: true })
  }

  return (
    <aside className={styles.aside} aria-label="Main">
      <div className={styles.brand}>
        <span className={styles.logo} aria-hidden="true" />
        <span className={styles.wordmark}>PingUp</span>
      </div>
      <nav className={styles.nav} aria-label="Primary">
        <ul className={styles.list}>
          {mainNav.map((item) => {
            const NavIcon = item.icon
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.active : ''}`
                  }
                >
                  <NavIcon />
                  <span className={styles.linkLabel}>{item.label}</span>
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
      <button type="button" className={styles.compose} aria-label="New post">
        <span className={styles.composePlus} aria-hidden="true">
          +
        </span>
        <span className={styles.composeText}>New post</span>
      </button>
      <div className={styles.user}>
        <Avatar src={currentUser.avatar} alt="" size={44} />
        <div className={styles.userText}>
          <span className={styles.userName}>{currentUser.name}</span>
          <span className={styles.userHandle}>@{currentUser.handle}</span>
          {signedIn ? (
            <button type="button" className={styles.signOut} onClick={handleSignOut}>
              Sign out
            </button>
          ) : null}
        </div>
      </div>
    </aside>
  )
}

function IconHome() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.8L18 12v6h-2v-6H8v6H6v-6l6-6.2z"
      />
    </svg>
  )
}

function IconExplore() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 2a8 8 0 1 1-8 8 8 8 0 0 1 8-8zm3.7 4.3-4 8-2.4-2.4-2.8 1.4 1.4-2.8L10 12l8-3.7z"
      />
    </svg>
  )
}

function IconMessages() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 4h16v12H7l-3 3V4zm2 2v10.2l1.2-1.2H18V6H6z"
      />
    </svg>
  )
}

function IconBell() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6V11a6 6 0 0 0-5-5.91V4a1 1 0 0 0-2 0v1.09A6 6 0 0 0 6 11v5l-2 2v1h16v-1l-2-2z"
      />
    </svg>
  )
}

function IconUser() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z"
      />
    </svg>
  )
}

