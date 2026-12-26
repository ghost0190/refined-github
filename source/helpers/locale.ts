export type Language = 'en' | 'zh-CN';
export type LanguagePreference = 'auto' | Language;

// Global preference, deliberately separate from domain-specific GitHub options and tokens.
export const languageStorageKey = 'rghLanguage';

export function normalizePreference(value: unknown): LanguagePreference {
	return value === 'en' || value === 'zh-CN' ? value : 'auto';
}

export function resolveLanguage(preference: unknown, uiLanguage: string): Language {
	const selected = normalizePreference(preference);
	if (selected !== 'auto') {
		return selected;
	}

	// Browser UI languages in the Chinese family use this fork's Simplified Chinese catalog.
	return /^zh(?:-|$)/i.test(uiLanguage.replaceAll('_', '-')) ? 'zh-CN' : 'en';
}

function browserLanguage(): string {
	return globalThis.chrome?.i18n?.getUILanguage?.() ?? globalThis.navigator?.language ?? 'en';
}

let preference: LanguagePreference = 'auto';
let revision = 0;
const listeners = new Set<() => void>();

function updatePreference(value: unknown): void {
	preference = normalizePreference(value);
	for (const listener of listeners) {
		listener();
	}
}

// A storage change can race the initial read. Never overwrite a newer event with an old value.
globalThis.chrome?.storage?.onChanged?.addListener((changes, area) => {
	const change = changes[languageStorageKey];
	if (area !== 'local' || !change) {
		return;
	}

	revision++;
	updatePreference(change.newValue);
});

export const localeReady = (async () => {
	const initialRevision = revision;
	try {
		const stored = await globalThis.chrome?.storage?.local?.get(languageStorageKey);
		if (revision === initialRevision) {
			updatePreference(stored?.[languageStorageKey]);
		}
	} catch {
		// Reading an unavailable store must not keep the extension from loading.
	}
})();

export function getLanguagePreference(): LanguagePreference {
	return preference;
}

export function currentLanguage(): Language {
	return resolveLanguage(preference, browserLanguage());
}

export function t(english: string, chinese: string): string {
	return currentLanguage() === 'zh-CN' ? chinese : english;
}

export async function saveLanguagePreference(value: LanguagePreference): Promise<void> {
	const selected = normalizePreference(value);
	await chrome.storage.local.set({[languageStorageKey]: selected});
	updatePreference(selected);
}

export function onLanguageChange(listener: () => void): () => void {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
