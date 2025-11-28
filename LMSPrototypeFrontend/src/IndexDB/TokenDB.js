import { openDB } from "idb";

const dbPromise = openDB('AuthDB', 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains('tokens')) {
      db.createObjectStore('tokens')
    }
  },
})


// Save a token
export async function saveToken(key, value) {
  console.log("inside the saveTokens", key)
  console.log("inside the saveTokens", value)
  const db = await dbPromise
  await db.put('tokens', value, key)
}

// Get a token
export async function getToken(key) {
  const db = await dbPromise
  return db.get('tokens', key)
}

// Delete a token
export async function deleteToken(key) {
  const db = await dbPromise
  await db.delete('tokens', key)
}

// Clear all tokens (for logout)
export async function clearAllTokens() {
  const db = await dbPromise
  const tx = db.transaction('tokens', 'readwrite')
  await tx.store.clear()
  await tx.done
}