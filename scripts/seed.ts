import fs from "node:fs";
import path from "node:path";
import { COLLECTIONS, getFirestoreDb, getMissingFirebaseEnvVars } from "../lib/firebase-admin";
import {
  buildSeedDailySessions,
  buildSeedMilestones,
  buildSeedMockTests,
  SEED_LANGUAGES,
  SEED_RESOURCES,
} from "../lib/seed-data";

/**
 * Lightweight .env.local / .env loader so `npx tsx scripts/seed.ts` works
 * without extra runtime dependencies.
 */
function loadLocalEnv(): void {
  for (const filename of [".env.local", ".env"]) {
    const envPath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(envPath)) continue;

    const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx === -1) continue;

      const key = line.slice(0, eqIdx).trim();
      let value = line.slice(eqIdx + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  }
}

async function seed(): Promise<void> {
  loadLocalEnv();

  const missing = getMissingFirebaseEnvVars();
  if (missing.length > 0) {
    console.error(
      `[seed] Missing Firebase Admin environment variables: ${missing.join(", ")}`
    );
    console.error(
      "[seed] Add them to .env.local (see .env.example) and re-run `npm run seed`."
    );
    process.exit(1);
  }

  const db = getFirestoreDb();
  const batch = db.batch();

  console.log("[seed] Populating languages...");
  for (const lang of SEED_LANGUAGES) {
    batch.set(db.collection(COLLECTIONS.languages).doc(lang.id), lang, {
      merge: true,
    });
  }

  console.log("[seed] Populating French curriculum resources...");
  for (const resource of SEED_RESOURCES) {
    batch.set(db.collection(COLLECTIONS.resources).doc(resource.id), resource, {
      merge: true,
    });
  }

  console.log("[seed] Populating initial daily_sessions...");
  for (const session of buildSeedDailySessions()) {
    batch.set(
      db.collection(COLLECTIONS.dailySessions).doc(session.id),
      session,
      { merge: true }
    );
  }

  console.log("[seed] Populating DELF mock_tests...");
  for (const mockTest of buildSeedMockTests()) {
    batch.set(db.collection(COLLECTIONS.mockTests).doc(mockTest.id), mockTest, {
      merge: true,
    });
  }

  console.log("[seed] Populating CEFR A2 / B1 / B2 pathway_progress milestones...");
  for (const milestone of buildSeedMilestones()) {
    batch.set(
      db.collection(COLLECTIONS.pathwayProgress).doc(milestone.id),
      milestone,
      { merge: true }
    );
  }

  await batch.commit();
  console.log(
    `[seed] Complete! Seeded ${SEED_LANGUAGES.length} languages, ${SEED_RESOURCES.length} resources, ${buildSeedDailySessions().length} daily sessions, ${buildSeedMockTests().length} DELF mock tests, and ${buildSeedMilestones().length} CEFR milestones.`
  );
}

seed().catch((error) => {
  console.error("[seed] Failed to seed Firestore:", error);
  process.exit(1);
});
