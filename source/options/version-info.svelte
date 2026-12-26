<script lang="ts">
	import {
		getExtensionReleaseDate,
		toDaysAgo,
		wasReleasedLongAgo,
	} from '../helpers/extension-release-date.js';

	const {version} = chrome.runtime.getManifest();

	const releaseDate = getExtensionReleaseDate();
	const releaseAgeInDays = toDaysAgo(releaseDate);
</script>

<output>
	{version}
	{#if wasReleasedLongAgo(releaseAgeInDays)}
		— 发布于 {releaseAgeInDays} 天前。
		<a href="https://github.com/refined-github/refined-github#install">
			可能有较新版本
		</a>
	{/if}
</output>
