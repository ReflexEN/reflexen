import { getContext } from "../content";
import { useRouter } from "../router";
import { useSettings } from "../hooks/useSettings";
import { localizedContextTitle, localizedPhraseContext } from "../i18n";
import { AppShell } from "../components/AppShell";
import { ChevronRight } from "../components/Icons";

export function ContextView({ id }: { id: string }) {
  const { navigate } = useRouter();
  const { settings } = useSettings();
  const context = getContext(id);

  if (!context) {
    return (
      <AppShell title="Not found">
        <p className="text-muted">That context doesn't exist.</p>
      </AppShell>
    );
  }

  return (
    <AppShell title={context.title}>
      <div className="animate-fade-up">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          {context.title}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {localizedContextTitle(context, settings.lang)}
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {context.phrases.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => navigate({ name: "phrase", id: p.id })}
            className="flex w-full items-center justify-between gap-3 rounded-xl2 border border-border bg-surface px-5 py-4 text-left transition hover:border-accent"
          >
            <span className="min-w-0">
              <span className="block font-display text-[17px] font-medium leading-snug">
                {p.phrase}
              </span>
              <span className="mt-1 block text-sm leading-snug text-muted">
                {localizedPhraseContext(p, settings.lang)}
              </span>
            </span>
            <ChevronRight className="shrink-0 text-muted" />
          </button>
        ))}
      </div>
    </AppShell>
  );
}
