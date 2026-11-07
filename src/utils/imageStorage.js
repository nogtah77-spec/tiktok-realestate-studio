// imageStorage.js - High Capacity IndexedDB Storage for Property Images
const DB_NAME = 'alamoudi_studio_image_cache';
const DB_VERSION = 1;
const STORE_NAME = 'property_images';
const KEY_CURRENT = 'current_active_image';

function openImageDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      console.warn('IndexedDB Image Storage open error:', request.error);
      resolve(null);
    };
  });
}

/**
 * Save user's active property image to IndexedDB (safe from localStorage 5MB limit)
 */
export async function saveActiveImageToDB(dataUrlOrUrl) {
  if (!dataUrlOrUrl) return;
  try {
    const db = await openImageDB();
    if (!db) return;
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(dataUrlOrUrl, KEY_CURRENT);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch (err) {
    console.warn('saveActiveImageToDB error:', err);
  }
}

/**
 * Load user's active property image from IndexedDB
 */
export async function loadActiveImageFromDB() {
  try {
    const db = await openImageDB();
    if (!db) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(KEY_CURRENT);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (err) {
    console.warn('loadActiveImageFromDB error:', err);
    return null;
  }
}
