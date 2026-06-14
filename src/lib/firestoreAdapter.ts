import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { firebaseApp } from "./firebase";
import type { StorageAdapter } from "./storage";

const db = getFirestore(firebaseApp);

function collName(prefix: string): string {
  if (prefix === "vote:") return "votes";
  if (prefix === "idea:") return "ideas";
  return prefix.replace(":", "");
}

function parseKey(key: string): { coll: string; docId: string } {
  const idx = key.indexOf(":");
  return {
    coll: collName(key.slice(0, idx + 1)),
    docId: key.slice(idx + 1),
  };
}

export const firestoreAdapter: StorageAdapter = {
  async list(prefix) {
    const snap = await getDocs(collection(db, collName(prefix)));
    return snap.docs.map((d) => `${prefix}${d.id}`);
  },

  async get(key) {
    const { coll, docId } = parseKey(key);
    const snap = await getDoc(doc(db, coll, docId));
    return snap.exists() ? (snap.data().value as string) : null;
  },

  async set(key, value) {
    const { coll, docId } = parseKey(key);
    await setDoc(doc(db, coll, docId), { value, updatedAt: Date.now() });
  },

  async remove(key) {
    const { coll, docId } = parseKey(key);
    await deleteDoc(doc(db, coll, docId));
  },
};
