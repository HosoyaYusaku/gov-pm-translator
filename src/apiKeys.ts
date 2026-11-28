import { AI_PROVIDERS } from './ai.ts';
import type { AIProvider } from './ai';

type RemovableStorage = { removeItem(key: string): void };

export function initializeApiKeys(storage?: RemovableStorage): Record<AIProvider, string> {
  // Remove credentials left by older releases without reading them into app memory.
  try {
    const legacyStorage = storage ?? window.sessionStorage;
    for (const provider of AI_PROVIDERS) {
      legacyStorage.removeItem(`gov_pm_api_key_${provider.id}`);
    }
    legacyStorage.removeItem('gemini_api_key');
  } catch {
    // Credentials still start empty when browser storage is unavailable.
  }
  return { openai: '', gemini: '', anthropic: '' };
}
