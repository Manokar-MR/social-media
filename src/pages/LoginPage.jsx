import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { SESSION_KEY } from '../auth/session'
import styles from './LoginPage.module.css'

function resolveReturnPath(location, searchParams) {
  const stateFrom = location.state?.from
  const pathFromState =
    typeof stateFrom === 'string'
      ? stateFrom
      : stateFrom?.pathname
  const pathFromQuery = searchParams.get('from')
  for (const p of [pathFromState, pathFromQuery]) {
    if (p && p.startsWith('/') && p !== '/login') return p
  }
  return '/'
}

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const from = useMemo(
    () => resolveReturnPath(location, searchParams),
    [location, searchParams],
  )

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY)) {
      navigate(from, { replace: true })
    }
  }, [navigate, from])

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Enter your email and password to continue.')
      return
    }
    setSubmitting(true)
    window.setTimeout(() => {
      if (remember) {
        localStorage.setItem(SESSION_KEY, '1')
      } else {
        sessionStorage.setItem(SESSION_KEY, '1')
      }
      setSubmitting(false)
      navigate(from, { replace: true })
    }, 400)
  }

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroBrand}>
          <span className={styles.heroLogo} aria-hidden="true" />
          <span className={styles.heroTitle}>PingUp</span>
        </div>
        <div className={styles.heroCopy}>
          <h1 className={styles.heroHeadline}>Welcome back to your network</h1>
          <p className={styles.heroSub}>
            Sign in to follow conversations, share updates, and stay in sync with your
            community — all in the browser.
          </p>
        </div>
        <p className={styles.heroFoot}>PingUp · Social for the web</p>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelInner}>
          <h2 className={styles.welcome}>Sign in</h2>
          <p className={styles.welcomeSub}>Use your PingUp account to continue.</p>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {error ? (
              <p className={styles.errorBanner} role="alert">
                {error}
              </p>
            ) : null}

            <div className={styles.field}>
              <label className={styles.label} htmlFor="login-email">
                Email
              </label>
              <input
                id="login-email"
                className={`${styles.input} ${error && !email.trim() ? styles.inputError : ''}`}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                className={`${styles.input} ${error && !password ? styles.inputError : ''}`}
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className={styles.row}>
              <label className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>
              <button type="button" className={styles.forgot}>
                Forgot password?
              </button>
            </div>

            <button type="submit" className={styles.submit} disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className={styles.homeLink}>
            New to PingUp?{' '}
            <button type="button" className={styles.linkBtn}>
              Create an account
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
