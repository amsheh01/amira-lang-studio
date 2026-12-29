import { NextRequest, NextResponse } from "next/server";
import { fetchStudioData, persistMilestoneUpdates } from "@/lib/db";
import { buildStudioSnapshot } from "@/lib/studio-engine";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const languageId = searchParams.get("lang") || "fr";

  try {
    const raw = await fetchStudioData(languageId);
    const { snapshot, milestoneUpdates } = buildStudioSnapshot({
      storageMode: raw.storageMode,
      languages: raw.languages,
      resources: raw.resources,
      dailySessions: raw.dailySessions,
      mockTests: raw.mockTests,
      milestones: raw.milestones,
      unitProgress: raw.unitProgress,
    });

    if (milestoneUpdates.length > 0) {
      await persistMilestoneUpdates(milestoneUpdates);
    }

    return NextResponse.json(snapshot, { status: 200, headers: NO_STORE });
  } catch (error) {
    console.error("[GET /api/studio] Failed:", error);
    return NextResponse.json(
      { error: "Failed to load studio state from server." },
      { status: 500, headers: NO_STORE }
    );
  }
}
