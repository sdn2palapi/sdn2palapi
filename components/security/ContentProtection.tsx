"use client";

import { useEffect } from "react";
import {
  shouldPreventContextMenu,
  shouldPreventDevToolsShortcut,
} from "@/lib/security/content-protection-rules.ts";

interface ContentProtectionProps {
  enabled: boolean;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  return Boolean(
    target.closest(
      'input, textarea, select, [contenteditable="true"], [contenteditable=""]',
    ),
  );
}

function isContextMenuExemptElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (isEditableElement(target)) return true;
  return Boolean(target.closest("a[href], [data-allow-contextmenu]"));
}

/**
 * ContentProtection (MASTER_PROMPT.md Section 8.1 & TECHNICAL_ARCHITECTURE.md Section 10):
 * Deterrent ringan berbasis feature flag `NEXT_PUBLIC_CONTENT_PROTECTION` (false pada local/preview,
 * true pada production). Bukan batas keamanan server; memprioritaskan aksesibilitas, seleksi teks,
 * copy/paste, perangkat sentuh, dan navigasi papan ketik.
 */
export function ContentProtection({ enabled }: ContentProtectionProps) {
  useEffect(() => {
    if (!enabled) return;

    function handleContextMenu(event: MouseEvent) {
      const isFineHoverPointer =
        typeof window.matchMedia === "function"
          ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
          : false;
      const pointerType =
        "pointerType" in event
          ? String((event as PointerEvent).pointerType)
          : undefined;

      const block = shouldPreventContextMenu({
        enabled,
        isFineHoverPointer,
        pointerType,
        button: event.button,
        clientX: event.clientX,
        clientY: event.clientY,
        isInteractiveOrEditableTarget: isContextMenuExemptElement(event.target),
      });

      if (block) {
        event.preventDefault();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      const block = shouldPreventDevToolsShortcut({
        enabled,
        key: event.key,
        ctrlKey: event.ctrlKey,
        shiftKey: event.shiftKey,
        altKey: event.altKey,
        metaKey: event.metaKey,
        isEditableTarget: isEditableElement(event.target),
      });

      if (block) {
        event.preventDefault();
      }
    }

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled]);

  return null;
}
