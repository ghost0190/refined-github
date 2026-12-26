<script lang="ts">
	import LinkIcon from 'octicons-plain-react/Link';

	import DomChef from '../components/dom-chef.svelte';
	import {doesBrowserActionOpenOptions} from '../helpers/feature-utils.js';
	import {t} from '../helpers/locale.js';

	const {enterprise = false}: {enterprise: boolean} = $props();
	const hidden = $derived(enterprise || doesBrowserActionOpenOptions);
</script>
{#if !hidden}
	<details id="action">
		<summary><DomChef as={LinkIcon} />{
				t(' Button link', ' 工具栏按钮链接')
			}</summary>
		<div>
			<p>{
				t(
					'You can pick what page opens when you click the Refined GitHub icon in the browser toolbar',
					'可选择点击浏览器工具栏 Refined GitHub 图标时打开的页面。',
				)
			}</p>
			<p>
				<input
					type="url"
					name="actionUrl"
					placeholder="https://example.com"
					autocomplete="off"
				>
			</p>
			<p>{
				t(
					'If left empty, clicking it will open this options page.',
					'留空时，点击图标会打开本设置页。',
				)
			}</p>
		</div>
	</details>
{/if}
