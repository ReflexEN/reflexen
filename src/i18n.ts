import type { Context, Phrase, UiLang } from "./types";

/**
 * ════════════════════════════════════════════════════════════════════════
 *  NATIVE-LANGUAGE LAYER
 * ════════════════════════════════════════════════════════════════════════
 *
 *  The English content in `content.ts` is shared by every learner and never
 *  changes. Only two things are translated per language:
 *    1. the context subtitle  (e.g. "Tranh luận & Phản biện")
 *    2. each phrase's one-line situation description (`vietContext`)
 *
 *  Vietnamese is the canonical text and lives in `content.ts`. Other languages
 *  are layered on here. If a translation is missing for a given language, the
 *  app automatically falls back to the Vietnamese text.
 *
 *  ── KOREAN TRANSLATIONS BELOW ARE A FIRST DRAFT (machine-assisted). ──
 *  They should be reviewed by a native Korean speaker, especially the
 *  negotiation nuances. To fix a line, just edit the Korean string here —
 *  nothing else needs to change.
 *
 *  ── TO ADD JAPANESE LATER ──
 *    1. Add a `ja: "…"` entry to each block below (titles + every phrase id).
 *    2. Add `{ value: "ja", label: "日本語" }` to LANG_OPTIONS.
 *  That's it — the picker and fallback already handle it.
 * ════════════════════════════════════════════════════════════════════════
 */

/** Languages shown in the Settings picker. Vietnamese first (canonical). */
export const LANG_OPTIONS: { value: UiLang; label: string }[] = [
  { value: "vi", label: "Tiếng Việt" },
  { value: "ko", label: "한국어" },
  // { value: "ja", label: "日本語" },  // ← uncomment once Japanese is filled in
];

/** Context subtitle by context id, per language. */
export const CONTEXT_TITLE_I18N: Record<string, Partial<Record<UiLang, string>>> = {
  debates: { ko: "토론과 반론" },
  facilitating: { ko: "회의 진행과 조율" },
  idioms: { ko: "비즈니스 관용어와 표현" },
};

/** One-line situation description by phrase id, per language. */
export const PHRASE_CONTEXT_I18N: Record<string, Partial<Record<UiLang, string>>> = {
  // ── Debates & Disagreements ──
  "debates-1": {
    ko: "상대의 입장을 먼저 이해하고 존중하는 태도를 보이면서 반론하고 싶을 때.",
  },
  "debates-2": {
    ko: "상대의 말이 일리는 있지만 다른 방향으로 끌고 가고 싶을 때.",
  },
  "debates-3": {
    ko: "아직 확신이 서지 않아 직접 부정하기보다 완곡하게 말하고 싶을 때.",
  },
  "debates-4": {
    ko: "침착하고 전문적인 태도를 유지하면서 어떤 의견에 적극적으로 반론하고 싶을 때.",
  },
  "debates-5": {
    ko: "상대(주로 상사나 파트너)에게 강하게 반대하기 전에 예의를 갖춰 운을 떼고 싶을 때.",
  },
  "debates-6": {
    ko: "논쟁이 평행선을 달릴 때 원만하게 마무리하고 싶을 때.",
  },
  "debates-7": {
    ko: "상대의 말을 잠깐 인정한 뒤 곧바로 자기 의견을 말하고 싶을 때.",
  },
  "debates-8": {
    ko: "대부분 동의하지만 구체적으로 어디서 견해가 다른지 짚고 싶을 때.",
  },
  "debates-9": {
    ko: "논의가 곁길로 새고 있어 핵심 목표로 다시 끌어오고 싶을 때.",
  },

  // ── Facilitating & Moderating ──
  "facilitating-1": {
    ko: "예의를 지키면서 적절한 순간에 끼어들어야 할 때.",
  },
  "facilitating-2": {
    ko: "방금 말한 사람의 의견을 반박하지 않고 발전시켜 이어가고 싶을 때.",
  },
  "facilitating-3": {
    ko: "좋은 주제지만 지금은 때가 아니어서 잠시 미뤄두고 싶을 때.",
  },
  "facilitating-4": {
    ko: "일부 사람에게만 관련된 주제라 회의 후 따로 논의하는 게 나을 때.",
  },
  "facilitating-5": {
    ko: "회의가 주제에서 벗어나 다시 본론으로 돌아와야 할 때.",
  },
  "facilitating-6": {
    ko: "다음 순서로 넘어가기 전에 요점을 간단히 정리하고 싶을 때.",
  },
  "facilitating-7": {
    ko: "제대로 이해했는지 확인하려고 상대의 말을 풀어서 되짚을 때.",
  },
  "facilitating-8": {
    ko: "어떤 안건을 미루고 싶을 때(미국식 의미) — 영국식은 반대 뜻이니 주의.",
  },
  "facilitating-9": {
    ko: "특정한 사람에게 발언권을 넘길 때.",
  },
  "facilitating-10": {
    ko: "회의 시간이 얼마 남지 않아 정중하게 속도를 내야 할 때.",
  },

  // ── Strategic Idioms & Buzzwords ──
  "idioms-1": {
    ko: "정확하지 않은 대략적인 추정치가 필요할 때.",
  },
  "idioms-2": {
    ko: "상황을 공유하려고 짧게 연락하거나 이야기를 나누고 싶을 때.",
  },
  "idioms-3": {
    ko: "모두가 같은 이해를 갖고 합의된 상태일 때.",
  },
  "idioms-4": {
    ko: "아이디어를 검증하려고 일부러 반대 의견을 내볼 때.",
  },
  "idioms-5": {
    ko: "실질적이고 의미 있는 변화나 성과를 만들어내는 것을 말할 때.",
  },
  "idioms-6": {
    ko: "쉽게 해내고 빠르게 성과가 나서 먼저 처리하면 좋은 일을 말할 때.",
  },
  "idioms-7": {
    ko: "어떤 사안을 나중에 다시 논의하거나 다시 연락하고 싶을 때.",
  },
  "idioms-8": {
    ko: "세부 사항에 파묻혀 전체 그림을 놓치고 있을 때.",
  },
  "idioms-9": {
    ko: "추가 업무를 맡을 여력이나 시간 여유를 말할 때.",
  },
  "idioms-10": {
    ko: "모두가 알지만 아무도 입 밖에 내지 않는 큰 문제가 있을 때.",
  },
  "idioms-11": {
    ko: "문제를 지금 해결하지 않고 뒤로 미루기만 할 때.",
  },
  "idioms-12": {
    ko: "어떤 일을 본격적으로 시작하고 추진하고 싶을 때.",
  },
};

/** Context subtitle in the chosen language, falling back to Vietnamese. */
export function localizedContextTitle(context: Context, lang: UiLang): string {
  return CONTEXT_TITLE_I18N[context.id]?.[lang] ?? context.titleVi;
}

/** Phrase situation line in the chosen language, falling back to Vietnamese. */
export function localizedPhraseContext(phrase: Phrase, lang: UiLang): string {
  return PHRASE_CONTEXT_I18N[phrase.id]?.[lang] ?? phrase.vietContext;
}
