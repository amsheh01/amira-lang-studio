"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Loader2,
  Mic,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import { DRIVE_BOOKS } from "@/lib/interactive-lessons";
import {
  checkTypedAnswer,
  evaluateProduction,
  type LessonChoiceItem,
  type LessonStep,
  type LessonTypedItem,
  type MicroLesson,
  type ProductionCheck,
  type TypedAnswerVerdict,
} from "@/lib/lesson-plans";
import type { StudioSnapshot } from "@/lib/types";

const FRENCH_ACCENTS = ["é", "è", "ê", "à", "â", "ç", "ù", "û", "ô", "î", "ï", "œ"];

const STEP_LABELS: Record<LessonStep["type"], string> = {
  warmup: "Mise en route",
  document: "Découverte",
  comprehension: "Compréhension",
  concept: "Conceptualisation",
  vocabulary: "Vocabulaire",
  phonetics: "Phonétique",
  practice: "Pratique guidée",
  production: "Production",
  recap: "Bilan",
};

interface SpeechRecognitionInstanceLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognition(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function speakFrench(text: string, rate: number, onEnd?: () => void): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "fr-FR";
  u.rate = rate;
  const fr = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith("fr"));
  if (fr) u.voice = fr;
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
  return true;
}

function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

/** Splits text into plain/highlighted segments for the given substrings. */
function highlightSegments(text: string, highlights: string[]): Array<{ text: string; hl: boolean }> {
  const ranges: Array<[number, number]> = [];
  for (const h of highlights) {
    if (!h) continue;
    let from = 0;
    const lowerText = text.toLowerCase();
    const lowerH = h.toLowerCase();
    while (true) {
      const idx = lowerText.indexOf(lowerH, from);
      if (idx < 0) break;
      ranges.push([idx, idx + h.length]);
      from = idx + h.length;
    }
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push([r[0], r[1]]);
  }
  const out: Array<{ text: string; hl: boolean }> = [];
  let cursor = 0;
  for (const [s, e] of merged) {
    if (s > cursor) out.push({ text: text.slice(cursor, s), hl: false });
    out.push({ text: text.slice(s, e), hl: true });
    cursor = e;
  }
  if (cursor < text.length) out.push({ text: text.slice(cursor), hl: false });
  return out;
}

function Highlighted({ text, highlights }: { text: string; highlights: string[] }) {
  return (
    <>
      {highlightSegments(text, highlights).map((seg, i) =>
        seg.hl ? (
          <mark key={i} className="bg-[#E091A6]/22 text-[#F5EFF2] rounded px-0.5 border-b border-[#E091A6]">
            {seg.text}
          </mark>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </>
  );
}

function wordOverlapPercent(target: string, said: string): number {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .replace(/[|.,!?;:«»"]/g, " ")
      .replace(/[’]/g, "'")
      .split(/\s+/)
      .filter(Boolean);
  const t = norm(target);
  const s = new Set(norm(said));
  if (t.length === 0) return 0;
  return Math.round((t.filter((w) => s.has(w)).length / t.length) * 100);
}

// ============================ Sub-components ============================

function HintButton({ hint }: { hint?: string }) {
  const [open, setOpen] = useState(false);
  if (!hint) return null;
  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A882DD] hover:text-[#E091A6] cursor-pointer"
      >
        <Lightbulb className="w-3.5 h-3.5" /> Indice
      </button>
      {open && <p className="mt-1 text-xs text-[#F5EFF2]/70 italic">💡 {hint}</p>}
    </div>
  );
}

function ChoiceQuestion({
  item,
  selected,
  onSelect,
}: {
  item: LessonChoiceItem;
  selected: number | undefined;
  onSelect: (idx: number) => void;
}) {
  const answered = selected !== undefined;
  return (
    <div className="rounded-xl bg-[#14101A]/70 border border-[#F5EFF2]/10 p-4">
      <p className="text-sm font-medium text-[#F5EFF2] mb-3">{item.prompt}</p>
      <div className="grid gap-2">
        {item.options.map((opt, i) => {
          const isCorrect = i === item.correctIndex;
          const isPicked = selected === i;
          const style = !answered
            ? "border-[#F5EFF2]/12 hover:border-[#A882DD]/60 bg-[#1E1726]"
            : isCorrect
              ? "border-emerald-400/70 bg-emerald-400/10"
              : isPicked
                ? "border-rose-400/70 bg-rose-400/10"
                : "border-[#F5EFF2]/8 bg-[#1E1726] opacity-60";
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => onSelect(i)}
              className={`text-left text-sm px-3.5 py-2.5 rounded-lg border transition-colors ${style} ${answered ? "" : "cursor-pointer"}`}
            >
              <span className="inline-flex items-center gap-2 text-[#F5EFF2]/90">
                {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />}
                {answered && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-rose-300 shrink-0" />}
                {opt}
              </span>
            </button>
          );
        })}
      </div>
      {!answered && <HintButton hint={item.hint} />}
      {answered && (
        <p className={`mt-3 text-xs leading-relaxed ${selected === item.correctIndex ? "text-emerald-200/90" : "text-rose-200/90"}`}>
          {selected === item.correctIndex ? "✓ Bravo ! " : "✗ Pas tout à fait. "}
          <span className="text-[#F5EFF2]/75">{item.explanation}</span>
        </p>
      )}
    </div>
  );
}

function AccentBar({ onInsert }: { onInsert: (c: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1">
      {FRENCH_ACCENTS.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onInsert(c)}
          className="w-7 h-7 rounded-md bg-[#271F32] border border-[#A882DD]/25 text-xs text-[#F5EFF2] hover:border-[#E091A6] cursor-pointer"
        >
          {c}
        </button>
      ))}
    </div>
  );
}

function TypedQuestion({
  item,
  verdict,
  value,
  setValue,
  onChecked,
}: {
  item: LessonTypedItem;
  verdict: TypedAnswerVerdict | undefined;
  value: string;
  setValue: (updater: (prev: string) => string) => void;
  onChecked: (v: TypedAnswerVerdict) => void;
}) {
  const answered = verdict !== undefined;
  const parts = item.sentence.split("____");
  return (
    <div className="rounded-xl bg-[#14101A]/70 border border-[#F5EFF2]/10 p-4">
      <p className="text-[11px] uppercase tracking-wider text-[#A882DD] mb-1">{item.prompt}</p>
      <p className="text-sm text-[#F5EFF2] mb-3 leading-relaxed">
        {parts.length > 1 ? (
          <>
            {parts[0]}
            <span className="inline-block min-w-16 border-b-2 border-dashed border-[#E091A6] text-[#E091A6] px-1 text-center">
              {answered ? value || "…" : "?"}
            </span>
            {parts.slice(1).join("____")}
          </>
        ) : (
          <span className="italic">{item.sentence}</span>
        )}
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          value={value}
          disabled={answered}
          onChange={(e) => {
            const next = e.target.value;
            setValue(() => next);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && value.trim() && !answered) onChecked(checkTypedAnswer(item, value));
          }}
          placeholder="Votre réponse…"
          className="flex-1 h-10 rounded-lg bg-[#1E1726] border border-[#F5EFF2]/15 px-3 text-sm text-[#F5EFF2] placeholder:text-[#F5EFF2]/30 focus:outline-none focus:border-[#A882DD]"
        />
        <button
          type="button"
          disabled={answered || !value.trim()}
          onClick={() => onChecked(checkTypedAnswer(item, value))}
          className="h-10 px-4 rounded-lg bg-[#A882DD] hover:bg-[#B693E4] disabled:opacity-40 text-[#14101A] text-sm font-semibold cursor-pointer"
        >
          Vérifier
        </button>
      </div>
      {!answered && (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <AccentBar onInsert={(c) => setValue((v) => v + c)} />
          <HintButton hint={item.hint} />
        </div>
      )}
      {answered && (
        <div className="mt-3 text-xs leading-relaxed">
          {verdict === "correct" && <p className="text-emerald-200/90">✓ Parfait !</p>}
          {verdict === "accent" && <p className="text-amber-200/90">≈ Presque parfait : attention aux accents !</p>}
          {verdict === "wrong" && (
            <p className="text-rose-200/90">
              ✗ Réponse attendue : <strong className="text-[#F5EFF2]">{item.acceptedAnswers[0]}</strong>
            </p>
          )}
          <p className="text-[#F5EFF2]/70 mt-1">{item.explanation}</p>
        </div>
      )}
    </div>
  );
}

// ============================ Main player ============================

interface LessonPlayerProps {
  lesson: MicroLesson;
  unitTitle: string;
  totalLessons: number;
  onClose: () => void;
  onCompleted: (snapshot: StudioSnapshot | null, message: string) => void;
}

export default function LessonPlayer({
  lesson,
  unitTitle,
  totalLessons,
  onClose,
  onCompleted,
}: LessonPlayerProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [choiceAnswers, setChoiceAnswers] = useState<Record<string, number>>({});
  const [typedVerdicts, setTypedVerdicts] = useState<Record<string, TypedAnswerVerdict>>({});
  const [typedValues, setTypedValues] = useState<Record<string, string>>({});
  const [revealedGlossary, setRevealedGlossary] = useState<Record<string, boolean>>({});
  const [speechRate, setSpeechRate] = useState(0.85);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [productionText, setProductionText] = useState("");
  const [productionCheck, setProductionCheck] = useState<ProductionCheck | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [recordingKey, setRecordingKey] = useState<string | null>(null);
  const [repeatScores, setRepeatScores] = useState<Record<string, { said: string; pct: number }>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
      recognitionRef.current?.stop();
    };
  }, []);

  const step = lesson.steps[stepIdx];
  const isLast = stepIdx === lesson.steps.length - 1;

  // ---------- scoring ----------
  const gradedChoiceItems: LessonChoiceItem[] = [];
  const gradedTypedItems: LessonTypedItem[] = [];
  for (const s of lesson.steps) {
    if (s.type === "comprehension") gradedChoiceItems.push(...s.items);
    if (s.type === "concept") gradedChoiceItems.push(s.reflect);
    if (s.type === "practice") {
      for (const lvl of s.levels) {
        gradedChoiceItems.push(...(lvl.choice ?? []));
        gradedTypedItems.push(...(lvl.typed ?? []));
      }
    }
  }
  const totalItems = gradedChoiceItems.length + gradedTypedItems.length;
  const correctItems =
    gradedChoiceItems.filter((i) => choiceAnswers[i.id] === i.correctIndex).length +
    gradedTypedItems.filter((i) => typedVerdicts[i.id] === "correct" || typedVerdicts[i.id] === "accent").length;
  const itemsPercent = totalItems ? Math.round((correctItems / totalItems) * 100) : 100;
  const finalScore = productionCheck
    ? Math.round(itemsPercent * 0.7 + productionCheck.scorePercent * 0.3)
    : itemsPercent;

  // ---------- step completion gate ----------
  function stepReady(s: LessonStep): boolean {
    switch (s.type) {
      case "comprehension":
        return s.items.every((i) => choiceAnswers[i.id] !== undefined);
      case "concept":
        return choiceAnswers[s.reflect.id] !== undefined;
      case "practice":
        return s.levels.every(
          (lvl) =>
            (lvl.choice ?? []).every((i) => choiceAnswers[i.id] !== undefined) &&
            (lvl.typed ?? []).every((i) => typedVerdicts[i.id] !== undefined)
        );
      case "production":
        return productionCheck !== null;
      default:
        return true;
    }
  }

  function goTo(idx: number) {
    stopSpeaking();
    recognitionRef.current?.stop();
    setPlayingKey(null);
    setRecordingKey(null);
    setNotice(null);
    setStepIdx(idx);
    if (typeof window !== "undefined") {
      document.getElementById("lesson-player-top")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function play(key: string, text: string) {
    if (playingKey === key) {
      stopSpeaking();
      setPlayingKey(null);
      return;
    }
    const ok = speakFrench(text, speechRate, () => setPlayingKey(null));
    if (!ok) {
      setNotice("La synthèse vocale n'est pas disponible dans ce navigateur : lisez la transcription.");
      setShowTranscript(true);
      return;
    }
    setPlayingKey(key);
  }

  function startRecognition(key: string, onText: (t: string) => void) {
    if (recordingKey === key) {
      recognitionRef.current?.stop();
      setRecordingKey(null);
      return;
    }
    const Rec = getSpeechRecognition();
    if (!Rec) {
      setNotice("Le micro n'est pas disponible dans ce navigateur : écrivez votre réponse.");
      return;
    }
    recognitionRef.current?.stop();
    const rec = new Rec();
    rec.lang = "fr-FR";
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (event) => {
      let combined = "";
      for (let i = 0; i < event.results.length; i++) combined += `${event.results[i][0].transcript} `;
      onText(combined.trim());
    };
    rec.onerror = () => setRecordingKey(null);
    rec.onend = () => setRecordingKey(null);
    recognitionRef.current = rec;
    rec.start();
    setRecordingKey(key);
  }

  async function finishLesson() {
    if (saving) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/lessons/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: lesson.id, languageId: "fr", score: finalScore }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Impossible d'enregistrer la leçon.");
        return;
      }
      onCompleted(
        data.snapshot ?? null,
        `Leçon ${lesson.order} terminée (${finalScore} %) — enregistrée !`
      );
    } catch {
      setError("Erreur réseau pendant l'enregistrement.");
    } finally {
      setSaving(false);
    }
  }

  // ============================ step renderers ============================

  function renderStep(s: LessonStep) {
    switch (s.type) {
      case "warmup":
        return (
          <div className="space-y-5">
            <div className="text-5xl">{s.emoji}</div>
            <p className="text-base text-[#F5EFF2]/85 leading-relaxed">{s.intro}</p>
            <div className="space-y-2.5">
              {s.questions.map((q, i) => (
                <div key={i} className="flex gap-3 items-start rounded-xl bg-[#14101A]/70 border border-[#F5EFF2]/10 p-3.5">
                  <span className="w-6 h-6 rounded-full bg-[#A882DD]/20 text-[#E091A6] text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-sm text-[#F5EFF2]/90">{q}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#F5EFF2]/50">Réfléchissez (ou répondez à voix haute) avant de continuer.</p>
            <div className="flex flex-wrap gap-2">
              {s.keywords.map((k) => (
                <span key={k} className="px-2.5 py-1 rounded-full text-xs bg-[#E091A6]/12 border border-[#E091A6]/35 text-[#E091A6]">
                  {k}
                </span>
              ))}
            </div>
          </div>
        );

      case "document": {
        const fullText = s.kind === "écoute"
          ? (s.dialogue ?? []).map((l) => l.text).join(" ")
          : (s.paragraphs ?? []).join(" ");
        const visible = s.kind === "lecture" || showTranscript;
        return (
          <div className="space-y-5">
            <p className="text-[11px] text-[#F5EFF2]/50 italic">{s.source}</p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => play("doc", fullText)}
                className="h-9 px-4 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] text-[#14101A] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {playingKey === "doc" ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                {playingKey === "doc" ? "Arrêter" : s.kind === "écoute" ? "Écouter le document" : "Écouter le texte"}
              </button>
              {[0.7, 0.85, 1].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSpeechRate(r)}
                  className={`h-9 px-3 rounded-xl text-xs border cursor-pointer ${speechRate === r ? "bg-[#A882DD]/25 border-[#A882DD] text-[#F5EFF2]" : "border-[#F5EFF2]/12 text-[#F5EFF2]/60"}`}
                >
                  {r}×
                </button>
              ))}
              {s.kind === "écoute" && (
                <button
                  type="button"
                  onClick={() => setShowTranscript((v) => !v)}
                  className="h-9 px-3 rounded-xl text-xs border border-[#F5EFF2]/12 text-[#F5EFF2]/70 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {showTranscript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showTranscript ? "Cacher la transcription" : "Voir la transcription"}
                </button>
              )}
            </div>
            {s.kind === "écoute" && !showTranscript && (
              <p className="text-xs text-[#F5EFF2]/55">
                Conseil : écoutez une première fois sans lire, puis une deuxième fois avec la transcription. Les structures importantes sont surlignées.
              </p>
            )}
            {visible && (
              <div className="rounded-xl bg-[#F5EFF2]/[0.04] border border-[#F5EFF2]/10 p-5 space-y-3.5 font-editorial">
                {s.kind === "lecture"
                  ? (s.paragraphs ?? []).map((p, i) => (
                      <p key={i} className="text-[15px] text-[#F5EFF2]/90 leading-relaxed">
                        <Highlighted text={p} highlights={s.highlights} />
                      </p>
                    ))
                  : (s.dialogue ?? []).map((l, i) => (
                      <p key={i} className="text-[15px] text-[#F5EFF2]/90 leading-relaxed">
                        <button
                          type="button"
                          onClick={() => play(`line-${i}`, l.text)}
                          className="mr-1.5 text-[#E091A6] align-middle cursor-pointer"
                          aria-label="Écouter la réplique"
                        >
                          <Volume2 className="w-3.5 h-3.5 inline" />
                        </button>
                        <strong className="text-[#A882DD] font-sans text-xs uppercase tracking-wide mr-1.5">{l.speaker} :</strong>
                        <Highlighted text={l.text} highlights={s.highlights} />
                      </p>
                    ))}
              </div>
            )}
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#F5EFF2]/50 mb-2">Mots utiles · touchez pour voir la définition</p>
              <div className="flex flex-wrap gap-2">
                {s.glossary.map((g) => (
                  <button
                    key={g.term}
                    type="button"
                    onClick={() => setRevealedGlossary((prev) => ({ ...prev, [g.term]: !prev[g.term] }))}
                    className="text-left px-3 py-1.5 rounded-lg bg-[#271F32] border border-[#A882DD]/30 text-xs text-[#F5EFF2] cursor-pointer max-w-full"
                  >
                    <strong className="text-[#E091A6]">{g.term}</strong>
                    {revealedGlossary[g.term] && <span className="text-[#F5EFF2]/75"> — {g.definitionFr}</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case "comprehension":
        return (
          <div className="space-y-3.5">
            {s.items.map((item) => (
              <ChoiceQuestion
                key={item.id}
                item={item}
                selected={choiceAnswers[item.id]}
                onSelect={(idx) => setChoiceAnswers((prev) => ({ ...prev, [item.id]: idx }))}
              />
            ))}
          </div>
        );

      case "concept": {
        const reflected = choiceAnswers[s.reflect.id] !== undefined;
        return (
          <div className="space-y-5">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#E091A6] mb-2">① Observez</p>
              <div className="space-y-2">
                {s.observe.map((o, i) => (
                  <p key={i} className="rounded-lg bg-[#14101A]/70 border border-[#F5EFF2]/8 px-3.5 py-2.5 text-sm text-[#F5EFF2]/90 font-editorial">
                    <Highlighted text={o.sentence} highlights={[o.highlight]} />
                  </p>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#E091A6] mb-2">② Réfléchissez</p>
              <ChoiceQuestion
                item={s.reflect}
                selected={choiceAnswers[s.reflect.id]}
                onSelect={(idx) => setChoiceAnswers((prev) => ({ ...prev, [s.reflect.id]: idx }))}
              />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#E091A6] mb-2">③ La règle</p>
              {!reflected ? (
                <p className="text-xs text-[#F5EFF2]/50 italic rounded-lg border border-dashed border-[#F5EFF2]/15 p-4">
                  Répondez d’abord à la question : la fiche de grammaire apparaîtra ensuite.
                </p>
              ) : (
                <div className="rounded-2xl bg-gradient-to-br from-[#261D33] to-[#1E1726] border border-[#A882DD]/45 p-5 space-y-4 animate-atelier-in">
                  <h4 className="font-editorial text-lg font-semibold text-[#F5EFF2] flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#E091A6]" /> {s.card.title}
                  </h4>
                  <p className="text-sm text-[#F5EFF2]/80 leading-relaxed">{s.card.summary}</p>
                  {s.card.table && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs border-collapse">
                        <thead>
                          <tr>
                            {s.card.table.headers.map((h, i) => (
                              <th key={i} className="text-left px-2.5 py-2 bg-[#A882DD]/18 text-[#E091A6] font-semibold border border-[#F5EFF2]/10">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {s.card.table.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td key={ci} className={`px-2.5 py-1.5 border border-[#F5EFF2]/10 ${ci === 0 ? "text-[#F5EFF2]/60" : "text-[#F5EFF2]/90"}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <div className="grid gap-2">
                    {s.card.uses.map((u, i) => (
                      <div key={i} className="text-xs">
                        <span className="font-semibold text-[#A882DD]">{u.label} : </span>
                        <span className="text-[#F5EFF2]/85 italic">{u.example}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg bg-amber-300/8 border border-amber-300/25 p-3 space-y-1">
                    <p className="text-[11px] font-semibold text-amber-200/90 uppercase tracking-wide">⚠️ Attention</p>
                    {s.card.pitfalls.map((p, i) => (
                      <p key={i} className="text-xs text-[#F5EFF2]/80">• {p}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      }

      case "vocabulary":
        return (
          <div className="space-y-5">
            {s.groups.map((g) => (
              <div key={g.title}>
                <p className="text-[11px] uppercase tracking-wider text-[#E091A6] mb-2">{g.title}</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {g.items.map((it) => (
                    <div key={it.fr} className="rounded-xl bg-[#14101A]/70 border border-[#F5EFF2]/10 p-3">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-[#F5EFF2]">{it.fr}</p>
                        <button
                          type="button"
                          onClick={() => play(`v-${it.fr}`, `${it.fr}. ${it.example}`)}
                          className="text-[#E091A6] cursor-pointer shrink-0"
                          aria-label="Écouter"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-[#F5EFF2]/65 mt-0.5">{it.definitionFr}</p>
                      <p className="text-xs text-[#A882DD] italic mt-1.5">« {it.example} »</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {s.expressions && (
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#E091A6] mb-2">Expressions imagées</p>
                <div className="grid gap-1.5">
                  {s.expressions.map((e) => (
                    <p key={e.fr} className="text-sm text-[#F5EFF2]/90">
                      <strong className="text-[#F5EFF2]">{e.fr}</strong>
                      <span className="text-[#F5EFF2]/60"> = {e.meaningFr}</span>
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case "phonetics":
        return (
          <div className="space-y-5">
            <p className="text-sm text-[#F5EFF2]/85 leading-relaxed">{s.rule}</p>
            <div className="space-y-2.5">
              {s.examples.map((ex, i) => {
                const clean = ex.replace(/\s*\|\s*/g, " ");
                const key = `ph-${i}`;
                const rep = repeatScores[key];
                return (
                  <div key={i} className="rounded-xl bg-[#14101A]/70 border border-[#F5EFF2]/10 p-3.5">
                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                      {ex.split("|").map((g, gi, arr) => (
                        <span key={gi} className="inline-flex items-center gap-1.5">
                          <span className="px-2 py-1 rounded-md bg-[#A882DD]/16 text-sm text-[#F5EFF2]">{g.trim()}</span>
                          {gi < arr.length - 1 && <span className="text-[#E091A6] text-xs">↗ ·</span>}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => play(key, clean)}
                        className="h-8 px-3 rounded-lg bg-[#271F32] border border-[#A882DD]/35 text-xs text-[#F5EFF2] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Écouter
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          startRecognition(key, (t) =>
                            setRepeatScores((prev) => ({ ...prev, [key]: { said: t, pct: wordOverlapPercent(clean, t) } }))
                          )
                        }
                        className={`h-8 px-3 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer ${recordingKey === key ? "bg-rose-400/80 text-[#14101A]" : "bg-[#271F32] border border-[#E091A6]/35 text-[#F5EFF2]"}`}
                      >
                        {recordingKey === key ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                        {recordingKey === key ? "Stop" : "Je répète"}
                      </button>
                      {rep && (
                        <span className="text-xs text-[#F5EFF2]/70">
                          Compris : « {rep.said} » · <strong className={rep.pct >= 80 ? "text-emerald-300" : "text-amber-200"}>{rep.pct} %</strong>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-[#A882DD] italic">💡 {s.tip}</p>
          </div>
        );

      case "practice":
        return (
          <div className="space-y-6">
            {s.levels.map((lvl) => (
              <div key={lvl.label} className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-[#E091A6]">{lvl.label}</p>
                  <p className="text-[10px] text-[#F5EFF2]/45 italic">{lvl.sourceNote}</p>
                </div>
                {(lvl.choice ?? []).map((item) => (
                  <ChoiceQuestion
                    key={item.id}
                    item={item}
                    selected={choiceAnswers[item.id]}
                    onSelect={(idx) => setChoiceAnswers((prev) => ({ ...prev, [item.id]: idx }))}
                  />
                ))}
                {(lvl.typed ?? []).map((item) => (
                  <TypedQuestion
                    key={item.id}
                    item={item}
                    verdict={typedVerdicts[item.id]}
                    value={typedValues[item.id] ?? ""}
                    setValue={(updater) =>
                      setTypedValues((prev) => ({ ...prev, [item.id]: updater(prev[item.id] ?? "") }))
                    }
                    onChecked={(v) => setTypedVerdicts((prev) => ({ ...prev, [item.id]: v }))}
                  />
                ))}
              </div>
            ))}
          </div>
        );

      case "production":
        return (
          <div className="space-y-4">
            {s.context && (
              <div className="rounded-xl bg-[#F5EFF2]/[0.04] border border-[#F5EFF2]/10 p-4 text-sm text-[#F5EFF2]/85 whitespace-pre-line font-editorial">
                {s.context}
              </div>
            )}
            <p className="text-sm text-[#F5EFF2] leading-relaxed">{s.prompt}</p>
            <div className="flex flex-wrap gap-1.5">
              {s.usefulPhrases.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setProductionText((t) => (t ? `${t} ${p}` : p))}
                  className="px-2.5 py-1 rounded-full text-xs bg-[#A882DD]/14 border border-[#A882DD]/35 text-[#F5EFF2]/90 hover:border-[#E091A6] cursor-pointer"
                >
                  + {p}
                </button>
              ))}
            </div>
            {s.mode === "oral" && (
              <button
                type="button"
                onClick={() => startRecognition("prod", (t) => setProductionText(t))}
                className={`h-10 px-4 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer ${recordingKey === "prod" ? "bg-rose-400/85 text-[#14101A]" : "bg-[#E091A6] text-[#14101A]"}`}
              >
                {recordingKey === "prod" ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {recordingKey === "prod" ? "Arrêter l'enregistrement" : "Parler au micro"}
              </button>
            )}
            <textarea
              value={productionText}
              onChange={(e) => setProductionText(e.target.value)}
              rows={s.minWords > 90 ? 10 : 7}
              placeholder={s.mode === "oral" ? "Votre réponse orale apparaîtra ici (ou écrivez-la)…" : "Écrivez votre texte ici…"}
              className="w-full rounded-xl bg-[#14101A] border border-[#F5EFF2]/15 p-3.5 text-sm text-[#F5EFF2] leading-relaxed placeholder:text-[#F5EFF2]/30 focus:outline-none focus:border-[#A882DD]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <AccentBar onInsert={(c) => setProductionText((t) => t + c)} />
              <span className="text-xs text-[#F5EFF2]/55 tabular-nums">
                {productionText.trim() ? productionText.trim().split(/\s+/).length : 0} / {s.minWords} mots
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!productionText.trim()}
                onClick={() => setProductionCheck(evaluateProduction(productionText, s.minWords, s.targetPatterns))}
                className="h-10 px-4 rounded-xl bg-[#A882DD] hover:bg-[#B693E4] disabled:opacity-40 text-[#14101A] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> Analyser ma production
              </button>
              <button
                type="button"
                onClick={() => setShowModel((v) => !v)}
                className="h-10 px-4 rounded-xl border border-[#F5EFF2]/15 text-sm text-[#F5EFF2]/80 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {showModel ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showModel ? "Cacher le modèle" : "Voir un modèle"}
              </button>
            </div>
            {productionCheck && (
              <div className="rounded-xl bg-[#14101A]/70 border border-[#A882DD]/35 p-4 space-y-2">
                <p className="text-sm font-semibold text-[#F5EFF2]">
                  Résultat : <span className="text-[#E091A6]">{productionCheck.scorePercent} %</span>
                  <span className="text-xs text-[#F5EFF2]/55 font-normal"> · {productionCheck.wordCount} mots (minimum {productionCheck.minWords})</span>
                </p>
                {productionCheck.matched.map((m) => (
                  <p key={m} className="text-xs text-emerald-200/90">✓ {m}</p>
                ))}
                {productionCheck.missing.map((m) => (
                  <p key={m} className="text-xs text-amber-200/90">○ À ajouter : {m}</p>
                ))}
                {productionCheck.wordCount < productionCheck.minWords && (
                  <p className="text-xs text-amber-200/90">○ Développez un peu plus votre texte.</p>
                )}
                <p className="text-[11px] text-[#F5EFF2]/45">Vous pouvez modifier votre texte et analyser de nouveau.</p>
              </div>
            )}
            {showModel && (
              <div className="rounded-xl bg-[#F5EFF2]/[0.04] border border-[#E091A6]/30 p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#E091A6] mb-2">Modèle</p>
                <p className="text-sm text-[#F5EFF2]/85 whitespace-pre-line leading-relaxed font-editorial">{s.model}</p>
              </div>
            )}
          </div>
        );

      case "recap":
        return (
          <div className="space-y-5">
            <div className="rounded-2xl bg-gradient-to-br from-[#E091A6]/18 to-[#A882DD]/12 border border-[#E091A6]/40 p-5 text-center">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#E091A6]">Score de la leçon</p>
              <p className="font-editorial text-4xl font-semibold text-[#F5EFF2] mt-1">{finalScore} %</p>
              <p className="text-xs text-[#F5EFF2]/60 mt-1">
                {correctItems}/{totalItems} exercices réussis{productionCheck ? ` · production ${productionCheck.scorePercent} %` : ""}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#E091A6] mb-2">Aujourd’hui, j’ai appris…</p>
              {s.learned.map((l) => (
                <p key={l} className="text-sm text-[#F5EFF2]/90 mb-1">✦ {l}</p>
              ))}
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#E091A6] mb-2">Je peux…</p>
              {s.canDo.map((c) => (
                <p key={c} className="text-sm text-[#F5EFF2]/90 mb-1">✓ {c}</p>
              ))}
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#E091A6] mb-2">À réviser</p>
              <div className="flex flex-wrap gap-1.5">
                {s.vocabToReview.map((v) => (
                  <span key={v} className="px-2.5 py-1 rounded-full text-xs bg-[#271F32] border border-[#A882DD]/30 text-[#F5EFF2]/90">{v}</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-[#A882DD] italic">→ {s.nextStep}</p>
          </div>
        );
    }
  }

  const progressPct = Math.round(((stepIdx + 1) / lesson.steps.length) * 100);
  const ready = stepReady(step);

  return (
    <section
      id="lesson-player-top"
      className="rounded-2xl bg-[#1E1726] border border-[#A882DD]/35 p-5 sm:p-7 space-y-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] animate-atelier-in"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E091A6]">
            {unitTitle} · Leçon {lesson.order}/{totalLessons} · ~{lesson.minutes} min
          </p>
          <h2 className="font-editorial text-2xl font-semibold text-[#F5EFF2] mt-1">{lesson.title}</h2>
          <p className="text-xs text-[#F5EFF2]/60 mt-0.5">{lesson.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onClose();
          }}
          className="h-9 px-3.5 rounded-xl border border-[#F5EFF2]/15 text-xs text-[#F5EFF2]/75 hover:text-[#F5EFF2] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Parcours
        </button>
      </div>

      {/* Objectives + sources (first step only) */}
      {stepIdx === 0 && (
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#14101A]/60 border border-[#F5EFF2]/8 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-[#A882DD] mb-1.5">Objectifs</p>
            {lesson.objectives.map((o) => (
              <p key={o} className="text-xs text-[#F5EFF2]/80 mb-0.5">• {o}</p>
            ))}
          </div>
          <div className="rounded-xl bg-[#14101A]/60 border border-[#F5EFF2]/8 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-[#A882DD] mb-1.5">Sources</p>
            {lesson.sources.map((src) => (
              <a
                key={`${src.bookKey}-${src.pages}`}
                href={DRIVE_BOOKS[src.bookKey].url}
                target="_blank"
                rel="noreferrer"
                className="block text-xs text-[#F5EFF2]/80 hover:text-[#E091A6] mb-1"
              >
                📖 <strong>{DRIVE_BOOKS[src.bookKey].title.split("(")[0].trim()}</strong> · {src.pages}
                <span className="block text-[#F5EFF2]/45 pl-5">{src.note}</span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Step progress */}
      <div>
        <div className="flex items-center justify-between text-[11px] text-[#F5EFF2]/55 mb-1.5">
          <span>
            Étape {stepIdx + 1}/{lesson.steps.length} · <strong className="text-[#E091A6]">{STEP_LABELS[step.type]}</strong>
          </span>
          <span className="tabular-nums">{progressPct} %</span>
        </div>
        <div className="h-1.5 rounded-full bg-[#F5EFF2]/10 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#A882DD] to-[#E091A6] transition-all" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="flex gap-1 mt-2">
          {lesson.steps.map((st, i) => (
            <button
              key={i}
              type="button"
              title={STEP_LABELS[st.type]}
              disabled={i > stepIdx}
              onClick={() => goTo(i)}
              className={`flex-1 h-1 rounded-full ${i < stepIdx ? "bg-[#E091A6]/70 cursor-pointer" : i === stepIdx ? "bg-[#F5EFF2]" : "bg-[#F5EFF2]/12"}`}
            />
          ))}
        </div>
      </div>

      {/* Step body */}
      <div key={stepIdx} className="animate-atelier-in">
        <h3 className="font-editorial text-xl text-[#F5EFF2] mb-4">{step.title}</h3>
        {renderStep(step)}
      </div>

      {notice && <p className="text-xs text-amber-200/90">{notice}</p>}
      {error && <p className="text-xs text-rose-300">{error}</p>}

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#F5EFF2]/10">
        <button
          type="button"
          disabled={stepIdx === 0}
          onClick={() => goTo(stepIdx - 1)}
          className="h-10 px-4 rounded-xl border border-[#F5EFF2]/15 text-sm text-[#F5EFF2]/75 disabled:opacity-30 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Précédent
        </button>
        {!isLast ? (
          <div className="flex items-center gap-3">
            {!ready && (
              <span className="hidden sm:inline text-[11px] text-[#F5EFF2]/45">
                {step.type === "production" ? "Analysez votre production pour continuer" : "Répondez à toutes les questions pour continuer"}
              </span>
            )}
            <button
              type="button"
              disabled={!ready}
              onClick={() => goTo(stepIdx + 1)}
              className="h-10 px-5 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-35 text-[#14101A] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              Continuer <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={saving}
            onClick={() => void finishLesson()}
            className="h-10 px-5 rounded-xl bg-[#E091A6] hover:bg-[#E79FB2] disabled:opacity-50 text-[#14101A] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
            Terminer la leçon
          </button>
        )}
      </div>
    </section>
  );
}
