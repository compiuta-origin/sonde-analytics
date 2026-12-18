export type PricingTier = 'free' | 'pro' | 'enterprise';

export interface ModelVariant {
  id: string; // OpenRouter model ID
  name: string; // Display name for this variant
}

export interface ModelFamilyConfig {
  id: string; // Family ID (e.g., 'openai')
  name: string; // Family Display Name (e.g., 'OpenAI GPT')
  provider: string;
  description: string;
  // Preferred OpenRouter provider order for this family (first = highest priority)
  preferred_providers?: string[];
  // Map plans to specific models
  plans: {
    free: ModelVariant;
    pro: ModelVariant;
    enterprise: ModelVariant;
  };
}

export const MODEL_FAMILIES_CONFIG: ModelFamilyConfig[] = [
  {
    id: 'anthropic',
    name: 'Claude',
    provider: 'Anthropic',
    description: "Anthropic's Claude models.",
    preferred_providers: ['Anthropic'],
    plans: {
      free: { id: 'anthropic/claude-haiku-5.5', name: 'Claude Haiku 5.5' },
      pro: { id: 'anthropic/claude-sonnet-5.5', name: 'Claude Sonnet 5.5' },
      enterprise: {
        id: 'anthropic/claude-sonnet-5.5',
        name: 'Claude Sonnet 5.5',
      },
    },
  },
  {
    id: 'openai',
    name: 'GPT',
    provider: 'OpenAI',
    description: "OpenAI's flagship GPT models.",
    preferred_providers: ['OpenAI'],
    plans: {
      free: { id: 'openai/gpt-6-luna', name: 'GPT-6 Luna' },
      pro: { id: 'openai/gpt-6.3-astra', name: 'GPT-6.3 Astra' },
      enterprise: { id: 'openai/gpt-6.3-astra', name: 'GPT-6.3 Astra' },
    },
  },
  {
    id: 'google',
    name: 'Gemini',
    provider: 'Google',
    description: "Google's multimodal Gemini models.",
    plans: {
      free: { id: 'google/gemini-4-hydrogen', name: 'Gemini 4 Hydrogen' },
      pro: { id: 'google/gemini-4-argon', name: 'Gemini 4 Argon' },
      enterprise: { id: 'google/gemini-4-argon', name: 'Gemini 4 Argon' },
    },
  },
  {
    id: 'xai',
    name: 'Grok',
    provider: 'xAI',
    description: "xAI's Grok models with real-time knowledge.",
    plans: {
      free: { id: 'x-ai/grok-4.7', name: 'Grok 4.7' },
      pro: { id: 'x-ai/grok-4.7', name: 'Grok 4.7' },
      enterprise: { id: 'x-ai/grok-4.7', name: 'Grok 4.7' },
    },
  },
  {
    id: 'mistral',
    name: 'Mistral',
    provider: 'Mistral AI',
    description: "Mistral AI's efficient and open-weight models.",
    plans: {
      free: { id: 'mistralai/mistral-5-nano', name: 'Mistral 5 Nano' },
      pro: { id: 'mistralai/mistral-5-flash', name: 'Mistral 5 Flash' },
      enterprise: { id: 'mistralai/mistral-5-flash', name: 'Mistral 5 Flash' },
    },
  },
  {
    id: 'qwen',
    name: 'Qwen',
    provider: 'Alibaba Cloud',
    description: "Alibaba Cloud's Qwen models.",
    plans: {
      free: { id: 'qwen/qwen4-35b-a3b', name: 'Qwen4 35B A3B' },
      pro: { id: 'qwen/qwen4-max', name: 'Qwen4 Max' },
      enterprise: { id: 'qwen/qwen4-max', name: 'Qwen4 Max' },
    },
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    provider: 'DeepSeek',
    description: "DeepSeek's coding and reasoning models.",
    plans: {
      free: {
        id: 'deepseek/deepseek-v4.1-flash-1214',
        name: 'DeepSeek V4.1 Flash',
      },
      pro: { id: 'deepseek/deepseek-v4-pro-0813', name: 'DeepSeek V4 Pro' },
      enterprise: {
        id: 'deepseek/deepseek-v4-pro-0813',
        name: 'DeepSeek V4 Pro',
      },
    },
  },
  {
    id: 'xiaomi',
    name: 'Xiaomi',
    provider: 'Xiaomi',
    description: "Xiaomi's lightweight models.",
    plans: {
      free: { id: 'xiaomi/mimo-v2.6-flash', name: 'MiMo V2.6 Flash' },
      pro: { id: 'xiaomi/mimo-v2.6-pro', name: 'MiMo V2.6 Pro' },
      enterprise: { id: 'xiaomi/mimo-v2.6-pro', name: 'MiMo V2.6 Pro' },
    },
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    provider: 'Perplexity',
    description: "Perplexity's search-optimized models.",
    plans: {
      free: { id: 'perplexity/sonar', name: 'Sonar' },
      pro: {
        id: 'perplexity/sonar-deep-research',
        name: 'Sonar Deep Research',
      },
      enterprise: {
        id: 'perplexity/sonar-deep-research',
        name: 'Sonar Deep Research',
      },
    },
  },
  {
    id: 'meta',
    name: 'Muse',
    provider: 'Meta',
    description: "Meta's Muse models.",
    plans: {
      free: { id: 'meta/muse-spark-1.3', name: 'Muse Spark 1.3' },
      pro: { id: 'meta/muse-ember-1.1', name: 'Muse Ember 1.1' },
      enterprise: { id: 'meta/muse-ember-1.1', name: 'Muse Ember 1.1' },
    },
  },
];

// For saved prompts, replace retired models at the lowest tier that offered them.
// Keep their original names for historical runs.
export const LEGACY_MODELS: ReadonlyMap<
  string,
  readonly [familyId: string, tier: PricingTier, name: string]
> = new Map([
  ['anthropic/claude-haiku-4.5', ['anthropic', 'free', 'Claude Haiku 4.5']],
  ['anthropic/claude-sonnet-4.6', ['anthropic', 'pro', 'Claude Sonnet 4.6']],
  ['openai/gpt-5-nano', ['openai', 'free', 'GPT-5 Nano']],
  ['openai/gpt-5.2', ['openai', 'pro', 'GPT-5.2']],
  ['google/gemini-3-flash-preview', ['google', 'free', 'Gemini 3 Flash']],
  ['google/gemini-3.1-pro-preview', ['google', 'pro', 'Gemini 3.1 Pro']],
  ['x-ai/grok-4.1-fast', ['xai', 'free', 'Grok 4.1 Fast']],
  ['x-ai/grok-4', ['xai', 'pro', 'Grok 4']],
  ['mistralai/ministral-8b-2512', ['mistral', 'free', 'Ministral 8B']],
  ['mistralai/ministral-14b-2512', ['mistral', 'pro', 'Ministral 14B']],
  ['qwen/qwen3.5-flash-02-23', ['qwen', 'free', 'Qwen3.5 Flash']],
  ['qwen/qwen3-max-thinking', ['qwen', 'pro', 'Qwen3 Max Thinking']],
  ['deepseek/deepseek-v3.2', ['deepseek', 'free', 'DeepSeek v3.2']],
  ['xiaomi/mimo-v2-flash', ['xiaomi', 'free', 'MiMo v2 Flash']],
  ['meta-llama/llama-4-scout', ['meta', 'free', 'Llama 4 Scout']],
  ['meta-llama/llama-4-maverick', ['meta', 'pro', 'Llama 4 Maverick']],
]);

export function getCurrentModelId(modelId: string): string {
  const legacyModel = LEGACY_MODELS.get(modelId);
  if (!legacyModel) return modelId;

  const [familyId, tier] = legacyModel;
  return getModelForTier(familyId, tier).id;
}

export function getModelForTier(familyId: string, tier: string): ModelVariant {
  const family = MODEL_FAMILIES_CONFIG.find((f) => f.id === familyId);
  if (!family) {
    return { id: familyId, name: familyId };
  }

  if (tier === 'enterprise') return family.plans.enterprise;
  if (tier === 'pro') return family.plans.pro;
  return family.plans.free;
}
