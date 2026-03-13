import type * as React from "react";

export type NavigationType = 'link' | 'dropdown' | 'mega';

export interface BaseNavItem {
  id: string;
  label: string;
  href: string;
  isCta?: boolean;
}

export interface SimpleNavItem extends BaseNavItem {
  type: 'link';
}

export interface DropdownChild {
  id: string;
  label: string;
  href: string;
}

export interface DropdownNavItem extends BaseNavItem {
  type: 'dropdown';
  children: DropdownChild[];
}

export interface MegaMenuLink {
  label: string;
  href: string;
  desc?: string;
}

export interface MegaMenuColumn {
  heading: string;
  links: MegaMenuLink[];
}

export interface MegaNavItem extends BaseNavItem {
  type: 'mega';
  columns: MegaMenuColumn[];
}

export type NavItem = SimpleNavItem | DropdownNavItem | MegaNavItem;

export interface Template {
  name: string;
  icon: string;
  items: NavItem[];
}

export interface Templates {
  [key: string]: Template;
}

// Component Prop Interfaces
export interface NavbarPreviewProps {
  items: NavItem[];
  activeMenu: string | null;
  setActiveMenu: (id: string | null) => void;
}

export interface StructureNodeProps {
  item: NavItem;
  depth?: number;
}

export interface InlineFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

export interface DropdownEditorProps {
  item: DropdownNavItem;
  onUpdate: (item: DropdownNavItem) => void;
  onBack: () => void;
}

export interface MegaMenuEditorProps {
  item: MegaNavItem;
  onUpdate: (item: MegaNavItem) => void;
  onBack: () => void;
}

export interface EditPanelProps {
  items: NavItem[];
  setItems: React.Dispatch<React.SetStateAction<NavItem[]>>;
  template: string;
}

export interface CodePreviewSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  code: string;
  items: NavItem[];
}
