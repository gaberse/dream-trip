import { useState, useEffect, useMemo } from "react";
import { WelcomeScreen } from "./screens/WelcomeScreen";
import { NameScreen } from "./screens/NameScreen";
import { VotingScreen } from "./screens/VotingScreen";
import { ResultsScreen } from "./screens/ResultsScreen";
import { AdminScreen } from "./screens/AdminScreen";
import { ACTIVITIES, makeIdea } from "./constants/activities";
import { storage, voteKey } from "./lib/storage";
import { generateSchedule } from "./lib/scheduleGenerator";
import type { Activity, IdeaPayload, PreferenceLevel, PreferenceVote, ScheduleDay } from "./types";

const ADMIN_KEY = "mallorca2026";
const isAdminRoute =
  window.location.pathname === "/admin" &&
  new URLSearchParams(window.location.search).get("key") === ADMIN_KEY;

const hasFirebase = Boolean(import.meta.env.VITE_FIREBASE_PROJECT_ID);

type Step = "welcome" | "name" | "voting" | "results";

export default function App() {
  const [step, setStep] = useState<Step>("welcome");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [prefs, setPrefs] = useState<Record<string, PreferenceLevel>>({});
  const [customIdeas, setCustomIdeas] = useState<Activity[]>([]);
  const [votes, setVotes] = useState<PreferenceVote[]>([]);
  const [savedSchedule, setSavedSchedule] = useState<ScheduleDay[] | null>(null);
  const [busy, setBusy] = useState(false);

  const allActivities = useMemo(() => [...ACTIVITIES, ...customIdeas], [customIdeas]);

  const schedule = useMemo(
    () => savedSchedule ?? generateSchedule(votes, allActivities.map((a) => a.id)),
    [savedSchedule, votes, allActivities]
  );

  useEffect(() => {
    loadIdeas();
    loadSchedule();

    if (hasFirebase) {
      // Real-time votes listener via Firestore onSnapshot
      let unsubscribe: (() => void) | undefined;
      import("firebase/firestore").then(({ getFirestore, collection, onSnapshot }) => {
        import("./lib/firebase").then(({ firebaseApp }) => {
          const db = getFirestore(firebaseApp);
          unsubscribe = onSnapshot(collection(db, "votes"), (snap) => {
            const out: PreferenceVote[] = [];
            snap.docs.forEach((d) => {
              try {
                const v = JSON.parse(d.data().value) as PreferenceVote;
                if (v.prefs) out.push(v);
              } catch { /* skip */ }
            });
            setVotes(out);
          });
        });
      });
      return () => unsubscribe?.();
    } else {
      loadVotes();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadVotes(): Promise<void> {
    const keys = await storage.list("vote:");
    const out: PreferenceVote[] = [];
    for (const k of keys) {
      const raw = await storage.get(k);
      if (raw) { try { const v = JSON.parse(raw) as PreferenceVote; if (v.prefs) out.push(v); } catch { /* skip */ } }
    }
    setVotes(out);
  }

  async function loadSchedule(): Promise<void> {
    const raw = await storage.get("schedule:main");
    if (raw) { try { setSavedSchedule(JSON.parse(raw) as ScheduleDay[]); } catch { /* skip */ } }
  }

  async function handleSaveSchedule(days: ScheduleDay[]): Promise<void> {
    setSavedSchedule(days);
    await storage.set("schedule:main", JSON.stringify(days));
  }

  async function loadIdeas(): Promise<void> {
    const keys = await storage.list("idea:");
    const out: Activity[] = [];
    for (const k of keys) {
      const raw = await storage.get(k);
      if (raw) { try { out.push(makeIdea(JSON.parse(raw) as IdeaPayload)); } catch { /* skip */ } }
    }
    setCustomIdeas(out);
  }

  async function handleSubmit(): Promise<void> {
    if (!name.trim()) return;
    setBusy(true);
    const vote: PreferenceVote = { name: name.trim(), email: email.trim() || undefined, prefs, ts: Date.now() };
    await storage.set(voteKey(name), JSON.stringify(vote));
    // Optimistic update — onSnapshot will confirm shortly when Firebase is active
    setVotes((prev) => [...prev.filter((v) => v.name !== vote.name), vote]);
    setStep("results");
    setBusy(false);
  }

  function handlePreference(id: string, level: PreferenceLevel): void {
    setPrefs((prev) => ({ ...prev, [id]: level }));
  }

  async function handleAddIdea(title: string, emoji: string, url?: string, categoryId?: string): Promise<void> {
    const who = name.trim() || "A friend";
    const id = "c_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const payload: IdeaPayload = { id, title, emoji, by: who, ts: Date.now(), url, categoryId };
    setCustomIdeas((p) => [...p, makeIdea(payload)]);
    await storage.set("idea:" + id, JSON.stringify(payload));
  }

  async function handleEditIdea(id: string, title: string, emoji: string): Promise<void> {
    setCustomIdeas((prev) =>
      prev.map((a) => (a.id === id ? { ...a, title, emoji, desc: `Added by ${a.by ?? "a friend"}` } : a))
    );
    const raw = await storage.get("idea:" + id);
    if (raw) {
      const payload = JSON.parse(raw) as IdeaPayload;
      await storage.set("idea:" + id, JSON.stringify({ ...payload, title, emoji }));
    }
  }

  async function handleDeleteIdea(id: string): Promise<void> {
    setCustomIdeas((prev) => prev.filter((a) => a.id !== id));
    setPrefs((prev) => { const next = { ...prev }; delete next[id]; return next; });
    await storage.remove("idea:" + id);
  }

  if (isAdminRoute) {
    return (
      <AdminScreen
        votes={votes}
        activities={allActivities}
        schedule={schedule}
        onRefresh={loadVotes}
        onSaveSchedule={handleSaveSchedule}
      />
    );
  }

  return (
    <>
      {step === "welcome" && (
        <WelcomeScreen onNext={() => setStep("name")} />
      )}
      {step === "name" && (
        <NameScreen
          name={name}
          email={email}
          onChangeName={setName}
          onChangeEmail={setEmail}
          onNext={() => setStep("voting")}
          onBack={() => setStep("welcome")}
        />
      )}
      {step === "voting" && (
        <VotingScreen
          name={name}
          prefs={prefs}
          customIdeas={customIdeas}
          onPreference={handlePreference}
          onAddIdea={handleAddIdea}
          onEditIdea={handleEditIdea}
          onDeleteIdea={handleDeleteIdea}
          onSubmit={handleSubmit}
          onBack={() => setStep("name")}
          busy={busy}
        />
      )}
      {step === "results" && (
        <ResultsScreen
          votes={votes}
          myName={name}
          activities={allActivities}
          schedule={schedule}
          onUpdateVotes={() => setStep("voting")}
          onRefresh={loadVotes}
        />
      )}
    </>
  );
}
