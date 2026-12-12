"use client";

import { IconMoon, IconSun } from "./Icons";

export function ThemeToggle() {
  const handleToggle = () => {
    const root = document.documentElement;
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("slip_share_theme", next);
    } catch {
      // Ignore storage access errors in private browsing
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="theme-toggle"
      aria-label="สลับโหมดสีสว่างหรือมืด"
      title="สลับโหมดสว่าง / มืด"
    >
      <span className="theme-label-light">
        <IconMoon size={16} />
      </span>
      <span className="theme-label-dark">
        <IconSun size={16} />
      </span>
    </button>
  );
}
