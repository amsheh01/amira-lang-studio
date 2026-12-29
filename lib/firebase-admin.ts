import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

export const COLLECTIONS = {
  languages: "languages",
  resources: "resources",
  dailySessions: "daily_sessions",
  mockTests: "mock_tests",
  pathwayProgress: "pathway_progress",
  unitProgress: "unit_progress",
} as const;

export const REQUIRED_FIREBASE_ENV_VARS = [
  "FIREBASE_PROJECT_ID",
  "FIREBASE_CLIENT_EMAIL",
  "FIREBASE_PRIVATE_KEY",
] as const;

export type FirebaseEnvVar = (typeof REQUIRED_FIREBASE_ENV_VARS)[number];

export function getMissingFirebaseEnvVars(): FirebaseEnvVar[] {
  return REQUIRED_FIREBASE_ENV_VARS.filter((key) => {
    const val = process.env[key];
    return !val || val.trim().length === 0;
  });
}

export function isFirebaseConfigured(): boolean {
  return getMissingFirebaseEnvVars().length === 0;
}

function formatPrivateKey(rawKey: string): string {
  return rawKey.replace(/^"|"$/g, "").replace(/\\n/g, "\n");
}

let cachedApp: App | null = null;
let cachedDb: Firestore | null = null;

export function getFirebaseAdminApp(): App {
  if (cachedApp) return cachedApp;

  const existing = getApps()[0];
  if (existing) {
    cachedApp = existing;
    return existing;
  }

  const missing = getMissingFirebaseEnvVars();
  if (missing.length > 0) {
    throw new Error(
      `Missing required Firebase Admin environment variables: ${missing.join(", ")}`
    );
  }

  cachedApp = initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID!.trim(),
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL!.trim(),
      privateKey: formatPrivateKey(process.env.FIREBASE_PRIVATE_KEY!),
    }),
  });

  return cachedApp;
}

export function getFirestoreDb(): Firestore {
  if (cachedDb) return cachedDb;
  const app = getFirebaseAdminApp();
  cachedDb = getFirestore(app);
  return cachedDb;
}
