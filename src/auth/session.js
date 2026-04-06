export const SESSION_KEY = 'pingup_session'

export function isSignedIn() {
  if (typeof window === 'undefined') return false
  return !!(
    sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY)
  )
}

export function clearSession() {
  sessionStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(SESSION_KEY)
}
