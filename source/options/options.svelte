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
	import ArchiveIcon from 'octicons-plain-react/Archive';
	import BugIcon from 'octicons-plain-react/Bug';
	import FlagIcon from 'octicons-plain-react/Flag';
	import FlameIcon from 'octicons-plain-react/Flame';
	import KeyIcon from 'octicons-plain-react/Key';
	import PaintbrushIcon from 'octicons-plain-react/Paintbrush';
	import SearchIcon from 'octicons-plain-react/Search';
	import ZapIcon from 'octicons-plain-react/Zap';

	import DomChef from '../components/dom-chef.svelte';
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
</script>

<Header title="Refined GitHub" withVersion>
	<p>
		查看<a href="https://github.com/refined-github/refined-github/wiki"> Wiki</a>，了解调试与 GitHub Enterprise。<a href="https://github.com/refined-github/refined-github/releases#rgh-subscribe">订阅发行版</a>以获取更新；也可以<RateLink>评价 Refined GitHub</RateLink>，或关注、赞助 <a href="https://github.com/sponsors/fregante">@fregante</a>。
	</p>
</Header>

<form id="options-form" class="detail-view-container">
	<!-- Captures and ignores native enter-to-submit action -->
	<button type="submit" hidden>拦截提交</button>

	<BackgroundStatus />

	<HandleExpand>
		<details id="token">
			<summary><DomChef as={KeyIcon} /> 个人访问令牌</summary>
			<!-- Keep this URL in sync with welcome.svelte -->
			<p>
				建议
				<a
					id="personal-token-link"
					href={`https://${host}/settings/tokens/new?description=Refined%20GitHub&scopes=repo,read:project,workflow&default_expires_at=none`}
				>
					生成令牌
				</a>
				以确保各项功能正确运行。关于令牌的更多说明，请参阅
				<a href="https://github.com/refined-github/refined-github/wiki/Security"
				>Wiki。</a>
			</p>
			<p><strong>上游未正式支持不使用令牌的方式。</strong></p>
			<TokenInputs {host} />
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="toggle-all" hidden>
			<summary><DomChef as={FlagIcon} /> 批量开关功能</summary>
			<p>
				若想确定具体是哪项功能造成页面变化，请使用“识别功能”。本扩展以多数用户受益的轻量改进为主，旨在融入并补充 GitHub 原生界面。
			</p>
			<p>
				如果仅选择少数改进，可能错过其他有用功能。新功能仍会默认启用，部分纯 CSS 优化无法单独禁用。
			</p>
			<p>
				<button id="disable-all-features" type="button"
				>全部关闭</button>
				<button id="enable-all-features" type="button"
				>全部启用</button>
			</p>
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="features">
			<!-- No space, there's a colon after "Features" -->
			<summary><DomChef as={ZapIcon} />功能列表<FeatureCount /></summary>
			<FeatureList />
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="bisect">
			<summary><DomChef as={SearchIcon} /> 识别功能</summary>
			<FeatureFinder />
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="css">
			<summary><DomChef as={PaintbrushIcon} /> 自定义 CSS</summary>
			<p>类似用户样式，可用来撤销不希望保留的样式变化。</p>

			<!-- eslint-disable-next-line @html-eslint/require-input-label -->
			<p>
				<textarea
					class="monospace-field text-code"
					name="customCss"
					rows="2"
					spellcheck="false"
				></textarea>
			</p>

			<p>
				设置存储：
				<StorageUsage
					area="sync"
					item={optionsStorageKey}
				/>
			</p>

			<p>
				存储空间耗尽后，设置
				<a href="https://github.com/fregante/webext-options-sync/issues/27">
					将无法保存
				</a>. 如果需要大量 CSS，请使用专门的用户样式扩展。
			</p>
		</details>
	</HandleExpand>

	<HandleExpand>
		<ActionLink {enterprise} />
	</HandleExpand>

	<HandleExpand>
		<details id="debugging">
			<summary><DomChef as={BugIcon} /> 调试</summary>

			<p>
				<label>
					<input type="checkbox" name="logging" />
					在控制台显示各页面已启用的功能
				</label>
			</p>

			<p>
				<label>
					<input type="checkbox" name="logHttp" />
					在控制台记录 API 调用
				</label>
			</p>

			<p>
				设置存储：
				<StorageUsage area="sync" item={optionsStorageKey} />
				<br />
				缓存存储：
				<StorageUsage area="local" />
				<br />
				Refined GitHub 版本：
				<VersionInfo />
			</p>

			<p>
				<button id="clear-cache" type="button">清除缓存</button>
			</p>

			<p>
				<!-- Native link that looks like a button (to blend in better). Don't @ me -->
				<button type="submit" form="welcome-page-link">
					打开欢迎页面
				</button>
			</p>

			<p>
				<button type="submit" form="graphql-page-link">
					打开 GraphQL 测试工具
				</button>
			</p>

			<p>
				<button id="toggle-all-features" type="button">
					批量开关功能…
				</button>
			</p>
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="hotfixes">
			<summary><DomChef as={FlameIcon} /> 临时修复</summary>
			<HotFixes {enterprise} />
		</details>
	</HandleExpand>

	<HandleExpand>
		<details id="export">
			<summary><DomChef as={ArchiveIcon} /> 导入与导出设置</summary>

			<p>
				可使用 JSON 文件在浏览器和设备之间导入或导出设置。GitHub Enterprise 用户需要分别导出各域名的设置。
			</p>

			<p>
				<strong>注意：</strong>若已设置访问令牌，导出的文件也包含令牌。
			</p>

			<p>
				<button type="button" class="js-export">导出</button>
				<button type="button" class="js-import">导入</button>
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
