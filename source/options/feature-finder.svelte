<script lang="ts">
	import {startFeatureIdentification} from '../helpers/bisect.js';
	import {t} from '../helpers/locale.js';

	let disabled = $state(false);
	let showMessage = $state(false);

	async function findFeature(): Promise<void> {
		await startFeatureIdentification();

		disabled = true;
		setTimeout(() => {
			disabled = false;
		}, 10_000);

		showMessage = true;
	}
</script>

<p>{
	t(
		' This process will help you identify what Refined GitHub feature is making changes or causing issues on GitHub. ',
		' 此流程可帮助确定 Refined GitHub 哪项功能修改了页面或导致异常。 ',
	)
}</p>
<p>
	<button {disabled} onclick={findFeature}>{
		t('Start process to identify feature…', '开始识别功能…')
	}</button>
</p>
{#if showMessage}
	<p>{
		t(
			' Visit the GitHub page where you want to find the feature and refresh it to see the instructions. You can navigate to any page, but don’t use multiple tabs. ',
			' 打开需要排查的 GitHub 页面并刷新，按说明操作。可以在不同页面之间切换，但请勿同时使用多个标签页。 ',
		)
	}</p>
{/if}
