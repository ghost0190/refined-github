<script lang="ts">
	import {messageRuntime} from 'webext-msg';

	import delay from '../helpers/delay.js';
	import {t} from '../helpers/locale.js';

	const ping = Promise.race([
		// eslint-disable-next-line unicorn/prefer-await -- Readability
		messageRuntime({ping: true}).catch(() => undefined),
		delay(500),
	]);
</script>

{#await ping then response}
	{#if response !== 'pong'}
		<p class="error-banner">{
				t(
					' It seems that the background page failed to load. This breaks some features. Please ',
					' 后台页面加载失败，部分功能可能无法使用。请 ',
				)
			}<a
				href="https://github.com/refined-github/refined-github/issues/new?template=1_bug_report.yml"
			>{t('report it', '报告问题')}</a>.
		</p>
	{/if}
{/await}
