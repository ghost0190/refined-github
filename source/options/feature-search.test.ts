import {describe, expect, it} from 'vitest';

import featuresMeta from '../../build/__snapshots__/features-meta.json' with {type: 'json'};
import descriptionsZh from './feature-descriptions.zh-CN.json' with {type: 'json'};
import {getFeatureSearchText, getSearchKeywords, localizeDescription} from './feature-search.js';

describe('Simplified Chinese feature localization', () => {
	it('provides a translation for every upstream feature without changing its identifier', () => {
		expect(Object.keys(descriptionsZh).toSorted()).toEqual(featuresMeta.map(feature => feature.id).toSorted());
		for (const feature of featuresMeta) {
			expect(localizeDescription(feature.id, feature.description, 'en')).toBe(feature.description);
			expect(localizeDescription(feature.id, feature.description, 'zh-CN')).toMatch(/\p{Script=Han}/u);
		}
	});
	it('keeps the English description for any future unknown feature', () => {
		expect(localizeDescription('future-feature', 'English fallback')).toBe('English fallback');
	});
	it('supports Chinese, English ID and mixed-language searches', () => {
		const text = getFeatureSearchText('actions-run-removal', 'Lets you cancel or delete workflow runs.');
		for (const query of ['工作流', 'actions-run-removal', 'workflow', '工作流 Actions']) {
			expect(getSearchKeywords(query).every(word => text.includes(word))).toBe(true);
		}

		expect(getSearchKeywords('无法找到').every(word => text.includes(word))).toBe(false);
		expect(getSearchKeywords('  , ')).toEqual([]);
	});
});
