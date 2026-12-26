// Simplified Chinese descriptions remain presentation-only: stable feature IDs and storage keys are untouched.
import descriptionsZh from './feature-descriptions.zh-CN.json' with {type: 'json'};

export function localizeDescription(id: string, description: string): string {
	return descriptionsZh[id as keyof typeof descriptionsZh] ?? description;
}

export function getSearchKeywords(query: string): string[] {
	return query.toLowerCase().replaceAll(/[^\p{L}\p{N}_-]/gu, ' ').split(/\s+/).filter(Boolean);
}

export function getFeatureSearchText(id: string, description: string): string {
	return `${id} ${description} ${localizeDescription(id, description)}`.toLowerCase();
}
