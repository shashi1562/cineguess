import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyD0HOmZjHOXUNmX-ADjp0lh7AyyEF7quhs',
  authDomain: 'guessmynum.firebaseapp.com',
  databaseURL: 'https://guessmynum-default-rtdb.firebaseio.com',
  projectId: 'guessmynum',
  storageBucket: 'guessmynum.firebasestorage.app',
  messagingSenderId: '738422329905',
  appId: '1:738422329905:web:ba1ca8b849ec4c9b6ebb10',
}

const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
export const auth = getAuth(app)

/**
 * Every session signs in anonymously before touching a room, so the database
 * rules can be scoped to signed-in players instead of being open to the world
 * (see database.rules.json).
 *
 * Resolves either way and never rejects: if sign-in is unavailable the app
 * still works against rules that don't require auth.
 */
export const authReady = new Promise((resolve) => {
  let settled = false
  const done = (user) => {
    if (settled) return
    settled = true
    stop()
    resolve(user)
  }

  const stop = onAuthStateChanged(
    auth,
    (user) => user && done(user),
    (err) => {
      console.warn('[cineguess] auth state error:', err?.code || err)
      done(null)
    }
  )

  signInAnonymously(auth).catch((err) => {
    console.warn('[cineguess] anonymous sign-in failed:', err?.code || err)
    done(null)
  })
})

/**
 * Firebase throws `PERMISSION_DENIED` whenever the database rules reject a
 * write. On its own that reads like a bug in the game, so say what it is.
 */
export function describeDbError(err, fallback = 'Something went wrong. Try again.') {
  const raw = `${err?.code || ''} ${err?.message || ''}`
  if (/permission[_ ]denied/i.test(raw)) {
    return 'Server refused the request — the game database is locked down. Try again later.'
  }
  if (/network|unavailable|offline|timeout/i.test(raw)) {
    return 'Network problem reaching the game server. Check your connection.'
  }
  return err?.message || fallback
}
