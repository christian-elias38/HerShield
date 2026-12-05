"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function QuickExit() {
  const [showInfo, setShowInfo] = useState(false);
  const pathname = usePathname();
  const exit = () => window.location.replace("https://www.google.com/search?q=weather");
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") exit(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (pathname === "/") return null;

  return (
    <div className="fixed right-4 top-4 z-50 flex flex-col items-end gap-2">
      <div className="flex gap-2">
        <button onClick={() => setShowInfo((v) => !v)} aria-expanded={showInfo}
          className="rounded-full bg-white/90 px-3 py-2 text-sm text-plum shadow hover:bg-white">About quick exit</button>
        <button onClick={exit} className="rounded-full bg-plum px-4 py-2 text-sm font-medium text-cream shadow hover:bg-plum-soft">
          Quick exit (Esc)
        </button>
      </div>
      {showInfo && (
        <p role="note" className="max-w-xs rounded-2xl bg-white p-4 text-sm shadow-lg">
          Quick exit takes you to a neutral page right away. It does not erase your browser history and cannot guarantee your safety.
          Consider using a private window if someone may check your device.
        </p>
      )}
    </div>
  );
}
