// Simplified Chinese descriptions remain presentation-only: stable feature IDs and storage keys are untouched.
import type {Language} from '../helpers/locale.js';
import descriptionsZh from './feature-descriptions.zh-CN.json' with {type: 'json'};

export function localizeDescription(id: string, description: string, language: Language = 'zh-CN'): string {
	return language === 'en' ? description : descriptionsZh[id as keyof typeof descriptionsZh] ?? description;
}

export function getSearchKeywords(query: string): string[] {
	return query.toLowerCase().replaceAll(/[^\p{Letter}\p{Number}\-_]/gu, ' ').split(/\s+/).filter(Boolean);
}

export function getFeatureSearchText(id: string, description: string): string {
	return `${id} ${description} ${localizeDescription(id, description, 'zh-CN')}`.toLowerCase();
}
