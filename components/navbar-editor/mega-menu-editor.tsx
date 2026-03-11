import type * as React from "react";
import type { MegaMenuEditorProps, MegaMenuColumn, MegaMenuLink } from "./types";
import { InlineField } from "./inline-field";

export function MegaMenuEditor({ item, onUpdate, onBack }: MegaMenuEditorProps) {
  const columns = item.columns || [];

  const updateColumn = (ci: number, field: keyof MegaMenuColumn, val: string) => {
    const updated = columns.map((c, i) => i === ci ? { ...c, [field]: val } : c);
    onUpdate({ ...item, columns: updated });
  };

  const updateLink = (ci: number, li: number, field: keyof MegaMenuLink, val: string) => {
    const updated = columns.map((c, i) => 
      i === ci 
        ? { ...c, links: c.links.map((l, j) => j === li ? { ...l, [field]: val } : l) }
        : c
    );
    onUpdate({ ...item, columns: updated });
  };

  const removeLink = (ci: number, li: number) => {
    const updated = columns.map((c, i) => 
      i === ci ? { ...c, links: c.links.filter((_, j) => j !== li) } : c
    );
    onUpdate({ ...item, columns: updated });
  };

  const addLink = (ci: number) => {
    const updated = columns.map((c, i) => 
      i === ci 
        ? { ...c, links: [...c.links, { label: "New Link", href: "/new", desc: "" }] }
        : c
    );
    onUpdate({ ...item, columns: updated });
  };

  const removeColumn = (ci: number) => onUpdate({ ...item, columns: columns.filter((_, i) => i !== ci) });

  const addColumn = () => onUpdate({
    ...item,
    columns: [...columns, { heading: "New Section", links: [{ label: "Link", href: "/link", desc: "" }] }]
  });

  return (
    <div>
      <button 
        onClick={onBack} 
        className="bg-transparent border-none cursor-pointer text-[12px] text-indigo-500 font-bold pb-3 flex items-center gap-1 hover:text-indigo-600 transition-colors"
      >
        ← Back
      </button>
      <div className="text-sm font-bold text-gray-900 mb-0.5">⊞ {item.label}</div>
      <div className="text-[11px] text-gray-400 mb-3.5">Mega menu columns & links</div>

      {columns.map((col, ci) => (
        <div key={ci} className="bg-indigo-50/50 border border-indigo-100 rounded-xl p-3 pb-2 mb-3 transition-colors">
          {/* Column header */}
          <div className="flex items-center gap-2 mb-2.5">
            <div className="flex-1">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Column Heading</div>
              <input
                value={col.heading}
                onChange={e => updateColumn(ci, "heading", e.target.value)}
                className="w-full px-2.5 py-1.5 border border-gray-200 rounded-md text-sm font-bold text-gray-900 outline-none bg-white focus:border-indigo-300 transition-colors"
              />
            </div>
            <button 
              onClick={() => removeColumn(ci)} 
              className="bg-transparent border-none cursor-pointer text-red-300 text-lg mt-4 flex-shrink-0 hover:text-red-400 transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Links */}
          {col.links.map((link, li) => (
            <div key={li} className="bg-white border border-indigo-50 rounded-lg p-2.5 mb-1.5 shadow-sm transition-colors">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-wider">Link {li + 1}</span>
                <button 
                  onClick={() => removeLink(ci, li)} 
                  className="bg-transparent border-none cursor-pointer text-red-300 text-[12px] hover:text-red-400 transition-colors"
                >
                  ✕
                </button>
              </div>
              <InlineField label="Label" value={link.label} onChange={v => updateLink(ci, li, "label", v)} placeholder="Link label" />
              <InlineField label="URL" value={link.href} onChange={v => updateLink(ci, li, "href", v)} placeholder="/path" />
              <InlineField label="Description" value={link.desc || ""} onChange={v => updateLink(ci, li, "desc", v)} placeholder="Short description (optional)" />
            </div>
          ))}

          <button 
            onClick={() => addLink(ci)} 
            className="w-full py-1.5 border border-dashed border-indigo-200 rounded-lg bg-transparent text-indigo-400 text-[12px] font-semibold cursor-pointer mt-1 hover:bg-white hover:border-indigo-300 transition-all"
          >
            + Add Link
          </button>
        </div>
      ))}

      <button 
        onClick={addColumn} 
        className="w-full py-2 border border-dashed border-indigo-300 rounded-xl bg-transparent text-indigo-500 text-sm font-semibold cursor-pointer hover:bg-indigo-50/50 hover:border-indigo-400 transition-all"
      >
        + Add Column
      </button>
    </div>
  );
}
