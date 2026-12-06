"use client";

import { LogOut } from "lucide-react";
import { useEffect } from "react";

/**
 * Keluar Cepat (dokumen 04 §9): location.replace() agar tidak meninggalkan entri riwayat.
 * Shortcut: tekan Esc dua kali dalam 1 detik.
 */
export function QuickExitButton({ url }: { url: string }) {
  useEffect(() => {
    let last = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const now = Date.now();
      if (now - last < 1000) window.location.replace(url);
      last = now;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [url]);

  return (
    <button
      type="button"
      onClick={() => window.location.replace(url)}
      className="inline-flex h-11 items-center gap-2 rounded-md border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/20"
      title="Tekan untuk segera meninggalkan halaman ini (atau Esc dua kali)"
    >
      <LogOut aria-hidden="true" className="size-4" />
      Keluar Cepat
    </button>
  );
}
