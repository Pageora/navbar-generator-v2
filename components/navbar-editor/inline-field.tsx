import type * as React from "react";
import type { InlineFieldProps } from "./types";

export function InlineField({ label, value, onChange, placeholder }: InlineFieldProps) {
  return (
    <div className="mb-2">
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
        {label}
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-2.5 py-1.5 border border-gray-200 rounded-md text-sm text-gray-900 outline-none bg-gray-50 focus:border-indigo-300 transition-colors"
      />
    </div>
  );
}
