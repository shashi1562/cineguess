/**
 * Checks that a browser-style client can actually create a room.
 *
 * Run it after changing the Realtime Database rules:
 *   node scripts/check-db.mjs
 *
 * It signs in anonymously exactly like the game does, writes a throwaway room
 * to both `rooms/` and `groupRooms/`, reads it back and deletes it.
 */
import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously } from 'firebase/auth'
import { getDatabase, ref as dbRef, set, get, remove } from 'firebase/database'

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
const auth = getAuth(app)
const db = getDatabase(app)

const code = Array.from({ length: 6 }, () =>
  'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]
).join('')

let failed = false

try {
  const cred = await signInAnonymously(auth)
  console.log(`✓ anonymous sign-in  uid=${cred.user.uid}`)
} catch (e) {
  console.error(`✗ anonymous sign-in failed: ${e.code || e.message}`)
  console.error('  Enable it: Firebase console → Authentication → Sign-in method → Anonymous')
  process.exit(1)
}

for (const path of ['rooms', 'groupRooms']) {
  const where = `${path}/${code}`
  try {
    await set(dbRef(db, where), { status: 'waiting', createdAt: Date.now() })
    const snap = await get(dbRef(db, where))
    if (!snap.exists()) throw new Error('write reported success but read back empty')
    await remove(dbRef(db, where))
    console.log(`✓ ${where}  write / read / delete`)
  } catch (e) {
    failed = true
    const code_ = e.code || e.message
    console.error(`✗ ${where}: ${code_}`)
    if (/permission/i.test(String(code_))) {
      console.error('  The database rules are rejecting this. Publish database.rules.json:')
      console.error('  Firebase console → Realtime Database → Rules, or `firebase deploy --only database`')
    }
  }
}

process.exit(failed ? 1 : 0)
