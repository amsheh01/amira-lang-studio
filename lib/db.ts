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
  LessonStationKey,
  StationCompletionRecord,
  UnitProgressDoc,
} from "./interactive-lessons";
import type {
  CefrLevel,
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
  unitProgress: UnitProgressDoc[];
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
      unitProgress: [],
    };
  }
  if (!globalForPreview.__amiraStudioPreview.unitProgress) {
    globalForPreview.__amiraStudioPreview.unitProgress = [];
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
      unitProgress: store.unitProgress.filter(
        (u) => u.languageId === languageId
      ),
    };
  }

  const db = getFirestoreDb();
  const [langSnap, resSnap, sessSnap, mockSnap, mileSnap, unitProgSnap] =
    await Promise.all([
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
      db
        .collection(COLLECTIONS.unitProgress)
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
  const unitProgress = unitProgSnap.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() }) as UnitProgressDoc
  );

  return {
    storageMode: "firestore",
    languages: languages.length > 0 ? languages : SEED_LANGUAGES,
    resources,
    dailySessions,
    mockTests,
    milestones,
    unitProgress,
  };
}

export async function saveUnitStationProgress(params: {
  languageId: string;
  stageId: string;
  level: CefrLevel;
  station: LessonStationKey;
  score: number;
  rawOutOf25?: number;
  completed?: boolean;
}): Promise<UnitProgressDoc> {
  const id = `${params.languageId}_${params.stageId}`;
  const nowIso = new Date().toISOString();
  const stationRecord: StationCompletionRecord = {
    completed: params.completed ?? true,
    score: Math.max(0, Math.min(100, Math.round(params.score))),
    ...(typeof params.rawOutOf25 === "number"
      ? { rawOutOf25: Math.max(0, Math.min(25, Math.round(params.rawOutOf25))) }
      : {}),
    completedAt: nowIso,
  };

  if (!isFirebaseConfigured()) {
    const store = getPreviewStore();
    const existingIdx = store.unitProgress.findIndex((u) => u.id === id);
    if (existingIdx >= 0) {
      const existing = store.unitProgress[existingIdx];
      const prevStation = existing.stations[params.station];
      const mergedStation: StationCompletionRecord = {
        completed: Boolean(prevStation?.completed || stationRecord.completed),
        score: Math.max(prevStation?.score ?? 0, stationRecord.score),
        ...(typeof stationRecord.rawOutOf25 === "number" ||
        typeof prevStation?.rawOutOf25 === "number"
          ? {
              rawOutOf25: Math.max(
                prevStation?.rawOutOf25 ?? 0,
                stationRecord.rawOutOf25 ?? 0
              ),
            }
          : {}),
        completedAt: nowIso,
      };
      const updated: UnitProgressDoc = {
        ...existing,
        stations: {
          ...existing.stations,
          [params.station]: mergedStation,
        },
        updatedAt: nowIso,
      };
      store.unitProgress[existingIdx] = updated;
      return updated;
    }

    const created: UnitProgressDoc = {
      id,
      languageId: params.languageId,
      stageId: params.stageId,
      level: params.level,
      stations: { [params.station]: stationRecord },
      updatedAt: nowIso,
    };
    store.unitProgress.push(created);
    return created;
  }

  const db = getFirestoreDb();
  const ref = db.collection(COLLECTIONS.unitProgress).doc(id);
  const snap = await ref.get();
  const existing = snap.exists ? (snap.data() as UnitProgressDoc) : null;
  const prevStation = existing?.stations?.[params.station];

  const mergedStation: StationCompletionRecord = {
    completed: Boolean(prevStation?.completed || stationRecord.completed),
    score: Math.max(prevStation?.score ?? 0, stationRecord.score),
    ...(typeof stationRecord.rawOutOf25 === "number" ||
    typeof prevStation?.rawOutOf25 === "number"
      ? {
          rawOutOf25: Math.max(
            prevStation?.rawOutOf25 ?? 0,
            stationRecord.rawOutOf25 ?? 0
          ),
        }
      : {}),
    completedAt: nowIso,
  };

  const docData: UnitProgressDoc = {
    id,
    languageId: params.languageId,
    stageId: params.stageId,
    level: params.level,
    stations: {
      ...(existing?.stations ?? {}),
      [params.station]: mergedStation,
    },
    updatedAt: nowIso,
  };

  await ref.set(docData, { merge: true });
  return docData;
}

export async function saveUnitLessonProgress(params: {
  languageId: string;
  stageId: string;
  level: CefrLevel;
  lessonId: string;
  score: number;
}): Promise<UnitProgressDoc> {
  const id = `${params.languageId}_${params.stageId}`;
  const nowIso = new Date().toISOString();
  const score = Math.max(0, Math.min(100, Math.round(params.score)));

  const merge = (existing: UnitProgressDoc | null): UnitProgressDoc => {
    const prev = existing?.lessons?.[params.lessonId];
    return {
      id,
      languageId: params.languageId,
      stageId: params.stageId,
      level: params.level,
      stations: existing?.stations ?? {},
      lessons: {
        ...(existing?.lessons ?? {}),
        [params.lessonId]: {
          completed: true,
          score: Math.max(prev?.score ?? 0, score),
          completedAt: nowIso,
        },
      },
      updatedAt: nowIso,
    };
  };

  if (!isFirebaseConfigured()) {
    const store = getPreviewStore();
    const idx = store.unitProgress.findIndex((u) => u.id === id);
    const updated = merge(idx >= 0 ? store.unitProgress[idx] : null);
    if (idx >= 0) store.unitProgress[idx] = updated;
    else store.unitProgress.push(updated);
    return updated;
  }

  const db = getFirestoreDb();
  const ref = db.collection(COLLECTIONS.unitProgress).doc(id);
  const snap = await ref.get();
  const existing = snap.exists ? (snap.data() as UnitProgressDoc) : null;
  const updated = merge(existing);
  await ref.set(
    {
      id,
      languageId: params.languageId,
      stageId: params.stageId,
      level: params.level,
      ...(existing ? {} : { stations: {} }),
      lessons: { [params.lessonId]: updated.lessons![params.lessonId] },
      updatedAt: nowIso,
    },
    { merge: true }
  );
  return updated;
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
