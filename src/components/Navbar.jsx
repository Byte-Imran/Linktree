import { useState, useEffect } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const THEME_STORAGE_KEY = "arman_hub_theme";

export default function Navbar({
  brandInitials = "MI",
  domain = "mdimran.dev",
  statusText = "Open to collaborate",
}) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 pt-4 pb-2 sm:px-6 sm:pt-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-[12px] bg-[#005D42] font-display text-title-md text-white dark:bg-[#7BD8B1] dark:text-[#003827]"
          data-design-text-token="title-md"
        >
          {brandInitials}
        </span>
        <span
          className="max-w-[40vw] truncate font-mono text-[11px] text-[#3E4943] dark:text-[#BDC9C1] sm:max-w-none sm:text-mono-sm"
          data-design-text-token="mono-sm"
        >
          {domain}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <span
          title={statusText}
          className="inline-flex items-center gap-2 rounded-full border border-[#BDC9C1]/50 bg-[#FCF2EB] px-2 py-2 font-label text-label-sm text-[#005D42] whitespace-nowrap dark:border-[#3E4943]/40 dark:bg-[#2E2925] dark:text-[#7BD8B1] sm:px-3 sm:py-1.5"
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[#005D42] dark:bg-[#7BD8B1]"
            aria-hidden="true"
          />
          <span className="sr-only sm:not-sr-only" data-design-text-token="label-sm">
            {statusText}
          </span>
        </span>

        <button
          id="theme-toggle"
          type="button"
          onClick={handleToggleTheme}
          aria-label="Toggle dark and light theme"
          aria-pressed={isDark}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#BDC9C1]/50 bg-white text-[#764600] transition-transform hover:-translate-y-0.5 active:scale-95 dark:border-[#3E4943]/40 dark:bg-[#2E2925] dark:text-[#FFB86A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005D42] dark:focus-visible:ring-[#7BD8B1]"
        >
          {isDark ? (
            <FiSun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <FiMoon className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
