"use client";

import { useEffect, useState } from "react";
import {
  applyTheme,
  getStoredTheme,
  resolveIsDark,
  type Theme,
} from "@/lib/theme";

export function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const theme = getStoredTheme();
    setIsDark(resolveIsDark(theme));
    setMounted(true);
  }, []);

  const handleChange = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    applyTheme(nextDark ? "dark" : "light");
  };

  if (!mounted) return null;

  return (
    <label className="relative inline-block cursor-pointer select-none text-[17px]">
      <input
        type="checkbox"
        checked={isDark}
        onChange={handleChange}
        className="sr-only"
        aria-label="Toggle theme"
      />

      <svg
        viewBox="0 0 70 44"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[44px] w-[70px]">
        <rect
          x="4"
          y="4"
          width="62"
          height="36"
          rx="18"
          fill={isDark ? "#314b6b" : "#83cbd8"}
          className="transition-all duration-300"
        />

        <g opacity={isDark ? 1 : 0} className="transition-all duration-300">
          <circle cx="14" cy="14" r="1.8" fill="#def8ff" />
          <circle cx="22" cy="10" r="1.5" fill="#def8ff" />
          <circle cx="21" cy="31" r="1.8" fill="#def8ff" />
          <circle cx="31" cy="20" r="2.3" fill="#def8ff" />
          <circle cx="16" cy="27" r="1.7" fill="#def8ff" />
          <circle cx="9" cy="20" r="1.7" fill="#def8ff" />
        </g>

        <g opacity={isDark ? 0 : 1} className="transition-all duration-300">
          <path
            d="M50 19c1.2-2.8 5.8-3.3 7.8-.8 2.7-.8 5.2.5 5.8 2.8 2.4.2 4.2 1.8 4.2 3.8 0 2.2-2.1 4-4.8 4H49.5c-3.6 0-6.5-2.3-6.5-5.2 0-2.5 2.2-4.6 5.1-4.6.7 0 1.3.1 1.9.2Z"
            fill="#fff"
          />
        </g>

        <g
          transform={`translate(${isDark ? 34 : 6}, 7)`}
          className="transition-all duration-300">
          {isDark ? (
            <g>
              <circle cx="15" cy="15" r="15" fill="#cce6ee" />
              <circle cx="10" cy="11" r="2.2" fill="#a6cad0" />
              <circle cx="22" cy="10" r="1.5" fill="#a6cad0" />
              <circle cx="8" cy="20" r="1.8" fill="#a6cad0" />
              <circle cx="21" cy="20" r="1.4" fill="#a6cad0" />
              <circle cx="20" cy="27" r="2" fill="#a6cad0" />
            </g>
          ) : (
            <g>
              <circle cx="15" cy="15" r="15" fill="#f8e664" />
              <circle cx="15" cy="15" r="7" fill="#fcf4b9" />
            </g>
          )}
        </g>
      </svg>
    </label>
  );
}
