<script lang="ts">
	import {
		getExtensionReleaseDate,
		toDaysAgo,
		wasReleasedLongAgo,
	} from '../helpers/extension-release-date.js';
	import {t} from '../helpers/locale.js';

	const {version} = chrome.runtime.getManifest();

	const releaseDate = getExtensionReleaseDate();
	const releaseAgeInDays = toDaysAgo(releaseDate);
</script>

<output>
	{version}
	{#if wasReleasedLongAgo(releaseAgeInDays)}{t(' — Released ', ' — 发布于 ')}{
			releaseAgeInDays
		}{t(' days ago. ', ' 天前。 ')}<a
			href="https://github.com/refined-github/refined-github#install"
		>{t(' A newer version may be available ', ' 可能有较新版本 ')}</a>
	{/if}
</output>
