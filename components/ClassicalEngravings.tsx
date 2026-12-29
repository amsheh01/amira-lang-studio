export default function ClassicalEngravings() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle radial nocturne ambient depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 85% 10%, rgba(168, 130, 221, 0.07), transparent 70%), radial-gradient(ellipse 55% 45% at 12% 88%, rgba(224, 145, 166, 0.06), transparent 70%)",
        }}
      />

      {/* Top-right classical botanical laurel & rose engraving */}
      <svg
        className="absolute -top-12 -right-14 w-[440px] h-[440px] text-[#E091A6] opacity-[0.065]"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer fine classical medallion ring */}
        <circle cx="240" cy="160" r="142" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" />
        <circle cx="240" cy="160" r="126" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="240" cy="160" r="88" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.7" />
        {/* Fine etched meridian arcs */}
        <ellipse cx="240" cy="160" rx="126" ry="44" transform="rotate(-24 240 160)" stroke="currentColor" strokeWidth="0.6" />
        <ellipse cx="240" cy="160" rx="126" ry="44" transform="rotate(24 240 160)" stroke="currentColor" strokeWidth="0.6" />
        {/* Botanical laurel branch curving across */}
        <path
          d="M108 262 C152 215, 206 175, 294 94"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M154 218 C134 202, 134 182, 156 176 C164 196, 162 210, 154 218 Z"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <path
          d="M186 190 C198 208, 218 208, 224 188 C206 180, 194 182, 186 190 Z"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <path
          d="M214 162 C196 146, 196 126, 218 122 C226 140, 224 154, 214 162 Z"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <path
          d="M248 134 C260 152, 280 150, 284 130 C268 124, 256 126, 248 134 Z"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        <path
          d="M270 112 C262 92, 276 74, 296 80 C294 98, 284 108, 270 112 Z"
          stroke="currentColor"
          strokeWidth="0.85"
        />
        {/* Classical 8-point compass star */}
        <path
          d="M240 124 L244 154 L274 160 L244 166 L240 196 L236 166 L206 160 L236 154 Z"
          stroke="currentColor"
          strokeWidth="0.7"
        />
      </svg>

      {/* Bottom-left classical architectural arch & quill flourish engraving */}
      <svg
        className="absolute -bottom-16 -left-16 w-[460px] h-[460px] text-[#A882DD] opacity-[0.06]"
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Classical Parisian archway ribs */}
        <path
          d="M60 400 L60 190 C60 102, 132 48, 200 48 C268 48, 340 102, 340 190 L340 400"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M84 400 L84 194 C84 120, 142 74, 200 74 C258 74, 316 120, 316 194 L316 400"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="4 4"
        />
        {/* Etched rose window geometry */}
        <circle cx="200" cy="184" r="68" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="200" cy="184" r="46" stroke="currentColor" strokeWidth="0.55" />
        <circle cx="200" cy="184" r="14" stroke="currentColor" strokeWidth="0.6" />
        <line x1="200" y1="116" x2="200" y2="252" stroke="currentColor" strokeWidth="0.5" />
        <line x1="132" y1="184" x2="268" y2="184" stroke="currentColor" strokeWidth="0.5" />
        <line x1="152" y1="136" x2="248" y2="232" stroke="currentColor" strokeWidth="0.5" />
        <line x1="248" y1="136" x2="152" y2="232" stroke="currentColor" strokeWidth="0.5" />
        {/* Delicate horizontal cornice engraving lines */}
        <line x1="42" y1="274" x2="358" y2="274" stroke="currentColor" strokeWidth="0.65" />
        <line x1="42" y1="282" x2="358" y2="282" stroke="currentColor" strokeWidth="0.45" />
        {/* Classical quill outline */}
        <path
          d="M118 358 C164 334, 224 294, 290 220 C252 238, 204 274, 152 324"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
