"use client";

import { BookOpen, Globe, Lock, Sparkles, X } from "lucide-react";
import type { LanguageDoc, ResourceDoc } from "@/lib/types";

interface LanguageDrawerProps {
  open: boolean;
  onClose: () => void;
  languages: LanguageDoc[];
  activeLanguageId: string;
  resources: ResourceDoc[];
  storageMode: "firestore" | "preview";
}

export default function LanguageDrawer({
  open,
  onClose,
  languages,
  activeLanguageId,
  resources,
  storageMode,
}: LanguageDrawerProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-[#0A070F]/70 backdrop-blur-[3px] transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Sliding Left Drawer */}
      <aside
        id="language-sidebar-drawer"
        aria-label="Language Atelier Selector"
        aria-hidden={!open}
        className={`fixed top-0 left-0 bottom-0 z-50 w-[320px] max-w-[88vw] bg-[#191321] border-r border-[#F5EFF2]/10 shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-6 py-5 border-b border-[#F5EFF2]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Globe className="w-4 h-4 text-[#E091A6]" />
            <h2 className="font-editorial text-lg font-semibold tracking-tight text-[#F5EFF2]">
              Language Ateliers
            </h2>
          </div>
          <button
            id="close-language-drawer-btn"
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#F5EFF2]/60 hover:text-[#F5EFF2] hover:bg-[#F5EFF2]/8 transition-colors cursor-pointer"
            aria-label="Close language drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
          {/* Languages List */}
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5EFF2]/45 px-1">
              Active &amp; Upcoming Tracks
            </p>
            {languages.map((lang) => {
              const isActive = lang.id === activeLanguageId && lang.status === "active";
              const isComingSoon = lang.status === "coming_soon";

              return (
                <div
                  key={lang.id}
                  className={`rounded-xl p-4 border transition-colors ${
                    isActive
                      ? "bg-[#241B2F] border-[#E091A6]/40"
                      : "bg-[#1E1726]/65 border-[#F5EFF2]/8 opacity-75"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-editorial text-base font-semibold text-[#F5EFF2]">
                          {lang.name}
                        </span>
                        <span className="text-xs text-[#F5EFF2]/50">
                          {lang.nativeName}
                        </span>
                      </div>
                      <p className="text-xs text-[#F5EFF2]/55 mt-0.5">
                        {lang.tagline}
                      </p>
                    </div>

                    {isActive ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-[0.1em] bg-[#E091A6]/18 text-[#E091A6] border border-[#E091A6]/30 shrink-0">
                        <Sparkles className="w-2.5 h-2.5" />
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-[0.08em] bg-[#A882DD]/12 text-[#A882DD] border border-[#A882DD]/25 shrink-0">
                        <Lock className="w-2.5 h-2.5" />
                        Soon
                      </span>
                    )}
                  </div>

                  {!isComingSoon && lang.pathwayLevels.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-[#F5EFF2]/8 flex items-center gap-2 text-xs">
                      {lang.pathwayLevels.map((lvl, idx) => (
                        <div key={lvl} className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded font-medium ${
                              lvl === lang.currentLevel
                                ? "bg-[#E091A6] text-[#14101A]"
                                : "bg-[#14101A] text-[#F5EFF2]/75 border border-[#F5EFF2]/10"
                            }`}
                          >
                            {lvl}
                          </span>
                          {idx < lang.pathwayLevels.length - 1 && (
                            <span className="text-[#E091A6]/70" aria-hidden="true">
                              →
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Core French Curriculum Summary */}
          <div className="space-y-2.5 pt-2 border-t border-[#F5EFF2]/10">
            <div className="flex items-center justify-between px-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5EFF2]/45">
                French Curriculum Tracks
              </p>
              <span className="text-[11px] text-[#A882DD]">
                {resources.length} sources
              </span>
            </div>

            {(
              [
                "Core Track",
                "Skill Support",
                "Exam Prep",
                "Authentic Media",
              ] as const
            ).map((track) => {
              const items = resources.filter((r) => r.track === track);
              return (
                <div
                  key={track}
                  className="rounded-lg bg-[#1E1726]/70 border border-[#F5EFF2]/8 px-3.5 py-2.5"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[#E091A6] flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      {track}
                    </span>
                    <span className="text-[11px] text-[#F5EFF2]/45">
                      {items.length}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#F5EFF2]/60">
                    {items.map((i) => i.title.split("—")[0].trim()).join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Storage Indicator */}
        <div className="px-6 py-4 border-t border-[#F5EFF2]/10 bg-[#14101A]/70 text-[11px] text-[#F5EFF2]/55 flex items-center justify-between">
          <span>Firestore Admin Mode</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
              storageMode === "firestore"
                ? "bg-[#E091A6]/18 text-[#E091A6]"
                : "bg-[#A882DD]/18 text-[#A882DD]"
            }`}
          >
            {storageMode === "firestore" ? "Live Production" : "Local Preview"}
          </span>
        </div>
      </aside>
    </>
  );
}
