<script lang="ts">
	import LinkIcon from 'octicons-plain-react/Link';

	import DomChef from '../components/dom-chef.svelte';
	import {doesBrowserActionOpenOptions} from '../helpers/feature-utils.js';

	const {enterprise = false}: {enterprise: boolean} = $props();
	const hidden = $derived(enterprise || doesBrowserActionOpenOptions);
</script>
{#if !hidden}
	<details id="action">
		<summary><DomChef as={LinkIcon} /> 工具栏按钮链接</summary>
		<div>
			<p>可选择点击浏览器工具栏 Refined GitHub 图标时打开的页面。</p>
			<p>
				<input
					type="url"
					name="actionUrl"
					placeholder="https://example.com"
					autocomplete="off"
				>
			</p>
			<p>留空时，点击图标会打开本设置页。</p>
		</div>
	</details>
{/if}
