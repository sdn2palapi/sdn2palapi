"use client";

import { useEffect } from "react";

function todayStampWita(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Makassar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/**
 * Mencatat pembaca artikel untuk daftar "Bacaan Terpopuler".
 * Maksimal 1x per hari per artikel per browser (localStorage).
 */
export function PostViewTracker({ postId }: { postId: string }) {
  useEffect(() => {
    const storageKey = `sdn2palapi-viewed:${postId}`;
    const stamp = todayStampWita();

    try {
      if (localStorage.getItem(storageKey) === stamp) return;
    } catch {
      // lanjut tanpa dedup bila penyimpanan dinonaktifkan
    }

    fetch("/api/views", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId }),
      keepalive: true,
    })
      .then(() => {
        try {
          localStorage.setItem(storageKey, stamp);
        } catch {
          // abaikan
        }
      })
      .catch(() => {
        // abaikan kegagalan jaringan; tidak mengganggu pembaca
      });
  }, [postId]);

  return null;
}
