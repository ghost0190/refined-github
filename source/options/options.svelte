<svelte:options
	customElement={{
		tag: 'rgh-options',
		shadow: 'none',
		props: {
			host: {
				reflect: true,
				type: 'String',
			},
		},
	}}
/>

<script lang="ts">
	// eslint-disable-next-line import-x/no-unassigned-import -- Resolve locale before rendering the custom element.
	import '../helpers/locale-ready.js';

	import ArchiveIcon from 'octicons-plain-react/Archive';
	import BugIcon from 'octicons-plain-react/Bug';
	import FlagIcon from 'octicons-plain-react/Flag';
	import FlameIcon from 'octicons-plain-react/Flame';
	import KeyIcon from 'octicons-plain-react/Key';
	import PaintbrushIcon from 'octicons-plain-react/Paintbrush';
	import SearchIcon from 'octicons-plain-react/Search';
	import ZapIcon from 'octicons-plain-react/Zap';

	import DomChef from '../components/dom-chef.svelte';
	import {
		currentLanguage,
		getLanguagePreference,
		type LanguagePreference,
		saveLanguagePreference,
		t,
	} from '../helpers/locale.js';
	import ActionLink from './action-link.svelte';
	import BackgroundStatus from './background-status.svelte';
	import FeatureCount from './feature-count.svelte';
	import FeatureFinder from './feature-finder.svelte';
	import FeatureList from './feature-list.svelte';
	import HandleExpand from './handle-expand.svelte';
	import Header from './header.svelte';
	import HotFixes from './hot-fixes.svelte';
	import RateLink from './rate-link.svelte';
	import StorageUsage from './storage-usage.svelte';
	import TokenInputs from './token-inputs.svelte';
	import VersionInfo from './version-info.svelte';

	const {domain = 'default'} = $props();
	const enterprise = $derived(domain !== 'default');
	const optionsStorageKey = $derived.by(() =>
		domain === 'default' ? 'options' : 'options-' + domain
	);
	const host = $derived.by(() => (domain === 'default' ? 'github.com' : domain));
	let languagePreference = $state(getLanguagePreference());
	let languageError = $state(false);
	let savingLanguage = $state(false);

	async function changeLanguage(event: Event): Promise<void> {
		const select = event.currentTarget as HTMLSelectElement;
		savingLanguage = true;
		languageError = false;
		try {
			await saveLanguagePreference(select.value as LanguagePreference);
			// Reinitialize all Svelte text, options widgets and native page titles together.
			location.reload();
		} catch {
			languagePreference = getLanguagePreference();
			select.value = languagePreference;
			languageError = true;
			savingLanguage = false;
		}
	}
	document.documentElement.lang = currentLanguage();
	document.title = t('Refined GitHub options', 'Refined GitHub 设置');
</script>

<Header title="Refined GitHub" withVersion>
	<p>{t(' Visit the ', ' 查看')}<a
			href="https://github.com/refined-github/refined-github/wiki"
		>{t('wiki', ' Wiki')}</a>{
			t(
				' to learn about debugging and GitHub Enterprise. ',
				'，了解调试与 GitHub Enterprise。',
			)
		}<a
			href="https://github.com/refined-github/refined-github/releases#rgh-subscribe"
		>{t('Subscribe to the releases', '订阅发行版')}</a>{
			t(' to follow updates. You can ', '以获取更新；也可以')
		}<RateLink>{t('rate Refined GitHub', '评价 Refined GitHub')}</RateLink>{
			t(' to help others find it. Follow or sponsor ', '，或关注、赞助 ')
		}<a href="https://github.com/sponsors/fregante">@fregante</a>{
			t(' if Refined GitHub helps you work more efficiently. 🍻 ', '。 ')
		}</p>
</Header>

<div class="content" id="rgh-language-settings">
	<p>
		<label for="rgh-language">{t('Display language', '显示语言')} /
			Language</label>
		<select
			id="rgh-language"
			value={languagePreference}
			onchange={changeLanguage}
			disabled={savingLanguage}
		>
			<option value="auto">跟随浏览器 / Browser default</option>
			<option value="zh-CN">简体中文</option>
			<option value="en">English</option>
		</select>
		<small>{
			t(
				'Applies to the extension. Refresh GitHub tabs to update existing controls.',
				'适用于扩展本身。刷新 GitHub 标签页以更新已有控件。',
			)
		}</small>
	</p>
	{#if languageError}<p role="alert">{
			t('Could not save language. Try again.', '无法保存语言，请重试。')
		}</p>{/if}
</div>

<form id="options-form" class="detail-view-container">
	<!-- Captures and ignores native enter-to-submit action -->
	<button type="submit" hidden>{t('Capture Submit', '拦截提交')}</button>

	<BackgroundStatus />

	<HandleExpand>
		<details id="token">
			<summary><DomChef as={KeyIcon} />{
					t(' Personal token', ' 个人访问令牌')
				}</summary>
			<!-- Keep this URL in sync with welcome.svelte -->
			<p>{t(' You should ', ' 建议 ')}<a
					id="personal-token-link"
					href={`https://${host}/settings/tokens/new?description=Refined%20GitHub&scopes=repo,read:project,workflow&default_expires_at=none`}
				>{t(' generate a token ', ' 生成令牌 ')}</a>{
					t(
						' to ensure that every feature works correctly. You can read more about the token on ',
						' 以确保各项功能正确运行。关于令牌的更多说明，请参阅 ',
					)
				}<a
					href="https://github.com/refined-github/refined-github/wiki/Security"
				>{t('the wiki.', 'Wiki。')}</a>
			</p>
			<p><strong>{
					t(
						'Token-less usage is not officially supported.',
						'上游未正式支持不使用令牌的方式。',
					)
				}</strong></p>
			<TokenInputs {host} />
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="toggle-all" hidden>
			<summary><DomChef as={FlagIcon} />{
					t(' Toggle all features', ' 批量开关功能')
				}</summary>
			<p>{
				t(
					' If you\'re trying to identify a feature, please use "Identify feature" instead. Refined GitHub only implements lightweight features that are helpful to most people, even if they\'re tiny improvements. They\'re meant to "blend in" and fill in the gaps of GitHub\'s interface. ',
					' 若想确定具体是哪项功能造成页面变化，请使用“识别功能”。本扩展以多数用户受益的轻量改进为主，旨在融入并补充 GitHub 原生界面。 ',
				)
			}</p>
			<p>{
				t(
					" If you want to go through and only select a few improvements, you'll miss out on the best parts of Refined GitHub. Also note that new features will still be enabled by default and that some CSS-only refinements cannot be disabled. ",
					' 如果仅选择少数改进，可能错过其他有用功能。新功能仍会默认启用，部分纯 CSS 优化无法单独禁用。 ',
				)
			}</p>
			<p>
				<button id="disable-all-features" type="button">{
					t('Disable all features', '全部关闭')
				}</button>
				<button id="enable-all-features" type="button">{
					t('Enable all features', '全部启用')
				}</button>
			</p>
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="features">
			<!-- No space, there's a colon after "Features" -->
			<summary><DomChef as={ZapIcon} />{
					t('Features', '功能列表')
				}<FeatureCount /></summary>
			<FeatureList />
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="bisect">
			<summary><DomChef as={SearchIcon} />{
					t(' Identify feature', ' 识别功能')
				}</summary>
			<FeatureFinder />
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="css">
			<summary><DomChef as={PaintbrushIcon} />{
					t(' Custom CSS', ' 自定义 CSS')
				}</summary>
			<p>{
				t(
					'Like a userstyle, useful to undo unwanted style changes',
					'类似用户样式，可用来撤销不希望保留的样式变化。',
				)
			}</p>

			<!-- eslint-disable-next-line @html-eslint/require-input-label -->
			<p>
				<textarea
					class="monospace-field text-code"
					name="customCss"
					rows="2"
					spellcheck="false"
				></textarea>
			</p>

			<p>{t(' Options storage: ', ' 设置存储： ')}<StorageUsage
					area="sync"
					item={optionsStorageKey}
				/>
			</p>

			<p>{
					t(' When the storage is full, the options ', ' 存储空间耗尽后，设置 ')
				}<a href="https://github.com/fregante/webext-options-sync/issues/27">{
					t(' will stop being saved ', ' 将无法保存 ')
				}</a>{
					t(
						'. If you need to use a lot of CSS, use a dedicated userstyle extension. ',
						'. 如果需要大量 CSS，请使用专门的用户样式扩展。 ',
					)
				}</p>
		</details>
	</HandleExpand>

	<HandleExpand>
		<ActionLink {enterprise} />
	</HandleExpand>

	<HandleExpand>
		<details id="debugging">
			<summary><DomChef as={BugIcon} />{t(' Debugging', ' 调试')}</summary>

			<p>
				<label>
					<input type="checkbox" name="logging" />{
						t(
							' Show the features enabled on each page in the console ',
							' 在控制台显示各页面已启用的功能 ',
						)
					}</label>
			</p>

			<p>
				<label>
					<input type="checkbox" name="logHttp" />{
						t(' Log API calls in the console ', ' 在控制台记录 API 调用 ')
					}</label>
			</p>

			<p>{t(' Options storage: ', ' 设置存储： ')}<StorageUsage
					area="sync"
					item={optionsStorageKey}
				/>
				<br />{t(' Cache storage: ', ' 缓存存储： ')}<StorageUsage
					area="local"
				/>
				<br />{
					t(' Refined Github version: ', ' Refined GitHub 版本： ')
				}<VersionInfo />
			</p>

			<p>
				<button id="clear-cache" type="button">{
					t('Clear cache', '清除缓存')
				}</button>
			</p>

			<p>
				<!-- Native link that looks like a button (to blend in better). Don't @ me -->
				<button type="submit" form="welcome-page-link">{
					t(' Open welcome page ', ' 打开欢迎页面 ')
				}</button>
			</p>

			<p>
				<button type="submit" form="graphql-page-link">{
					t(' Open GraphQL tester ', ' 打开 GraphQL 测试工具 ')
				}</button>
			</p>

			<p>
				<button id="toggle-all-features" type="button">{
					t(' Toggle all features… ', ' 批量开关功能… ')
				}</button>
			</p>
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="hotfixes">
			<summary><DomChef as={FlameIcon} />{t(' Hotfixes', ' 临时修复')}</summary>
			<HotFixes {enterprise} />
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="export">
			<summary><DomChef as={ArchiveIcon} />{
					t(' Export options', ' 导入与导出设置')
				}</summary>

			<p>{
				t(
					" You can export and import options across browsers and devices via a JSON file. If you're a GitHub Enterprise user, you will need to export each domain separately. ",
					' 可使用 JSON 文件在浏览器和设备之间导入或导出设置。GitHub Enterprise 用户需要分别导出各域名的设置。 ',
				)
			}</p>

			<p>
				<strong>{t('Note', '注意：')}</strong>{
					t(
						' that your options include your access token if provided. ',
						'若已设置访问令牌，导出的文件也包含令牌。 ',
					)
				}</p>

			<p>
				<button type="button" class="js-export">{t('Export', '导出')}</button>
				<button type="button" class="js-import">{t('Import', '导入')}</button>
			</p>
		</details>
	</HandleExpand>
</form>

<!-- Native link that looks like a button (to blend in better). Don't @ me -->
<form
	id="welcome-page-link"
	action="./welcome.html"
	method="get"
	target="_blank"
></form>
<form
	id="graphql-page-link"
	action="./graphql.html"
	method="get"
	target="_blank"
></form>

<style>
	#rgh-language-settings {
		margin: 1em auto;
		max-width: var(--content-width);
		padding-inline: var(--viewport-margin);
	}
	#rgh-language-settings select {
		margin-inline: 0.5em;
	}
	#rgh-language-settings small {
		display: block;
		margin-top: 0.5em;
	}
</style>
