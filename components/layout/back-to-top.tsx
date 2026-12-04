"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useMotionCapabilities } from "@/components/motion/use-fine-pointer.ts";

/** Tombol kembali ke atas (kanan bawah), muncul setelah scroll > 480px. */
export function BackToTop() {
  const { prefersReducedMotion } = useMotionCapabilities();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf: number | null = null;
    function evaluate() {
      raf = null;
      setVisible(window.scrollY > 480);
    }
    function onScroll() {
      if (raf === null) raf = window.requestAnimationFrame(evaluate);
    }
    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf !== null) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Kembali ke atas halaman"
      tabIndex={visible ? 0 : -1}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        })
      }
      className={`fixed right-4 bottom-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-hover)] transition-all duration-300 ease-[var(--ease-out-smooth)] hover:-translate-y-0.5 hover:bg-primary-hover motion-reduce:transition-none sm:right-6 sm:bottom-6 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
