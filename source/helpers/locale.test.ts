import {describe, expect, it} from 'vitest';

import {normalizePreference, resolveLanguage} from './locale.js';

describe('Extension language preferences', () => {
	it('follows Chinese browser UI languages by default', () => {
		for (const locale of ['zh-CN', 'zh_CN', 'zh', 'zh-TW', 'zh-Hant-HK']) {
			expect(resolveLanguage('auto', locale)).toBe('zh-CN');
		}
	});
	it('falls back to English for unsupported locales or invalid preferences', () => {
		for (const locale of ['en-US', 'ja', 'de-DE', '']) {
			expect(resolveLanguage(undefined, locale)).toBe('en');
		}

		expect(normalizePreference('fr')).toBe('auto');
		expect(normalizePreference({})).toBe('auto');
	});
	it('honors explicit language over browser settings', () => {
		expect(resolveLanguage('en', 'zh-CN')).toBe('en');
		expect(resolveLanguage('zh-CN', 'en-US')).toBe('zh-CN');
	});
});

describe('Storage-backed locale runtime', async () => {
	const {vi, afterEach} = await import('vitest');
	afterEach(() => {
		vi.unstubAllGlobals();
		vi.resetModules();
	});

	it('loads, persists and restores a manual override across module reloads', async () => {
		vi.resetModules();
		const stored: Record<string, unknown> = {};
		const listeners: Array<(changes: Record<string, {newValue?: unknown}>, area: string) => void> = [];
		vi.stubGlobal('chrome', {
			i18n: {
				// eslint-disable-next-line @typescript-eslint/naming-convention -- Browser API spelling.
				getUILanguage: () => 'zh-CN',
			},
			storage: {
				local: {
					get: async () => ({...stored}),
					async set(value: Record<string, unknown>) {
						Object.assign(stored, value);
						for (const listener of listeners) {
							listener(Object.fromEntries(Object.entries(value).map(([key, newValue]) => [key, {newValue}])), 'local');
						}
					},
				},
				onChanged: {
					addListener(listener: typeof listeners[number]) {
						listeners.push(listener);
					},
				},
			},
		});
		const runtime = await import('./locale.js');
		await runtime.localeReady;
		expect(runtime.t('Settings', '设置')).toBe('设置');
		await runtime.saveLanguagePreference('en');
		expect(runtime.t('Settings', '设置')).toBe('Settings');
		vi.resetModules();
		const restored = await import('./locale.js');
		await restored.localeReady;
		expect(restored.getLanguagePreference()).toBe('en');
		expect(restored.currentLanguage()).toBe('en');
		await restored.saveLanguagePreference('auto');
		expect(runtime.currentLanguage()).toBe('zh-CN');
		expect(restored.currentLanguage()).toBe('zh-CN');
	});

	it('falls back safely when the preference store is unavailable', async () => {
		vi.resetModules();
		vi.stubGlobal('chrome', {
			i18n: {
				// eslint-disable-next-line @typescript-eslint/naming-convention -- Browser API spelling.
				getUILanguage: () => 'ja',
			},
			storage: {
				local: {
					async get() {
						throw new Error('unavailable');
					},
				},
			},
		});
		const runtime = await import('./locale.js');
		await runtime.localeReady;
		expect(runtime.t('Settings', '设置')).toBe('Settings');
	});
});
