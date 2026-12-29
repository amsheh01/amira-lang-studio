import { computePathwayState } from "./pathway-stages";
import {
  DELF_SKILLS,
  SKILLS,
  type CefrLevel,
  type DailyMission,
  type DailySessionDoc,
  type DelfScores,
  type DelfSkillKey,
  type LanguageDoc,
  type MockTestDoc,
  type PathwayMilestoneDoc,
  type ResourceDoc,
  type Skill,
  type SkillTrend,
  type StudioSnapshot,
} from "./types";

const LEVEL_ORDER: Record<CefrLevel, number> = {
  A2: 0,
  B1: 1,
  B2: 2,
};

const DELF_SKILL_META: Record<
  DelfSkillKey,
  { label: string; frenchLabel: string; skill: Skill }
> = {
  listening: {
    label: "Listening",
    frenchLabel: "Compréhension de l'oral",
    skill: "Listening",
  },
  reading: {
    label: "Reading",
    frenchLabel: "Compréhension des écrits",
    skill: "Reading",
  },
  writing: {
    label: "Writing",
    frenchLabel: "Production écrite",
    skill: "Writing",
  },
  speaking: {
    label: "Speaking",
    frenchLabel: "Production orale",
    skill: "Speaking",
  },
};

export function getTodayIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

function addDaysIso(isoDate: string, delta: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return dt.toISOString().slice(0, 10);
}

export function sortSessionsDesc(sessions: DailySessionDoc[]): DailySessionDoc[] {
  return [...sessions].sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.completedAt.localeCompare(a.completedAt);
  });
}

export function sortMockTestsDesc(tests: MockTestDoc[]): MockTestDoc[] {
  return [...tests].sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function calculateStreak(
  sessions: DailySessionDoc[],
  todayIso: string
): number {
  const days = new Set(sessions.map((s) => s.date.slice(0, 10)).filter(Boolean));
  if (days.size === 0) return 0;

  let cursor = days.has(todayIso) ? todayIso : addDaysIso(todayIso, -1);
  if (!days.has(cursor)) return 0;

  let streak = 0;
  while (days.has(cursor)) {
    streak += 1;
    cursor = addDaysIso(cursor, -1);
  }
  return streak;
}

export function deriveWeakAreasFromScores(scores: DelfScores): Skill[] {
  const entries = (Object.keys(scores) as DelfSkillKey[]).map((key) => ({
    key,
    score: scores[key],
    skill: DELF_SKILL_META[key].skill,
  }));

  entries.sort((a, b) => a.score - b.score);

  const weak = entries.filter((e) => e.score < 16).map((e) => e.skill);
  if (weak.length > 0) {
    return weak.slice(0, 2);
  }
  // Always return the 2 lowest skills for targeted improvement
  return entries.slice(0, 2).map((e) => e.skill);
}

export function computeSkillTrends(mockTests: MockTestDoc[]): SkillTrend[] {
  const ascending = [...sortMockTestsDesc(mockTests)].reverse();

  return DELF_SKILLS.map((skillKey) => {
    const meta = DELF_SKILL_META[skillKey];
    const history = ascending.map((test) => ({
      date: test.date,
      testName: test.testName,
      level: test.level,
      score: test.scores[skillKey],
    }));

    const latest = history.length > 0 ? history[history.length - 1].score : null;
    const previous = history.length > 1 ? history[history.length - 2].score : null;
    const delta =
      latest !== null && previous !== null
        ? Number((latest - previous).toFixed(1))
        : null;

    const trend: "up" | "down" | "flat" =
      delta === null || delta === 0 ? "flat" : delta > 0 ? "up" : "down";

    return {
      skill: skillKey,
      label: meta.label,
      frenchLabel: meta.frenchLabel,
      latestScore: latest,
      previousScore: previous,
      delta,
      trend,
      history,
    };
  });
}

export function evaluatePathwayMilestones(params: {
  milestones: PathwayMilestoneDoc[];
  sessions: DailySessionDoc[];
  mockTests: MockTestDoc[];
  nowIso?: string;
}): {
  milestones: PathwayMilestoneDoc[];
  changedUpdates: Array<{ id: string; completed: boolean; completedAt: string | null }>;
  newlyUnlockedTitles: string[];
} {
  const nowIso = params.nowIso ?? new Date().toISOString();
  const totalSessions = params.sessions.length;

  const skillCounts = new Map<Skill, number>();
  const quizScores: number[] = [];
  const skillQuizScores = new Map<Skill, number[]>();

  for (const s of params.sessions) {
    skillCounts.set(s.skill, (skillCounts.get(s.skill) ?? 0) + 1);
    if (typeof s.quizScore === "number") {
      quizScores.push(s.quizScore);
      const list = skillQuizScores.get(s.skill) ?? [];
      list.push(s.quizScore);
      skillQuizScores.set(s.skill, list);
    }
  }

  const bestQuizOverall =
    quizScores.length > 0 ? Math.max(...quizScores) : 0;

  const bestDelfSkillScore = (key: DelfSkillKey): number => {
    if (params.mockTests.length === 0) return 0;
    return Math.max(...params.mockTests.map((t) => t.scores[key]));
  };

  const bestMockTotalForLevel = (level?: CefrLevel): number => {
    const filtered = level
      ? params.mockTests.filter((t) => LEVEL_ORDER[t.level] >= LEVEL_ORDER[level])
      : params.mockTests;
    if (filtered.length === 0) return 0;
    return Math.max(...filtered.map((t) => t.totalScore));
  };

  const changedUpdates: Array<{
    id: string;
    completed: boolean;
    completedAt: string | null;
  }> = [];
  const newlyUnlockedTitles: string[] = [];

  const updated = params.milestones.map((milestone) => {
    const c = milestone.criteria;
    let satisfied = false;

    // Evaluate criteria:
    // If both delfSkill AND skill sessions are provided with no minCompletedSessions/minQuizScore,
    // treat as OR for B1 milestones (either exam evidence or practice volume) except B2 strict combos.
    const hasSkillReq = Boolean(c.skill && c.minSkillSessions);
    const hasQuizReq = typeof c.minQuizScore === "number";
    const hasDelfSkillReq = Boolean(c.delfSkill && typeof c.minDelfSkillScore === "number");
    const hasMockTotalReq = typeof c.minMockTotalScore === "number";
    const hasTotalSessionsReq = typeof c.minCompletedSessions === "number";

    const skillMet = hasSkillReq
      ? (skillCounts.get(c.skill!) ?? 0) >= c.minSkillSessions!
      : true;

    const skillScores = c.skill ? (skillQuizScores.get(c.skill) ?? []) : [];
    const relevantBestQuiz =
      skillScores.length > 0 ? Math.max(...skillScores) : bestQuizOverall;
    const quizMet = hasQuizReq ? relevantBestQuiz >= c.minQuizScore! : true;

    const delfSkillMet = hasDelfSkillReq
      ? bestDelfSkillScore(c.delfSkill!) >= c.minDelfSkillScore!
      : true;

    const mockTotalMet = hasMockTotalReq
      ? bestMockTotalForLevel(c.mockLevel) >= c.minMockTotalScore!
      : true;

    const totalSessionsMet = hasTotalSessionsReq
      ? totalSessions >= c.minCompletedSessions!
      : true;

    if (milestone.level === "B1" && hasSkillReq && hasDelfSkillReq && !hasQuizReq) {
      satisfied = skillMet || delfSkillMet;
    } else {
      satisfied =
        skillMet && quizMet && delfSkillMet && mockTotalMet && totalSessionsMet;
    }

    const nextCompleted = milestone.completed || satisfied;
    if (nextCompleted !== milestone.completed) {
      const completedAt = nextCompleted ? nowIso : null;
      changedUpdates.push({
        id: milestone.id,
        completed: nextCompleted,
        completedAt,
      });
      if (nextCompleted) {
        newlyUnlockedTitles.push(`${milestone.level}: ${milestone.title}`);
      }
      return {
        ...milestone,
        completed: nextCompleted,
        completedAt,
      };
    }

    return milestone;
  });

  return {
    milestones: updated,
    changedUpdates,
    newlyUnlockedTitles,
  };
}

export function selectStudioDailyMission(params: {
  activeLanguage: LanguageDoc;
  resources: ResourceDoc[];
  sessions: DailySessionDoc[];
  mockTests: MockTestDoc[];
  unlockedLevels?: CefrLevel[];
}): {
  mission: DailyMission | null;
  recentSkills: Skill[];
  weakAreas: Skill[];
} {
  const orderedSessions = sortSessionsDesc(params.sessions);
  const orderedMocks = sortMockTestsDesc(params.mockTests);
  const latestMock = orderedMocks[0] ?? null;
  const weakAreas: Skill[] = latestMock?.weakAreas ?? ["Writing", "Listening"];
  const weakSet = new Set<Skill>(weakAreas);

  const last3 = orderedSessions.slice(0, 3);
  const lastSession = last3[0] ?? null;
  const lastSkill = lastSession?.skill ?? null;
  const lastResourceId = lastSession?.resourceId ?? null;

  const skillRecency = new Map<Skill, number>();
  const recentSkills: Skill[] = [];
  last3.forEach((sess, idx) => {
    if (!skillRecency.has(sess.skill)) {
      skillRecency.set(sess.skill, idx);
      recentSkills.push(sess.skill);
    }
  });

  const unlockedSet = new Set<CefrLevel>(
    params.unlockedLevels && params.unlockedLevels.length > 0
      ? params.unlockedLevels
      : ["A2", "B1"]
  );
  const currentLvl =
    params.unlockedLevels && params.unlockedLevels.length > 0
      ? params.unlockedLevels[params.unlockedLevels.length - 1]
      : (params.activeLanguage.currentLevel ?? "A2");

  // Strictly block any resource above the user's unlocked CEFR cap (never show B2 while B2 is locked).
  // When only A2 is unlocked, allow A2 resources first (falling back to B1 bridge books only if needed, never B2).
  let eligibleResources = params.resources.filter(
    (res) => res.status !== "completed" && unlockedSet.has(res.level)
  );
  if (eligibleResources.length < 2 && !unlockedSet.has("B2")) {
    eligibleResources = params.resources.filter(
      (res) => res.status !== "completed" && res.level !== "B2"
    );
  }

  if (eligibleResources.length === 0) {
    return { mission: null, recentSkills, weakAreas };
  }

  const resourcesBySkill = new Map<Skill, ResourceDoc[]>();
  for (const res of eligibleResources) {
    for (const sk of res.skills) {
      const list = resourcesBySkill.get(sk) ?? [];
      list.push(res);
      resourcesBySkill.set(sk, list);
    }
  }

  const candidateSkills = SKILLS.filter((sk) => resourcesBySkill.has(sk));
  const anchorIdx = lastSkill ? SKILLS.indexOf(lastSkill) : -1;

  const rotationDistance = (sk: Skill): number => {
    const idx = SKILLS.indexOf(sk);
    if (anchorIdx === -1) return idx;
    const diff = (idx - anchorIdx + SKILLS.length) % SKILLS.length;
    return diff === 0 ? SKILLS.length : diff;
  };

  const rankedSkills = [...candidateSkills].sort((a, b) => {
    const tier = (sk: Skill): number => {
      const isBackToBack = sk === lastSkill;
      const recency = skillRecency.get(sk);
      const isWeak = weakSet.has(sk);
      if (isBackToBack) return 5;
      if (isWeak && recency === undefined) return 1;
      if (isWeak && recency !== undefined) return 2;
      if (!isWeak && recency === undefined) return 3;
      return 4;
    };

    const diff = tier(a) - tier(b);
    if (diff !== 0) return diff;

    const recA = skillRecency.get(a) ?? 99;
    const recB = skillRecency.get(b) ?? 99;
    if (recA !== recB) return recB - recA;

    return rotationDistance(a) - rotationDistance(b);
  });

  const targetSkill = rankedSkills[0];
  const isWeakAreaPriority = weakSet.has(targetSkill);

  const trackRank: Record<ResourceDoc["track"], number> = {
    "Core Track": 0,
    "Exam Prep": 1,
    "Skill Support": 2,
    "Authentic Media": 3,
  };

  const matching = resourcesBySkill.get(targetSkill) ?? eligibleResources;
  const rankedResources = [...matching].sort((a, b) => {
    const aWasLast = a.id === lastResourceId ? 1 : 0;
    const bWasLast = b.id === lastResourceId ? 1 : 0;
    if (aWasLast !== bWasLast) return aWasLast - bWasLast;

    const aExactLevel = a.level === currentLvl ? 0 : 1;
    const bExactLevel = b.level === currentLvl ? 0 : 1;
    if (aExactLevel !== bExactLevel) return aExactLevel - bExactLevel;

    const aInProg = a.status === "in_progress" ? 0 : 1;
    const bInProg = b.status === "in_progress" ? 0 : 1;
    if (aInProg !== bInProg) return aInProg - bInProg;

    if (isWeakAreaPriority) {
      const aExam = a.track === "Exam Prep" || a.track === "Authentic Media" ? 0 : 1;
      const bExam = b.track === "Exam Prep" || b.track === "Authentic Media" ? 0 : 1;
      if (aExam !== bExam) return aExam - bExam;
    }

    return trackRank[a.track] - trackRank[b.track];
  });

  const chosen = rankedResources[0];

  let reason: string;
  if (isWeakAreaPriority && latestMock) {
    reason = lastSkill && lastSkill !== targetSkill
      ? `Targeted ${targetSkill} from weak areas in ${latestMock.testName}, rotating smoothly off ${lastSkill}.`
      : `Targeted ${targetSkill} from weak areas in ${latestMock.testName}.`;
  } else if (recentSkills.length > 0) {
    reason = `Auto-rotated to ${targetSkill} (${chosen.track}) within your unlocked ${currentLvl} pathway.`;
  } else {
    reason = `Selected ${chosen.track} focus on ${targetSkill} for your ${currentLvl} stage.`;
  }

  return {
    mission: {
      resourceId: chosen.id,
      resourceTitle: chosen.title,
      subtitle: chosen.subtitle,
      track: chosen.track,
      level: chosen.level,
      currentUnit: chosen.currentUnit,
      targetSkill,
      suggestedDurationMin: chosen.suggestedDurationMin,
      notebookLmUrl: chosen.notebookLmUrl,
      resourceUrl: chosen.resourceUrl,
      reason,
      isWeakAreaPriority,
    },
    recentSkills,
    weakAreas,
  };
}

import type {
  B1ReadinessCheck,
  B1ReadinessSummary,
  UnitProgressDoc,
} from "./interactive-lessons";

export function computeB1ReadinessSummary(params: {
  pathwayStages: ReturnType<typeof computePathwayState>["stages"];
  unitProgress: UnitProgressDoc[];
  mockTests: MockTestDoc[];
}): B1ReadinessSummary {
  const b1EditoStages = params.pathwayStages.filter(
    (s) => s.chapter === "B1" && s.kind === "quiz"
  );
  const editoCleared = b1EditoStages.filter(
    (s) => s.status === "completed"
  ).length;

  const b1UnitDocs = params.unitProgress.filter((u) => u.level === "B1");
  const readingPassed = b1UnitDocs.filter(
    (u) => u.stations.reading?.completed && (u.stations.reading?.score ?? 0) >= 65
  ).length;
  const listeningPassed = b1UnitDocs.filter(
    (u) =>
      u.stations.listening?.completed && (u.stations.listening?.score ?? 0) >= 65
  ).length;
  const writingPassed = b1UnitDocs.filter(
    (u) =>
      u.stations.writing?.completed &&
      ((u.stations.writing?.rawOutOf25 ?? 0) >= 14 ||
        (u.stations.writing?.score ?? 0) >= 56)
  ).length;
  const speakingPassed = b1UnitDocs.filter(
    (u) =>
      u.stations.speaking?.completed &&
      ((u.stations.speaking?.rawOutOf25 ?? 0) >= 14 ||
        (u.stations.speaking?.score ?? 0) >= 56)
  ).length;

  const b1Mocks = params.mockTests.filter(
    (m) => m.level === "B1" || m.level === "B2"
  );
  const bestPassedB1Mock = b1Mocks.find(
    (m) =>
      m.totalScore >= 50 &&
      m.scores.listening >= 5 &&
      m.scores.reading >= 5 &&
      m.scores.writing >= 5 &&
      m.scores.speaking >= 5
  );
  const bestB1MockScore =
    b1Mocks.length > 0 ? Math.max(...b1Mocks.map((m) => m.totalScore)) : 0;

  const checks: B1ReadinessCheck[] = [
    {
      id: "edito-b1-units",
      label: "Édito B1 Core Curriculum",
      detail: "Clear all 12 Édito B1 units (≥ 75%)",
      current: editoCleared,
      target: Math.max(12, b1EditoStages.length),
      completed:
        b1EditoStages.length > 0 && editoCleared >= b1EditoStages.length,
    },
    {
      id: "b1-reading",
      label: "Interactive Reading Tests (CE)",
      detail: "Pass 4 B1 Reading labs (Vrai/Faux + MCQ)",
      current: Math.min(4, readingPassed),
      target: 4,
      completed: readingPassed >= 4,
    },
    {
      id: "b1-listening",
      label: "Interactive Listening Labs (CO)",
      detail: "Pass 4 B1 Listening audio comprehensions",
      current: Math.min(4, listeningPassed),
      target: 4,
      completed: listeningPassed >= 4,
    },
    {
      id: "b1-writing",
      label: "DELF B1 Writing Workshops (PE)",
      detail: "Score ≥ 14/25 on 4 B1 writing tasks",
      current: Math.min(4, writingPassed),
      target: 4,
      completed: writingPassed >= 4,
    },
    {
      id: "b1-speaking",
      label: "DELF B1 Speaking Roleplays (PO)",
      detail: "Complete 4 interactive B1 speaking roleplays",
      current: Math.min(4, speakingPassed),
      target: 4,
      completed: speakingPassed >= 4,
    },
    {
      id: "b1-mock-exam",
      label: "Official DELF B1 Mock Exam",
      detail: "Pass full on-site DELF B1 exam (≥ 50/100, ≥ 5/25 each)",
      current: bestB1MockScore,
      target: 50,
      completed: Boolean(bestPassedB1Mock),
    },
  ];

  const totalRatio = checks.reduce(
    (sum, c) => sum + Math.min(1, c.target > 0 ? c.current / c.target : 0),
    0
  );
  const overallPercent = Math.round((totalRatio / checks.length) * 100);
  const readyForOfficialB1 = checks.every((c) => c.completed);

  return {
    overallPercent,
    readyForOfficialB1,
    checks,
  };
}

export function buildStudioSnapshot(params: {
  storageMode: "firestore" | "preview";
  languages: LanguageDoc[];
  resources: ResourceDoc[];
  dailySessions: DailySessionDoc[];
  mockTests: MockTestDoc[];
  milestones: PathwayMilestoneDoc[];
  unitProgress?: UnitProgressDoc[];
  todayIso?: string;
}): {
  snapshot: StudioSnapshot;
  milestoneUpdates: Array<{ id: string; completed: boolean; completedAt: string | null }>;
} {
  const todayIso = params.todayIso ?? getTodayIso();
  const baseActiveLang =
    params.languages.find((l) => l.status === "active") ?? params.languages[0];

  const orderedSessions = sortSessionsDesc(params.dailySessions);
  const orderedMocks = sortMockTestsDesc(params.mockTests);
  const unitProgressList = params.unitProgress ?? [];

  const pathway = computePathwayState({
    sessions: orderedSessions,
    mockTests: orderedMocks,
  });

  const activeLanguage: LanguageDoc = {
    ...baseActiveLang,
    currentLevel: pathway.currentLevel,
  };

  const { milestones, changedUpdates, newlyUnlockedTitles } =
    evaluatePathwayMilestones({
      milestones: params.milestones,
      sessions: orderedSessions,
      mockTests: orderedMocks,
    });

  const { mission, recentSkills, weakAreas } = selectStudioDailyMission({
    activeLanguage,
    resources: params.resources,
    sessions: orderedSessions,
    mockTests: orderedMocks,
    unlockedLevels: pathway.unlockedLevels,
  });

  const quizValues = orderedSessions
    .map((s) => s.quizScore)
    .filter((v): v is number => typeof v === "number");
  const averageQuizScore =
    quizValues.length > 0
      ? Math.round(quizValues.reduce((sum, v) => sum + v, 0) / quizValues.length)
      : null;

  const unitProgressByStage: Record<string, UnitProgressDoc> = {};
  for (const doc of unitProgressList) {
    unitProgressByStage[doc.stageId] = doc;
  }

  const b1Readiness = computeB1ReadinessSummary({
    pathwayStages: pathway.stages,
    unitProgress: unitProgressList,
    mockTests: orderedMocks,
  });

  const snapshot: StudioSnapshot = {
    storageMode: params.storageMode,
    date: todayIso,
    languages: params.languages.map((l) =>
      l.id === activeLanguage.id ? activeLanguage : l
    ),
    activeLanguage,
    mission,
    resources: params.resources,
    recentSessions: orderedSessions.slice(0, 8),
    streak: calculateStreak(orderedSessions, todayIso),
    completedCount: orderedSessions.length,
    completedTodayCount: orderedSessions.filter((s) => s.date === todayIso).length,
    averageQuizScore,
    recentSkills,
    weakAreas,
    mockTests: orderedMocks,
    skillTrends: computeSkillTrends(orderedMocks),
    milestones,
    pathway,
    unitProgress: unitProgressByStage,
    b1Readiness,
    newlyUnlockedMilestones:
      newlyUnlockedTitles.length > 0 ? newlyUnlockedTitles : undefined,
  };

  return { snapshot, milestoneUpdates: changedUpdates };
}
