<script lang="ts">
	import {brokenFeatures, styleHotfixes} from '../helpers/hotfix.js';
	import isDevelopmentVersion from '../helpers/is-development-version.js';
	import {t} from '../helpers/locale.js';

	const {enterprise = false}: {enterprise: boolean} = $props();
	const {version} = chrome.runtime.getManifest();
	let emptied = $state(false);

	// This will attempt to load the hotfixes because we do want an up-to-date options page
	let hotfixesPromise = $state(styleHotfixes.get(version));
	let brokenFeaturesPromise = $state(brokenFeatures.get());

	function refreshHotfixes(): void {
		emptied = false;
		hotfixesPromise = styleHotfixes.getFresh(version);
		brokenFeaturesPromise = brokenFeatures.getFresh();
	}

	function emptyHotfixes(): void {
		hotfixesPromise = styleHotfixes.setCached('', version);
		brokenFeaturesPromise = brokenFeatures.setCached([]);
		emptied = true;
	}
</script>
<p>{
		t(
			'In order to address severe issues as quickly as possible, Refined GitHub loads a list of disabled features and temporary CSS fixes. ',
			'为尽快修复严重问题，Refined GitHub 加载已禁用的功能列表和临时 CSS 修复。 ',
		)
	}<a href="https://github.com/refined-github/yolo">{
		t(' More info. ', ' 了解详情。 ')
	}</a>
</p>
{#if isDevelopmentVersion()}
	<p>{
		t(
			'Hotfixes are not applied in the development version.',
			'开发版不应用临时修复。',
		)
	}</p>
{:else if enterprise}
	<p>{
		t(
			'Hotfixes are not applied to GitHub Enterprise.',
			'GitHub Enterprise 不应用临时修复。',
		)
	}</p>
{:else}
	<p>
		<button type="button" onclick={refreshHotfixes}>{
			t(' Update hotfixes ', ' 更新临时修复 ')
		}</button>
		<button type="button" onclick={emptyHotfixes}>{
			t(' Empty hotfixes ', ' 清空临时修复 ')
		}</button>
	</p>
	<p hidden={!emptied} class="error-banner">{
		t(
			' ✅ Hotfixes have been emptied and will stay empty until the next auto-update in a few hours. ',
			' ✅ 已清空临时修复，几小时后的下一次自动更新前不会恢复。 ',
		)
	}</p>
	<h3>{t('CSS hotfixes', 'CSS 临时修复')}</h3>
	<p>
		{#await hotfixesPromise then hotfixes}
			{#if hotfixes}
				<textarea readonly class="text-monospace text-code"
				>{hotfixes}</textarea>
			{:else}
				<textarea readonly class="text-italics"
				>{t("No hotfixes needed for this version! 🎉", "当前版本无需临时修复！ 🎉")}</textarea>
			{/if}
		{/await}
	</p>
	<h3>{t('Disabled features', '已禁用功能')}</h3>
	<p>
		{#await brokenFeaturesPromise then features}
			{#if features.length > 0}
				<textarea readonly class="text-monospace"
				>{
						features.map(line => line.join(' ')).join('\n')
					}</textarea>
			{:else}
				<textarea readonly class="text-italics"
				>{t("No broken features found in cache. This may be indicative of a hotfix loading failure, the list is never empty if you've ever opened github.com", "缓存中未找到故障功能，可能表示临时修复加载失败。若曾打开 github.com，该列表正常情况下不为空。")}</textarea>
			{/if}
		{/await}
	</p>
{/if}
