export interface ContextMenuDecisionInput {
  enabled: boolean;
  isFineHoverPointer: boolean;
  pointerType?: string;
  button: number;
  clientX: number;
  clientY: number;
  isInteractiveOrEditableTarget: boolean;
}

export interface KeydownDecisionInput {
  enabled: boolean;
  key: string;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  metaKey: boolean;
  isEditableTarget: boolean;
}

/**
 * Menentukan secara murni apakah event klik kanan (`contextmenu`) perlu dibatasi:
 * - Hanya aktif bila flag `enabled === true`
 * - Tidak memblokir long-press pada layar sentuh / coarse pointer
 * - Tidak memblokir context menu yang dipicu keyboard/assistive tech (`button === 0` & koordinat `0,0`)
 * - Tidak memblokir input, textarea, select, contenteditable, maupun tautan `<a href>`
 */
export function shouldPreventContextMenu(
  input: ContextMenuDecisionInput,
): boolean {
  if (!input.enabled) return false;
  if (!input.isFineHoverPointer) return false;
  if (input.pointerType === "touch" || input.pointerType === "pen") {
    return false;
  }
  // Pemicu keyboard seperti tombol ContextMenu atau Shift+F10 menghasilkan koordinat (0,0) & button 0
  if (input.button === 0 && input.clientX === 0 && input.clientY === 0) {
    return false;
  }
  if (input.isInteractiveOrEditableTarget) return false;
  return true;
}

/**
 * Best-effort pembatasan shortcut pembuka DevTools / View Source (MASTER_PROMPT.md Section 8.1):
 * - Hanya membatasi F12, Ctrl+Shift+I/J/C, Ctrl+U, Cmd+Option+I/J/C, dan Cmd+U
 * - TIDAK PERNAH memblokir Ctrl/Cmd+C, Ctrl/Cmd+V, seleksi teks, print, zoom, Tab, atau input form
 */
export function shouldPreventDevToolsShortcut(
  input: KeydownDecisionInput,
): boolean {
  if (!input.enabled) return false;
  if (input.isEditableTarget) return false;

  const k = input.key.toLowerCase();

  if (k === "f12") {
    return true;
  }

  // Windows / Linux: Ctrl+Shift+I / J / C
  if (
    input.ctrlKey &&
    input.shiftKey &&
    !input.metaKey &&
    !input.altKey &&
    (k === "i" || k === "j" || k === "c")
  ) {
    return true;
  }

  // Windows / Linux: Ctrl+U (View Source)
  if (
    input.ctrlKey &&
    !input.shiftKey &&
    !input.metaKey &&
    !input.altKey &&
    k === "u"
  ) {
    return true;
  }

  // macOS: Cmd+Option+I / J / C
  if (
    input.metaKey &&
    input.altKey &&
    !input.ctrlKey &&
    (k === "i" || k === "j" || k === "c")
  ) {
    return true;
  }

  // macOS: Cmd+U (View Source)
  if (
    input.metaKey &&
    !input.shiftKey &&
    !input.altKey &&
    !input.ctrlKey &&
    k === "u"
  ) {
    return true;
  }

  return false;
}
