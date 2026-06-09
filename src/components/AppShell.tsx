import type { ReactNode } from "react";
import { APP_NAME } from "../config";
import { useRouter } from "../router";
import { ChevronLeft, SettingsIcon } from "./Icons";

export function AppShell({
  children,
  title,
  showSettings = true,
}: {
  children: ReactNode;
  title?: string;
  showSettings?: boolean;
}) {
  const { back, canGoBack, navigate, route } = useRouter();

  return (
    <div className="mx-auto flex min-h-full w-full max-w-md flex-col">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-bg/85 px-4 py-3 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-1.5">
          {canGoBack ? (
            <button
              type="button"
              onClick={back}
              aria-label="Go back"
              className="-ml-1.5 flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-text"
            >
              <ChevronLeft />
            </button>
          ) : (
            <span className="flex h-9 w-9 items-center justify-center text-accent">
              {/* brand mark: a small listening glyph */}
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <g fill="currentColor">
                  <rect x="3" y="9" width="2.4" height="6" rx="1.2" />
                  <rect x="8" y="5" width="2.4" height="14" rx="1.2" />
                  <rect x="13" y="7" width="2.4" height="10" rx="1.2" />
                  <rect x="18" y="10" width="2.4" height="4" rx="1.2" />
                </g>
              </svg>
            </span>
          )}
          <span className="truncate font-display text-base font-semibold tracking-tight">
            {title ?? APP_NAME}
          </span>
        </div>

        {showSettings && (
          <button
            type="button"
            onClick={() => navigate({ name: "settings" })}
            aria-label="Settings"
            aria-current={route.name === "settings" ? "page" : undefined}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-text"
          >
            <SettingsIcon />
          </button>
        )}
      </header>

      <main className="flex-1 px-4 pb-24 pt-5">{children}</main>
    </div>
  );
}
