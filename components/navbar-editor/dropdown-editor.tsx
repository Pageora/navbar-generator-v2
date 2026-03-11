import type * as React from "react";
import type { DropdownEditorProps, DropdownChild } from "./types";
import { InlineField } from "./inline-field";

export function DropdownEditor({ item, onUpdate, onBack }: DropdownEditorProps) {
  const children = item.children || [];

  const updateChild = (idx: number, field: keyof DropdownChild, val: string) => {
    const updated = children.map((c, i) => 
      i === idx ? { ...c, [field]: val } : c
    );
    onUpdate({ ...item, children: updated });
  };

  const removeChild = (idx: number) => 
    onUpdate({ ...item, children: children.filter((_, i) => i !== idx) });

  const addChild = () => onUpdate({
    ...item,
    children: [...children, { id: `${item.id}-${Date.now()}`, label: "New Link", href: "/new-link" }]
  });

  return (
    <div>
      <button 
        onClick={onBack} 
        className="bg-transparent border-none cursor-pointer text-[12px] text-indigo-500 font-bold pb-3 flex items-center gap-1 hover:text-indigo-600 transition-colors"
      >
        ← Back
      </button>
      <div className="text-sm font-bold text-gray-900 mb-0.5">✏️ {item.label}</div>
      <div className="text-[11px] text-gray-400 mb-3.5">Dropdown links</div>

      {children.map((child, idx) => (
        <div key={child.id || idx} className="bg-indigo-50/50 border border-indigo-100 rounded-lg p-2.5 pb-2 mb-2 transition-colors">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider">Link {idx + 1}</span>
            <button 
              onClick={() => removeChild(idx)} 
              className="bg-transparent border-none cursor-pointer text-red-300 text-sm hover:text-red-400 transition-colors"
            >
              ✕
            </button>
          </div>
          <InlineField label="Label" value={child.label} onChange={v => updateChild(idx, "label", v)} placeholder="Link label" />
          <InlineField label="URL" value={child.href} onChange={v => updateChild(idx, "href", v)} placeholder="/path" />
        </div>
      ))}

      <button 
        onClick={addChild} 
        className="w-full py-2 border border-dashed border-indigo-200 rounded-lg bg-transparent text-indigo-500 text-sm font-semibold cursor-pointer mt-1 hover:bg-indigo-50/50 hover:border-indigo-300 transition-all"
      >
        + Add Link
      </button>
    </div>
  );
}
