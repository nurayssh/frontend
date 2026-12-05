"use client";

import type { Lang } from "./shared";

export default function LangSwitch({
  lang,
  onChange,
}: {
  lang: Lang;
  onChange: (lang: Lang) => void;
}) {
  return (
    <div className="flex gap-1 text-xs">
      {(["ky", "ru"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => onChange(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-3 py-1.5 uppercase ${
            lang === code ? "bg-[#4c5743] text-white" : "text-[#747c6b]"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
