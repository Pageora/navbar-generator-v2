"use client"

import * as React from "react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { CodePreviewSheetProps } from "./types"

export function CodePreviewSheet({
  open,
  onOpenChange,
  code,
}: CodePreviewSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-xl md:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Export Navigation Code</SheetTitle>
          <SheetDescription>
            Copy the generated code for your Next.js application.
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6">
          <div className="rounded-lg bg-slate-950 p-6 font-mono text-sm text-slate-50 overflow-x-auto">
            <pre>{code || "// No code generated yet..."}</pre>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
