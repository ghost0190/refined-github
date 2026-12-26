<script lang="ts">
	import {$$optional as querySelectorAllOptional} from 'select-dom';

	import {featuresMeta, importedFeatures} from '../feature-data.js';
	import {is} from '../helpers/css-selectors.js';
	import highlightText from '../helpers/highlight-text.js';
	import {brokenFeatures} from '../helpers/hotfix.js';
	import {currentLanguage, t} from '../helpers/locale.js';
	import FeatureItem from './feature-item.svelte';
	import {
		getFeatureSearchText,
		getSearchKeywords,
		localizeDescription,
	} from './feature-search.js';

	let filterText = $state('');
	let list = $state<HTMLElement>();
	const keywords = $derived(getSearchKeywords(filterText));
	// This will attempt to load the hotfixes because we do want an up-to-date options page
	const hotfixesPromise = brokenFeatures.get();

	// Pre-filter valid imported features
	const activeFeatures = featuresMeta.filter(feature =>
		importedFeatures.includes(feature.id)
	);

	// Highlight the matches after the DOM has been filtered
	$effect(() => {
		// Firefox <140 lacks the Custom Highlight API
		if (!list || !('highlights' in CSS)) {
			return;
		}

		// `keywords` is read here, not inside the helper, so the effect keeps reacting to it even when no item is visible
		return highlightText(
			'feature-search',
			querySelectorAllOptional(
				':scope .feature-item:not([hidden]) ' + is(
					'.feature-name',
					'.description',
				),
				list,
			),
			keywords,
		);
	});
</script>

<p>
	<input
		type="text"
		placeholder={t('Find features', '搜索功能（支持中文或英文 ID）')}
		spellcheck="false"
		autocomplete="off"
		autocapitalize="off"
		bind:value={filterText}
	>
	<small style:opacity="80%">{
		t(
			' Use the "Identify feature" section below if you can\'t find what you\'re looking for. ',
			' 找不到功能？请使用下方的“识别功能”。 ',
		)
	}</small>
</p>

{#await hotfixesPromise then fixes}
	<div class="js-features" bind:this={list}>
		{#each activeFeatures as feature (feature.id)}
			{
				const searchText = $derived(
					getFeatureSearchText(feature.id, feature.description),
				)
			}
			{
				const hotfixIssue = $derived(
					fixes.find(([hotfixId]) => hotfixId === feature.id)?.[1],
				)
			}

			<div
				id={feature.id}
				class="feature-item"
				data-text={searchText}
				hidden={keywords.some(word => !searchText.includes(word))}
			>
				<FeatureItem
					id={feature.id}
					description={localizeDescription(feature.id, feature.description, currentLanguage())}
					screenshot={feature.screenshot}
					hotfixIssue={hotfixIssue}
				/>
			</div>
		{/each}
	</div>
{/await}

<style>
	.feature-item:not([hidden]) {
		display: flex;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 0 0.4em;
		padding: 0.5em 0;
	}

	.feature-item:first-of-type {
		padding-top: 0;
	}

	@keyframes blink-border {
		50% {
			outline-color: #1f6feb;
		}
	}

	.feature-item:target {
		outline: solid 2px transparent;
		border-radius: var(--border-radius);
		animation-name: blink-border;
		animation-duration: 1.5s;
		animation-iteration-count: 2;
		scroll-margin-top: 64px;
	}
</style>
