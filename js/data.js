// Dataset: plan subsidies and model benchmarks, plus the values derived from them.
// Update numbers here only; nothing else in the app hard-codes them.

export const PROVIDERS = ['Anthropic', 'Google', 'OpenAI', 'DeepSeek'];

export const PROVIDER_COLORS = {
  Anthropic: '#D47551',
  Google: '#229A45',
  OpenAI: '#18181B',
  DeepSeek: '#2546E8',
};

export const PLANS = [20, 100, 200];

export const PLAN_TIER_LABELS = {
  20: 'Claude Pro · Google AI Pro · ChatGPT Plus · OpenCode Go (10x)',
  100: 'Claude Max · Google AI Ultra (5x) · ChatGPT Pro 100 · OpenCode Go (10x)',
  200: 'Claude Ultra · Google AI Ultra (20x) · ChatGPT Pro 200 · OpenCode Go (10x)',
};

export const EFFORT_ORDER = ['low', 'medium', 'high', 'xhigh', 'max'];

// Shown on a first visit, at every effort level: one flagship per provider.
export const DEFAULT_FAMILIES = ['Claude Opus 5.6', 'Gemini 4 Neon', 'GPT-6.3 Astra', 'DeepSeek V4.1 Flash 1214'];

export const FAMILY_SUBSIDIES = {
  'Claude Opus 5.6': {
    provider: 'Anthropic',
    basis: 'Estimated from Opus 5.5 *est.',
    est: true,
    plans: { 20: 58.9, 100: 57.3, 200: 58.6 },
  },
  'Claude Opus 5.5': {
    provider: 'Anthropic',
    basis: 'Direct (SemiAnalysis)',
    est: false,
    plans: { 20: 58.9, 100: 57.3, 200: 58.6 },
  },
  'Claude Fable 5.2': {
    provider: 'Anthropic',
    basis: 'Direct (SemiAnalysis)',
    est: false,
    plans: { 20: null, 100: 12.3, 200: 12.3 },
  },
  'Claude Sonnet 5.6': {
    provider: 'Anthropic',
    basis: 'Estimated from Sonnet 5.5 *est.',
    est: true,
    plans: { 20: 41.9, 100: 42.1, 200: 42.7 },
  },
  'Claude Sonnet 5.5': {
    provider: 'Anthropic',
    basis: 'Direct (SemiAnalysis)',
    est: false,
    plans: { 20: 41.9, 100: 42.1, 200: 42.7 },
  },
  'Claude Haiku 5.5': {
    provider: 'Anthropic',
    basis: 'Direct (SemiAnalysis)',
    est: false,
    plans: { 20: 46.7, 100: 38.4, 200: null },
  },
  'Gemini 4 Neon': {
    provider: 'Google',
    basis: 'Direct (SemiAnalysis)',
    est: false,
    plans: { 20: 26.1, 100: 26.1, 200: 52.2 },
  },
  'Gemini Helium': {
    provider: 'Google',
    basis: 'Estimated from Neon *est.',
    est: true,
    plans: { 20: 26.1, 100: 26.1, 200: 52.2 },
  },
  'Gemini 4 Carbon': {
    provider: 'Google',
    basis: 'Direct (SemiAnalysis)',
    est: false,
    plans: { 20: 8.7, 100: 8.7, 200: 17.4 },
  },
  'GPT-6.3 Astra': {
    provider: 'OpenAI',
    basis: 'Updated (52.4x); $20 proportional: 52.4 x 9.3/21.8 (Sol) *est.',
    est: true,
    plans: { 20: 22.4, 100: 52.4, 200: 52.4 },
  },
  'GPT-6.2 Sol': {
    provider: 'OpenAI',
    basis: 'Direct (SemiAnalysis)',
    est: false,
    plans: { 20: 9.3, 100: 21.8, 200: 22.4 },
  },
  'GPT-6.1 Terra': {
    provider: 'OpenAI',
    basis: 'Estimated from GPT-6.2 Sol *est.',
    est: true,
    plans: { 20: 9.3, 100: 21.8, 200: 22.4 },
  },
  'GPT-6 Luna': {
    provider: 'OpenAI',
    basis: 'Estimated from GPT-6.2 Sol *est.',
    est: true,
    plans: { 20: 9.3, 100: 21.8, 200: 22.4 },
  },
  'DeepSeek V4.1 Flash 1214': {
    provider: 'DeepSeek',
    basis: 'OpenCode Go (10x)',
    est: false,
    plans: { 20: 10.0, 100: 10.0, 200: 10.0 },
  },
};

export const RAW_MODELS = [
  // Anthropic (30)
  { provider: 'Anthropic', family: 'Claude Opus 5.6', effort: 'low', cost: 1.42, index: 58.7 },
  { provider: 'Anthropic', family: 'Claude Opus 5.6', effort: 'medium', cost: 1.58, index: 58.9 },
  { provider: 'Anthropic', family: 'Claude Opus 5.6', effort: 'high', cost: 2.12, index: 61.2 },
  { provider: 'Anthropic', family: 'Claude Opus 5.6', effort: 'xhigh', cost: 3.35, index: 62.0 },
  { provider: 'Anthropic', family: 'Claude Opus 5.6', effort: 'max', cost: 11.37, index: 64.8 },

  { provider: 'Anthropic', family: 'Claude Opus 5.5', effort: 'low', cost: 1.18, index: 31.8 },
  { provider: 'Anthropic', family: 'Claude Opus 5.5', effort: 'medium', cost: 2.92, index: 44.8 },
  { provider: 'Anthropic', family: 'Claude Opus 5.5', effort: 'high', cost: 4.16, index: 47.7 },
  { provider: 'Anthropic', family: 'Claude Opus 5.5', effort: 'xhigh', cost: 7.35, index: 53.6 },
  { provider: 'Anthropic', family: 'Claude Opus 5.5', effort: 'max', cost: 12.2, index: 55.2 },

  { provider: 'Anthropic', family: 'Claude Fable 5.2', effort: 'low', cost: 3.73, index: 50.7 },
  { provider: 'Anthropic', family: 'Claude Fable 5.2', effort: 'medium', cost: 4.60, index: 53.5 },
  { provider: 'Anthropic', family: 'Claude Fable 5.2', effort: 'high', cost: 11.0, index: 58.1 },
  { provider: 'Anthropic', family: 'Claude Fable 5.2', effort: 'xhigh', cost: 18.3, index: 59.0 },
  { provider: 'Anthropic', family: 'Claude Fable 5.2', effort: 'max', cost: 32.5, index: 61.6 },

  { provider: 'Anthropic', family: 'Claude Sonnet 5.6', effort: 'low', cost: 0.55, index: 45.9 },
  { provider: 'Anthropic', family: 'Claude Sonnet 5.6', effort: 'medium', cost: 0.73, index: 49.1 },
  { provider: 'Anthropic', family: 'Claude Sonnet 5.6', effort: 'high', cost: 1.40, index: 54.2 },
  { provider: 'Anthropic', family: 'Claude Sonnet 5.6', effort: 'xhigh', cost: 2.80, index: 57.4 },
  { provider: 'Anthropic', family: 'Claude Sonnet 5.6', effort: 'max', cost: 7.82, index: 59.1 },

  { provider: 'Anthropic', family: 'Claude Sonnet 5.5', effort: 'low', cost: 0.63, index: 23.1 },
  { provider: 'Anthropic', family: 'Claude Sonnet 5.5', effort: 'medium', cost: 0.94, index: 27.9 },
  { provider: 'Anthropic', family: 'Claude Sonnet 5.5', effort: 'high', cost: 1.97, index: 37.7 },
  { provider: 'Anthropic', family: 'Claude Sonnet 5.5', effort: 'xhigh', cost: 4.95, index: 46.4 },
  { provider: 'Anthropic', family: 'Claude Sonnet 5.5', effort: 'max', cost: 12.2, index: 52.0 },

  { provider: 'Anthropic', family: 'Claude Haiku 5.5', effort: 'low', cost: 0.185, index: 17.2 },
  { provider: 'Anthropic', family: 'Claude Haiku 5.5', effort: 'medium', cost: 0.465, index: 22.1 },
  { provider: 'Anthropic', family: 'Claude Haiku 5.5', effort: 'high', cost: 0.835, index: 26.3 },
  { provider: 'Anthropic', family: 'Claude Haiku 5.5', effort: 'xhigh', cost: 1.33, index: 31.2 },
  { provider: 'Anthropic', family: 'Claude Haiku 5.5', effort: 'max', cost: 2.28, index: 34.1 },

  // Google (11)
  { provider: 'Google', family: 'Gemini 4 Neon', effort: 'low', cost: 1.02, index: 38.8 },
  { provider: 'Google', family: 'Gemini 4 Neon', effort: 'medium', cost: 2.18, index: 50.5 },
  { provider: 'Google', family: 'Gemini 4 Neon', effort: 'high', cost: 4.38, index: 57.0 },
  { provider: 'Google', family: 'Gemini 4 Neon', effort: 'xhigh', cost: 7.50, index: 59.2 },

  { provider: 'Google', family: 'Gemini Helium', effort: 'low', cost: 0.21, index: 25.1 },
  { provider: 'Google', family: 'Gemini Helium', effort: 'medium', cost: 0.91, index: 40.0 },
  { provider: 'Google', family: 'Gemini Helium', effort: 'high', cost: 2.28, index: 49.9 },
  { provider: 'Google', family: 'Gemini Helium', effort: 'xhigh', cost: 3.81, index: 54.9 },

  { provider: 'Google', family: 'Gemini 4 Carbon', effort: 'low', cost: 8.01, index: 50.2 },
  { provider: 'Google', family: 'Gemini 4 Carbon', effort: 'medium', cost: 7.53, index: 53.4 },
  { provider: 'Google', family: 'Gemini 4 Carbon', effort: 'high', cost: 8.80, index: 55.1 },

  // OpenAI (20)
  { provider: 'OpenAI', family: 'GPT-6.3 Astra', effort: 'low', cost: 0.41, index: 38.7 },
  { provider: 'OpenAI', family: 'GPT-6.3 Astra', effort: 'medium', cost: 1.21, index: 53.8 },
  { provider: 'OpenAI', family: 'GPT-6.3 Astra', effort: 'high', cost: 2.41, index: 57.7 },
  { provider: 'OpenAI', family: 'GPT-6.3 Astra', effort: 'xhigh', cost: 3.37, index: 59.0 },
  { provider: 'OpenAI', family: 'GPT-6.3 Astra', effort: 'max', cost: 8.06, index: 61.5 },

  { provider: 'OpenAI', family: 'GPT-6.2 Sol', effort: 'low', cost: 0.215, index: 36.0 },
  { provider: 'OpenAI', family: 'GPT-6.2 Sol', effort: 'medium', cost: 0.475, index: 47.9 },
  { provider: 'OpenAI', family: 'GPT-6.2 Sol', effort: 'high', cost: 0.65, index: 51.1 },
  { provider: 'OpenAI', family: 'GPT-6.2 Sol', effort: 'xhigh', cost: 0.735, index: 51.9 },
  { provider: 'OpenAI', family: 'GPT-6.2 Sol', effort: 'max', cost: 1.14, index: 53.9 },

  { provider: 'OpenAI', family: 'GPT-6.1 Terra', effort: 'low', cost: 0.078, index: 25.1 },
  { provider: 'OpenAI', family: 'GPT-6.1 Terra', effort: 'medium', cost: 0.203, index: 33.7 },
  { provider: 'OpenAI', family: 'GPT-6.1 Terra', effort: 'high', cost: 0.312, index: 38.0 },
  { provider: 'OpenAI', family: 'GPT-6.1 Terra', effort: 'xhigh', cost: 0.458, index: 41.1 },
  { provider: 'OpenAI', family: 'GPT-6.1 Terra', effort: 'max', cost: 1.08, index: 47.1 },

  { provider: 'OpenAI', family: 'GPT-6 Luna', effort: 'low', cost: 0.0049, index: 8.9 },
  { provider: 'OpenAI', family: 'GPT-6 Luna', effort: 'medium', cost: 0.052, index: 16.3 },
  { provider: 'OpenAI', family: 'GPT-6 Luna', effort: 'high', cost: 0.105, index: 18.8 },
  { provider: 'OpenAI', family: 'GPT-6 Luna', effort: 'xhigh', cost: 0.16, index: 20.6 },
  { provider: 'OpenAI', family: 'GPT-6 Luna', effort: 'max', cost: 0.27, index: 24.4 },

  // DeepSeek (2)
  { provider: 'DeepSeek', family: 'DeepSeek V4.1 Flash 1214', effort: 'high', cost: 0.96, index: 35.6 },
  { provider: 'DeepSeek', family: 'DeepSeek V4.1 Flash 1214', effort: 'max', cost: 0.974, index: 37.7 },
];

export function getPlanSubsidy(family, plan) {
  const fam = FAMILY_SUBSIDIES[family];
  if (!fam) return null;
  const mult = fam.plans[plan];
  if (mult === null || mult === undefined) return null;
  return { mult, apiVal: Math.round(plan * mult) };
}

export const MODELS = RAW_MODELS.map((m, idx) => {
  const s20 = getPlanSubsidy(m.family, 20);
  const s100 = getPlanSubsidy(m.family, 100);
  const s200 = getPlanSubsidy(m.family, 200);
  return {
    ...m,
    id: `m-${idx}`,
    key: `${m.family}::${m.effort}`,
    name: `${m.family} (${m.effort})`,
    tasks20: s20 ? (20 * s20.mult) / m.cost : null,
    tasks100: s100 ? (100 * s100.mult) / m.cost : null,
    tasks200: s200 ? (200 * s200.mult) / m.cost : null,
  };
});

export const ALL_FAMILIES = Object.keys(FAMILY_SUBSIDIES);
export const VALID_MODEL_KEYS = new Set(MODELS.map((m) => m.key));
export const VALID_FAMILIES = new Set(ALL_FAMILIES);

export const MODELS_BY_FAMILY = {};
ALL_FAMILIES.forEach((fam) => {
  MODELS_BY_FAMILY[fam] = MODELS.filter((m) => m.family === fam).sort(
    (a, b) => EFFORT_ORDER.indexOf(a.effort) - EFFORT_ORDER.indexOf(b.effort)
  );
});
