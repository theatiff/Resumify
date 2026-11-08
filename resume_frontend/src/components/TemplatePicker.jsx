import React from "react";

export const TEMPLATES = [
  {
    id: "black",
    name: "Classic Black",
    desc: "Black headings, black sub headings, black text",
    swatch: "#000000",
  },
  {
    id: "blue",
    name: "Light Blue",
    desc: "Light blue headings & sub headings, black text",
    swatch: "#38a3e8",
  },
];

function TemplatePicker({ value, onChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
      {TEMPLATES.map((t) => {
        const active = value === t.id;
        return (
          <button
            type="button"
            key={t.id}
            onClick={() => onChange(t.id)}
            aria-pressed={active}
            className={`flex items-center gap-4 text-left rounded-2xl border-2 p-3 transition-all bg-white hover:shadow-md ${
              active ? "border-primary shadow-md ring-4 ring-primary/10" : "border-base-300"
            }`}
          >
            {/* mini page preview */}
            <div className="w-14 h-[72px] shrink-0 rounded-md border border-base-300 bg-white p-1.5 flex flex-col gap-1">
              <div className="h-2 w-8 rounded-sm" style={{ background: t.swatch }} />
              <div className="h-px w-full" style={{ background: t.swatch }} />
              <div className="h-1 w-6 rounded-sm" style={{ background: t.swatch }} />
              <div className="h-1 w-full rounded-sm bg-black/70" />
              <div className="h-1 w-10/12 rounded-sm bg-black/70" />
              <div className="h-1 w-8/12 rounded-sm bg-black/70" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-secondary">{t.name}</p>
              <p className="text-xs text-[#8a7261]">{t.desc}</p>
            </div>
            <span
              className={`ml-auto h-5 w-5 shrink-0 rounded-full border-2 flex items-center justify-center ${
                active ? "border-primary bg-primary" : "border-slate-300"
              }`}
            >
              {active && <span className="h-2 w-2 rounded-full bg-white" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default TemplatePicker;
