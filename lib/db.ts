import {
  COLLECTIONS,
  getFirestoreDb,
  isFirebaseConfigured,
} from "./firebase-admin";
import {
  buildSeedDailySessions,
  buildSeedMilestones,
  buildSeedMockTests,
  SEED_LANGUAGES,
  SEED_RESOURCES,
} from "./seed-data";
import type {
  DailySessionDoc,
  LanguageDoc,
  MockTestDoc,
  PathwayMilestoneDoc,
  ResourceDoc,
} from "./types";

interface StudioCollectionsState {
  languages: LanguageDoc[];
  resources: ResourceDoc[];
  dailySessions: DailySessionDoc[];
  mockTests: MockTestDoc[];
  milestones: PathwayMilestoneDoc[];
}

// Persist local preview store across Next.js dev HMR reloads
const globalForPreview = globalThis as unknown as {
  __amiraStudioPreview?: StudioCollectionsState;
};

function getPreviewStore(): StudioCollectionsState {
  if (!globalForPreview.__amiraStudioPreview) {
    globalForPreview.__amiraStudioPreview = {
      languages: structuredClone(SEED_LANGUAGES),
      resources: structuredClone(SEED_RESOURCES),
      dailySessions: buildSeedDailySessions(),
      mockTests: buildSeedMockTests(),
      milestones: buildSeedMilestones(),
    };
  }
  return globalForPreview.__amiraStudioPreview;
}

export function getStorageMode(): "firestore" | "preview" {
  return isFirebaseConfigured() ? "firestore" : "preview";
}

export async function fetchStudioData(
  languageId = "fr"
): Promise<StudioCollectionsState & { storageMode: "firestore" | "preview" }> {
  if (!isFirebaseConfigured()) {
    const store = getPreviewStore();
    return {
      storageMode: "preview",
      languages: store.languages,
      resources: store.resources.filter((r) => r.languageId === languageId),
      dailySessions: store.dailySessions.filter(
        (s) => s.languageId === languageId
      ),
      mockTests: store.mockTests.filter((m) => m.languageId === languageId),
      milestones: store.milestones
        .filter((m) => m.languageId === languageId)
        .sort((a, b) => a.order - b.order),
    };
  }

  const db = getFirestoreDb();
  const [langSnap, resSnap, sessSnap, mockSnap, mileSnap] = await Promise.all([
    db.collection(COLLECTIONS.languages).get(),
    db
      .collection(COLLECTIONS.resources)
      .where("languageId", "==", languageId)
      .get(),
    db
      .collection(COLLECTIONS.dailySessions)
      .where("languageId", "==", languageId)
      .get(),
    db
      .collection(COLLECTIONS.mockTests)
      .where("languageId", "==", languageId)
      .get(),
    db
      .collection(COLLECTIONS.pathwayProgress)
      .where("languageId", "==", languageId)
      .get(),
  ]);

  const languages = langSnap.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() }) as LanguageDoc
  );
  const resources = resSnap.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() }) as ResourceDoc
  );
  const dailySessions = sessSnap.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() }) as DailySessionDoc
  );
  const mockTests = mockSnap.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() }) as MockTestDoc
  );
  const milestones = mileSnap.docs
    .map((doc) => ({ id: doc.id, ...doc.data() }) as PathwayMilestoneDoc)
    .sort((a, b) => a.order - b.order);

  return {
    storageMode: "firestore",
    languages: languages.length > 0 ? languages : SEED_LANGUAGES,
    resources,
    dailySessions,
    mockTests,
    milestones,
  };
}

export async function saveDailySession(
  session: Omit<DailySessionDoc, "id">
): Promise<DailySessionDoc> {
  const id = `sess-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const record: DailySessionDoc = { id, ...session };

  if (!isFirebaseConfigured()) {
    const store = getPreviewStore();
    store.dailySessions.unshift(record);
    return record;
  }

  const db = getFirestoreDb();
  await db.collection(COLLECTIONS.dailySessions).doc(id).set(record);
  return record;
}

export async function saveMockTest(
  mockTest: Omit<MockTestDoc, "id">
): Promise<MockTestDoc> {
  const id = `mock-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const record: MockTestDoc = { id, ...mockTest };

  if (!isFirebaseConfigured()) {
    const store = getPreviewStore();
    store.mockTests.unshift(record);
    return record;
  }

  const db = getFirestoreDb();
  await db.collection(COLLECTIONS.mockTests).doc(id).set(record);
  return record;
}

export async function persistMilestoneUpdates(
  updates: Array<{ id: string; completed: boolean; completedAt: string | null }>
): Promise<void> {
  if (updates.length === 0) return;

  if (!isFirebaseConfigured()) {
    const store = getPreviewStore();
    const updateMap = new Map(updates.map((u) => [u.id, u]));
    store.milestones = store.milestones.map((m) => {
      const upd = updateMap.get(m.id);
      return upd
        ? { ...m, completed: upd.completed, completedAt: upd.completedAt }
        : m;
    });
    return;
  }

  const db = getFirestoreDb();
  const batch = db.batch();
  for (const upd of updates) {
    const ref = db.collection(COLLECTIONS.pathwayProgress).doc(upd.id);
    batch.update(ref, {
      completed: upd.completed,
      completedAt: upd.completedAt,
    });
  }
  await batch.commit();
}
