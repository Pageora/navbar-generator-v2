"use client"
import React, { useState } from "react";
import type { 
  NavItem, 
  Templates, 
  DropdownNavItem, 
  MegaNavItem,
  StructureNodeProps,
  EditPanelProps
} from "./navbar-editor/types";
import { NavbarPreview } from "./navbar-editor/navbar-preview";
import { DropdownEditor } from "./navbar-editor/dropdown-editor";
import { MegaMenuEditor } from "./navbar-editor/mega-menu-editor";
import { CodePreviewSheet } from "./navbar-editor/code-preview-sheet";

const TEMPLATES: Templates = {
  simple: {
    name: "Simple Nav",
    icon: "—",
    items: [
      { id: "1", label: "Home", href: "/", type: "link" },
      { id: "2", label: "About", href: "/about", type: "link" },
      { id: "3", label: "Pricing", href: "/pricing", type: "link" },
      { id: "4", label: "Contact", href: "/contact", type: "link", isCta: true },
    ],
  },
  dropdown: {
    name: "Dropdown Nav",
    icon: "≡",
    items: [
      { id: "1", label: "Home", href: "/", type: "link" },
      {
        id: "2", label: "Products", href: "/products", type: "dropdown",
        children: [
          { id: "2-1", label: "Product A", href: "/products/a" },
          { id: "2-2", label: "Product B", href: "/products/b" },
          { id: "2-3", label: "Compare Plans", href: "/products/compare" },
        ],
      },
      { id: "3", label: "Pricing", href: "/pricing", type: "link" },
      { id: "4", label: "Book Demo", href: "/demo", type: "link", isCta: true },
    ],
  },
  mega: {
    name: "Mega Menu Nav",
    icon: "⊞",
    items: [
      { id: "1", label: "Home", href: "/", type: "link" },
      {
        id: "2", label: "Products", href: "/products", type: "mega",
        columns: [
          { heading: "By Product", links: [{ label: "Product A", href: "/products/a", desc: "Core platform" }, { label: "Product B", href: "/products/b", desc: "Advanced suite" }] },
          { heading: "Resources", links: [{ label: "Compare Plans", href: "/compare", desc: "See all features" }, { label: "Docs", href: "/docs", desc: "Technical guides" }] },
        ],
      },
      {
        id: "3", label: "Solutions", href: "/solutions", type: "mega",
        columns: [
          { heading: "By Team", links: [{ label: "Engineering", href: "/solutions/eng", desc: "For dev teams" }, { label: "Marketing", href: "/solutions/mkt", desc: "Growth tools" }] },
          { heading: "By Industry", links: [{ label: "SaaS", href: "/solutions/saas", desc: "B2B companies" }, { label: "E-commerce", href: "/solutions/ecom", desc: "Retail brands" }] },
        ],
      },
      {
        id: "4", label: "Resources", href: "/resources", type: "dropdown",
        children: [
          { id: "4-1", label: "Blog", href: "/blog" },
          { id: "4-2", label: "Guides", href: "/guides" },
          { id: "4-3", label: "Case Studies", href: "/case-studies" },
        ],
      },
      { id: "5", label: "Pricing", href: "/pricing", type: "link" },
      { id: "6", label: "Book Demo", href: "/demo", type: "link", isCta: true },
    ],
  },
};

const stripIds = (items: NavItem[]): Partial<NavItem>[] => {
  return items.map(item => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, ...rest } = item;
    const cleanItem: Record<string, unknown> = { ...rest };
    
    if ('children' in item && item.children) {
      cleanItem.children = item.children.map(child => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { id: childId, ...childRest } = child;
        return childRest;
      });
    }
    
    if ('columns' in item && item.columns) {
      cleanItem.columns = item.columns.map(col => ({
        ...col,
        links: col.links.map(link => {
          const { ...linkRest } = link;
          return linkRest;
        })
      }));
    }
    
    return cleanItem as Partial<NavItem>;
  });
};

const generateNavCode = (items: NavItem[]) => {
  const cleanItems = stripIds(items);
  const itemsJson = JSON.stringify(cleanItems, null, 2);
  return `/**
 * Navigation Configuration
 * Copy this into your Next.js project.
 */

export const navItems = ${itemsJson};

export type NavItem = {
  label: string;
  href: string;
  type: "link" | "dropdown" | "mega";
  isCta?: boolean;
  children?: { label: string; href: string }[];
  columns?: {
    heading: string;
    links: { label: string; href: string; desc?: string }[];
  }[];
};`;
};

function StructureNode({ item, depth = 0 }: StructureNodeProps) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = (('children' in item && (item.children?.length ?? 0) > 0) || ('columns' in item && (item.columns?.length ?? 0) > 0));
  const indent = depth * 20;

  const typeColor: Record<string, string> = {
    link: "#6b7280",
    dropdown: "#8b5cf6",
    mega: "#6366f1",
  };

  const typeBadge: Record<string, string> = {
    link: "link",
    dropdown: "dropdown",
    mega: "mega",
  };

  return (
    <div style={{ marginLeft: indent }}>
      <div
        onClick={() => hasChildren && setExpanded(!expanded)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "7px 10px",
          borderRadius: 7,
          cursor: hasChildren ? "pointer" : "default",
          marginBottom: 2,
          background: depth === 0 ? "#f8f7ff" : "transparent",
          border: depth === 0 ? "1px solid #e0e0f8" : "none",
        }}
        onMouseEnter={e => { if (depth > 0) e.currentTarget.style.background = "#f9fafb" }}
        onMouseLeave={e => { if (depth > 0) e.currentTarget.style.background = "transparent" }}
      >
        {hasChildren && (
          <span style={{ fontSize: 10, color: "#a0a0b0", width: 12 }}>{expanded ? "▾" : "▸"}</span>
        )}
        {!hasChildren && <span style={{ width: 12 }} />}

        <span style={{
          fontSize: 14,
          fontWeight: depth === 0 ? 700 : 500,
          color: depth === 0 ? "#1a1a2e" : "#374151",
          flex: 1,
        }}>
          {item.isCta ? `CTA: ${item.label}` : item.label}
        </span>

        <span style={{
          fontSize: 10,
          fontWeight: 600,
          color: typeColor[item.type] || "#6b7280",
          background: `${typeColor[item.type] || "#6b7280"}18`,
          padding: "2px 7px",
          borderRadius: 20,
          letterSpacing: "0.04em",
        }}>
          {item.isCta ? "cta" : typeBadge[item.type] || "link"}
        </span>

        <span style={{ fontSize: 11, color: "#9ca3af", fontFamily: "monospace" }}>
          {item.href}
        </span>
      </div>

      {expanded && hasChildren && (
        <div style={{
          marginLeft: 16,
          borderLeft: "2px solid #e0e0f0",
          paddingLeft: 12,
          marginTop: 2,
          marginBottom: 4,
        }}>
          {'columns' in item && item.columns ? (
            item.columns.map((col, ci) => (
              <div key={ci}>
                <div style={{
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#9ca3af",
                  padding: "4px 10px",
                  marginTop: 4,
                }}>
                  {col.heading}
                </div>
                {col.links.map((link, li) => (
                  <div key={li} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "5px 10px",
                    fontSize: 13,
                    color: "#6b7280",
                    borderRadius: 5,
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <span style={{ width: 12 }} />
                    <span style={{ flex: 1 }}>{link.label}</span>
                    {link.desc && <span style={{ fontSize: 11, color: "#d1d5db" }}>{link.desc}</span>}
                    <span style={{ fontSize: 11, color: "#d1d5db", fontFamily: "monospace" }}>{link.href}</span>
                  </div>
                ))}
              </div>
            ))
          ) : ('children' in item && item.children) ? (
            item.children.map((child) => (
              <StructureNode key={child.id} item={{ ...child, type: "link" }} depth={depth + 1} />
            ))
          ) : null}
        </div>
      )}
    </div>
  );
}

// ── Main edit panel ────────────────────────────────────────────
function EditPanel({ items, setItems }: EditPanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null); // item being drilled into
  const [newLabel, setNewLabel] = useState("");
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [dropPosition, setDropPosition] = useState<"above" | "below" | null>(null);

  const updateItem = (id: string, field: keyof NavItem, value: NavItem[keyof NavItem]) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
  };
  const updateItemFull = (updated: NavItem) => {
    setItems(prev => prev.map(item => item.id === updated.id ? updated : item));
  };
  const removeItem = (id: string) => setItems(prev => prev.filter(item => item.id !== id));
  const addItem = () => {
    if (!newLabel.trim()) return;
    setItems(prev => [...prev, { id: Date.now().toString(), label: newLabel, href: `/${newLabel.toLowerCase().replace(/\s+/g, "-")}`, type: "link" }]);
    setNewLabel("");
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDragId(id);
    e.dataTransfer.effectAllowed = "move";
    const ghost = document.createElement("div");
    ghost.style.position = "absolute";
    ghost.style.top = "-9999px";
    document.body.appendChild(ghost);
    e.dataTransfer.setDragImage(ghost, 0, 0);
    setTimeout(() => document.body.removeChild(ghost), 0);
  };
  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    if (id === dragId) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setDragOverId(id);
    setDropPosition(e.clientY < rect.top + rect.height / 2 ? "above" : "below");
  };
  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!dragId || dragId === targetId) return;
    setItems(prev => {
      const arr = [...prev];
      const fromIdx = arr.findIndex(i => i.id === dragId);
      const toIdx = arr.findIndex(i => i.id === targetId);
      const [moved] = arr.splice(fromIdx, 1);
      arr.splice(fromIdx < toIdx ? (dropPosition === "above" ? toIdx - 1 : toIdx) : (dropPosition === "above" ? toIdx : toIdx + 1), 0, moved);
      return arr;
    });
    setDragId(null); setDragOverId(null); setDropPosition(null);
  };
  const handleDragEnd = () => { setDragId(null); setDragOverId(null); setDropPosition(null); };

  // ── Drill-in view ──
  const expandedItem = items.find(i => i.id === expandedId);
  if (expandedItem) {
    if (expandedItem.type === "mega") {
      return (
        <div style={{ padding: "0 4px" }}>
          <MegaMenuEditor item={expandedItem as MegaNavItem} onUpdate={(updated) => updateItemFull(updated)} onBack={() => setExpandedId(null)} />
        </div>
      );
    }
    if (expandedItem.type === "dropdown") {
      return (
        <div style={{ padding: "0 4px" }}>
          <DropdownEditor item={expandedItem as DropdownNavItem} onUpdate={(updated) => updateItemFull(updated)} onBack={() => setExpandedId(null)} />
        </div>
      );
    }
  }

  // ── List view ──
  return (
    <div style={{ padding: "0 4px" }}>
      <div style={{ marginBottom: 16 }}>
        {items.map((item) => {
          const isDragging = dragId === item.id;
          const isOver = dragOverId === item.id;
          const hasChildren = item.type === "mega" || item.type === "dropdown";

          return (
            <div key={item.id}>
              <div
                draggable
                onDragStart={e => handleDragStart(e, item.id)}
                onDragOver={e => handleDragOver(e, item.id)}
                onDrop={e => handleDrop(e, item.id)}
                onDragEnd={handleDragEnd}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 10px",
                  background: isDragging ? "#f0edff" : "#fff",
                  border: "1px solid",
                  borderColor: isDragging ? "#a5b4fc" : "#e5e7eb",
                  borderRadius: hasChildren ? "8px 8px 0 0" : 8,
                  marginBottom: hasChildren ? 0 : 6,
                  opacity: isDragging ? 0.4 : 1,
                  transition: "opacity 0.15s, border-color 0.15s",
                  ...(isOver && dropPosition === "above" ? { borderTop: "2px solid #6366f1", marginTop: -1 } :
                    isOver && dropPosition === "below" ? { borderBottom: "2px solid #6366f1", marginBottom: hasChildren ? -1 : 5 } : {}),
                }}
              >
                <span style={{ fontSize: 14, color: "#c4b5fd", cursor: "grab", userSelect: "none" }} title="Drag to reorder">⠿</span>

                <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: "#1a1a2e" }}>
                  {item.isCta ? `🎯 ${item.label}` : item.label}
                </span>

                <select
                  value={item.type}
                  onChange={e => updateItem(item.id, "type", e.target.value)}
                  style={{ fontSize: 11, border: "1px solid #e5e7eb", borderRadius: 5, padding: "3px 6px", color: "#6b7280", background: "#fff" }}
                >
                  <option value="link">Link</option>
                  <option value="dropdown">Dropdown</option>
                  <option value="mega">Mega</option>
                </select>

                {hasChildren ? (
                  <button
                    onClick={() => setExpandedId(item.id)}
                    title="Edit sub-links"
                    style={{ background: "#f0edff", border: "1px solid #c4b5fd", borderRadius: 5, cursor: "pointer", color: "#6366f1", fontSize: 12, fontWeight: 700, padding: "3px 8px" }}
                  >
                    Edit ›
                  </button>
                ) : (
                  <div style={{ width: 44 }} />
                )}

                <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#fca5a5", fontSize: 14 }}>✕</button>
              </div>

              {/* Sub-link preview strip */}
              {hasChildren && (
                <div
                  onClick={() => setExpandedId(item.id)}
                  style={{
                    background: "#f8f7ff",
                    border: "1px solid #e0e0f8",
                    borderTop: "none",
                    borderRadius: "0 0 8px 8px",
                    padding: "6px 12px 7px 34px",
                    marginBottom: 6,
                    cursor: "pointer",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "4px 10px",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#ede9fe"}
                  onMouseLeave={e => e.currentTarget.style.background = "#f8f7ff"}
                >
                  {item.type === "mega"
                    ? (item as MegaNavItem).columns?.flatMap(c => c.links).map((l, i, arr) => (
                      <span key={i} style={{ fontSize: 11, color: "#8b5cf6", fontWeight: 500 }}>{l.label}{i < arr.length - 1 ? " ·" : ""}</span>
                    ))
                    : (item as DropdownNavItem).children?.map((c, i, arr) => (
                      <span key={i} style={{ fontSize: 11, color: "#8b5cf6", fontWeight: 500 }}>{c.label}{i < arr.length - 1 ? " ·" : ""}</span>
                    ))
                  }
                  <span style={{ fontSize: 11, color: "#c4b5fd", marginLeft: "auto" }}>click to edit →</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={newLabel}
          onChange={e => setNewLabel(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addItem()}
          placeholder="Add nav item..."
          style={{ flex: 1, padding: "8px 12px", border: "1px dashed #d1d5db", borderRadius: 8, fontSize: 14, outline: "none", color: "#374151" }}
        />
        <button onClick={addItem} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
          + Add
        </button>
      </div>
    </div>
  );
}

export default function NavbarEditor() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("mega");
  const [view, setView] = useState("preview");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [items, setItems] = useState<NavItem[]>(TEMPLATES.mega.items);
  const [sidePanel, setSidePanel] = useState("edit");
  const [showCodeSheet, setShowCodeSheet] = useState(false);

  const loadTemplate = (key: string) => {
    setSelectedTemplate(key);
    setItems(TEMPLATES[key].items);
    setActiveMenu(null);
  };

  return (
    <div style={{
      fontFamily: "'Sora', 'DM Sans', system-ui, sans-serif",
      background: "#f4f4f8",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Top Bar */}
      <div style={{
        background: "#1a1a2e",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        height: 52,
        borderBottom: "1px solid #2d2d4e",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: "-0.3px" }}>
            nav<span style={{ color: "#818cf8" }}>cms</span>
          </span>
          <span style={{ color: "#4b5563", fontSize: 13 }}>/</span>
          <span style={{ color: "#a0a0c0", fontSize: 13 }}>Navbar Editor</span>
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          {Object.entries(TEMPLATES).map(([key, t]) => (
            <button
              key={key}
              onClick={() => loadTemplate(key)}
              style={{
                background: selectedTemplate === key ? "#6366f1" : "#2d2d4e",
                color: selectedTemplate === key ? "#fff" : "#9ca3af",
                border: "none",
                borderRadius: 6,
                padding: "5px 12px",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <span>{t.icon}</span> {t.name}
            </button>
          ))}
        </div>

        <button 
          onClick={() => setShowCodeSheet(true)}
          style={{
            background: "#6366f1",
            color: "#fff",
            border: "none",
            borderRadius: 7,
            padding: "6px 16px",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: "0.02em",
          }}
        >
          Export Code ↗
        </button>
      </div>

      {/* Main Layout */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Left Sidebar */}
        <div style={{
          width: 280,
          background: "#fff",
          borderRight: "1px solid #e5e7eb",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
        }}>
          {/* Sidebar Tabs */}
          <div style={{
            display: "flex",
            borderBottom: "1px solid #e5e7eb",
          }}>
            {["edit", "settings"].map(panel => (
              <button
                key={panel}
                onClick={() => setSidePanel(panel)}
                style={{
                  flex: 1,
                  background: sidePanel === panel ? "#f5f3ff" : "transparent",
                  border: "none",
                  borderBottom: sidePanel === panel ? "2px solid #6366f1" : "2px solid transparent",
                  padding: "12px 0",
                  fontSize: 12,
                  fontWeight: 700,
                  color: sidePanel === panel ? "#6366f1" : "#9ca3af",
                  cursor: "pointer",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {panel === "edit" ? "⊕ Items" : "⚙ Settings"}
              </button>
            ))}
          </div>

          <div style={{ padding: 16, flex: 1, overflowY: "auto" }}>
            {sidePanel === "edit" ? (
              <>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
                  Nav Items
                </div>
                <EditPanel items={items} setItems={setItems} template={selectedTemplate} />
              </>
            ) : (
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>
                  Appearance
                </div>
                {[
                  { label: "Logo", value: "acme." },
                  { label: "Brand Color", value: "#6366f1", type: "color" },
                  { label: "Font Size", value: "14px" },
                  { label: "Height", value: "64px" },
                ].map(field => (
                  <div key={field.label} style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 5 }}>
                      {field.label}
                    </label>
                    {field.type === "color" ? (
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <input type="color" defaultValue={field.value} style={{ width: 36, height: 30, borderRadius: 6, border: "1px solid #e5e7eb", cursor: "pointer" }} />
                        <span style={{ fontSize: 12, color: "#6b7280", fontFamily: "monospace" }}>{field.value}</span>
                      </div>
                    ) : (
                      <input
                        defaultValue={field.value}
                        style={{
                          width: "100%",
                          padding: "7px 10px",
                          border: "1px solid #e5e7eb",
                          borderRadius: 7,
                          fontSize: 13,
                          color: "#374151",
                          outline: "none",
                          boxSizing: "border-box",
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Main Canvas */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* View Toggle */}
          <div style={{
            background: "#fff",
            borderBottom: "1px solid #e5e7eb",
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{
                background: "#f4f4f8",
                borderRadius: 8,
                padding: 3,
                display: "flex",
                gap: 2,
              }}>
                {["preview", "structure"].map(v => (
                  <button
                    key={v}
                    onClick={() => { setView(v); setActiveMenu(null); }}
                    style={{
                      background: view === v ? "#fff" : "transparent",
                      border: "none",
                      borderRadius: 6,
                      padding: "6px 16px",
                      fontSize: 13,
                      fontWeight: 600,
                      color: view === v ? "#1a1a2e" : "#9ca3af",
                      cursor: "pointer",
                      boxShadow: view === v ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                    }}
                  >
                    {v === "preview" ? "🖼 Layout Preview" : "🗂 Structure Map"}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 6 }}>
              {["desktop", "tablet", "mobile"].map(d => (
                <button
                  key={d}
                  title={d}
                  style={{
                    background: d === "desktop" ? "#f5f3ff" : "transparent",
                    border: "1px solid",
                    borderColor: d === "desktop" ? "#c4b5fd" : "#e5e7eb",
                    borderRadius: 6,
                    padding: "5px 10px",
                    fontSize: 14,
                    cursor: "pointer",
                  }}
                >
                  {d === "desktop" ? "🖥" : d === "tablet" ? "📱" : "📲"}
                </button>
              ))}
            </div>
          </div>

          {/* Canvas Area */}
          <div
            style={{ flex: 1, overflowY: "auto", padding: view === "preview" ? 0 : 24 }}
            onClick={() => setActiveMenu(null)}
          >
            {view === "preview" ? (
              <div onClick={e => e.stopPropagation()}>
                <NavbarPreview items={items} activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
                <div style={{
                  padding: "48px 60px",
                  color: "#d1d5db",
                  fontSize: 13,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  minHeight: 300,
                }}>
                  <div style={{
                    width: 60,
                    height: 60,
                    borderRadius: 14,
                    background: "#f4f4f8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                  }}>🧩</div>
                  <div style={{ fontWeight: 600, color: "#9ca3af" }}>Page content area</div>
                  <div style={{ color: "#d1d5db", fontSize: 12 }}>Click nav items above to preview menus</div>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
                    Navigation Architecture
                  </div>
                  <div style={{ fontSize: 13, color: "#6b7280" }}>
                    {items.length} top-level items · {TEMPLATES[selectedTemplate].name}
                  </div>
                </div>

                <div style={{
                  background: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: 12,
                  padding: 16,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                }}>
                  {items.map(item => (
                    <StructureNode key={item.id} item={item} depth={0} />
                  ))}
                </div>

                {/* Legend */}
                <div style={{
                  marginTop: 20,
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                }}>
                  {[
                    { color: "#6b7280", label: "Simple Link" },
                    { color: "#8b5cf6", label: "Dropdown" },
                    { color: "#6366f1", label: "Mega Menu" },
                    { color: "#f59e0b", label: "CTA Button" },
                  ].map(item => (
                    <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6b7280" }}>
                      <div style={{ width: 10, height: 10, borderRadius: 3, background: item.color }} />
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right panel - Code preview */}
        <div style={{
          width: 260,
          background: "#1a1a2e",
          borderLeft: "1px solid #2d2d4e",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          overflowY: "auto",
        }}>
          <div style={{
            padding: "12px 16px",
            borderBottom: "1px solid #2d2d4e",
            fontSize: 11,
            fontWeight: 700,
            color: "#6366f1",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}>
            {"<"}/{">"} Code Preview
          </div>
          <pre style={{
            margin: 0,
            padding: 16,
            fontSize: 11,
            lineHeight: 1.7,
            color: "#a0a0c0",
            fontFamily: "'Fira Code', 'JetBrains Mono', monospace",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}>
            {generateNavCode(items)}
          </pre>
        </div>
      </div>

      <CodePreviewSheet 
        open={showCodeSheet} 
        onOpenChange={setShowCodeSheet} 
        code={generateNavCode(items)} 
        items={stripIds(items)}
      />
    </div>
  );
}