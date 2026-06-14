export interface StorageAdapter {
  list(prefix: string): Promise<string[]>;
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
}

const localAdapter: StorageAdapter = {
  async list(prefix) {
    return Object.keys(localStorage).filter((k) => k.startsWith(prefix));
  },
  async get(key) {
    return localStorage.getItem(key);
  },
  async set(key, value) {
    localStorage.setItem(key, value);
  },
  async remove(key) {
    localStorage.removeItem(key);
  },
};

const hasFirebaseConfig = Boolean(import.meta.env.VITE_FIREBASE_PROJECT_ID);

async function resolveAdapter(): Promise<StorageAdapter> {
  if (!hasFirebaseConfig) return localAdapter;
  const { firestoreAdapter } = await import("./firestoreAdapter");
  return firestoreAdapter;
}

const adapterPromise = resolveAdapter();

export const storage: StorageAdapter = {
  list:   (prefix) => adapterPromise.then((a) => a.list(prefix)),
  get:    (key)    => adapterPromise.then((a) => a.get(key)),
  set:    (key, v) => adapterPromise.then((a) => a.set(key, v)),
  remove: (key)    => adapterPromise.then((a) => a.remove(key)),
};

export function voteKey(name: string): string {
  return (
    "vote:" +
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40)
  );
}
