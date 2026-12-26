<script lang="ts">
	import {closestElement} from 'select-dom';
	import {onMount, tick} from 'svelte';
	import {assertError} from 'ts-extras';

	import DomChef from '../components/dom-chef.svelte';
	import {t} from '../helpers/locale.js';
	import {getFeatureUrl} from '../helpers/rgh-links.js';
	import {allowOnlyPaste, copyText} from './paste-only.js';
	import {
		apiFeaturesUrl,
		defaultIcon,
		getScopeState,
		SCOPE_ICON,
		type ScopeState,
		STANDARD_SCOPES,
	} from './token-input-scopes.js';
	import {
		checkToken,
		getApiUrl,
		TokenExpiredError,
		type TokenValidation,
	} from './validate-token.js';

	const {host, index, revealed, last, reveal, removeAt, registerField}: {
		host?: string;
		index: number;
		revealed: number; // Highest visible index
		last: boolean;
		reveal: (_index: number) => void;
		removeAt: (_index: number) => void;
		registerField: (_index: number, _field: HTMLInputElement) => void;
	} = $props();

	const initialMagicValue = ' '; // Initial non-empty value to avoid validation on first run
	let tokenField: HTMLInputElement;
	let tokenValue = $state(initialMagicValue);
	const isEmpty = $derived(tokenValue.trim() === '');
	const shown = $derived(!isEmpty || index <= revealed);
	const active = $derived(revealed === index);
	const compact = $derived(revealed > 0);

	let copied = $state(false);

	onMount(() => {
		registerField(index, tokenField);
	});

	async function remove(): Promise<void> {
		removeAt(index);
		await tick();
		if (shown) {
			tokenField.focus();
		}
	}

	async function copy(): Promise<void> {
		await copyText(tokenValue);
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 1500);
	}

	function expandTokenSection(): void {
		closestElement('details', tokenField).open = true;
	}

	async function validateToken(
		value: string,
	): Promise<TokenValidation | undefined> {
		// Silence first run
		if (value === initialMagicValue) {
			return;
		}

		if (value === '') {
			// Only expand if it's the first field
			if (shown) {
				expandTokenSection();
			}

			// Exit validation, never attempt for ''
			return;
		}

		try {
			return await checkToken(getApiUrl(host), value);
		} catch (error) {
			assertError(error);
			expandTokenSection();
			throw error instanceof TokenExpiredError
				? error
				: new Error(
					t(`${error.message} (expired?)`, `${error.message} （可能已过期）`),
					{cause: error},
				);
		}
	}

	const tokenPromise = $derived(validateToken(tokenValue));
	// eslint-disable-next-line unicorn/prefer-await -- Readability
	const settled = $derived(tokenPromise.catch(() => undefined));
	$effect(() => {
		if (!isEmpty) {
			reveal(index);
		}
	});
</script>

{#snippet validationIcon(state?: ScopeState, title?: string)}
	{const {Icon, color} = $derived(state ? SCOPE_ICON[state] : defaultIcon)}
	<span {title}>
		<DomChef as={Icon} style={{color}} />
	</span>
{/snippet}

{#snippet scopesList(scopes?: string[])}
	{#each STANDARD_SCOPES as scope (scope)}
		<li>
			{@render validationIcon(getScopeState(scope, scopes))}
			{#if scope === 'valid_token'}{t(' The token enables ', ' 令牌允许')}<a
					href={apiFeaturesUrl}
				>{t('some features', '部分功能')}</a>{t(' to ', '')}<strong>{
					t('read', '读取')
				}</strong>{
					t(' data from public repositories ', '公开仓库的数据 ')
				}{:else if scope === 'public_repo'}{t(' The ', '')}<code
				>public_repo</code>{t(' scope lets them ', ' 权限允许这些功能')}<strong
				>{t('edit', '修改')}</strong>{
					t(' your public repositories ', '你的公开仓库 ')
				}{:else if scope === 'repo'}{t(' The ', '')}<code>repo</code>{
					t(' scope lets them ', ' 权限也允许这些功能')
				}<strong>{t('edit private', '修改私有')}</strong>{
					t(' repositories as well ', '仓库 ')
				}{:else if scope === 'read:project'}{t(' The ', '')}<code
				>read:project</code>{
					t(
						' scope lets them determine if a repo/org uses projects ',
						' 权限允许识别仓库或组织是否使用 Projects ',
					)
				}{:else if scope === 'workflow'}{t(' The ', '')}<code>workflow</code>{
					t(' scope lets them ', ' 权限允许')
				}<strong>{t('edit workflow files', '修改工作流文件')}</strong>
				<code>.github/workflows/*.yml</code>
			{/if}
		</li>
	{/each}
	{#if scopes?.includes('delete_repo')}
		<li>
			{@render validationIcon('valid')}{t(' The ', '')}<code>delete_repo</code>{
				t(' scope enables ', ' 权限启用 ')
			}<a
				href={getFeatureUrl('quick-repo-deletion' as string & {feature: true})}
			>quick-repo-deletion</a>
		</li>
	{/if}
{/snippet}

{#snippet compactScopesList(scopes?: string[])}
	<span class="compact-scopes" aria-label={t('Token scopes', '令牌权限范围')}>
		{#each STANDARD_SCOPES as scope (scope)}
			{@render validationIcon(getScopeState(scope, scopes), scope)}
		{/each}
		{#if scopes?.includes('delete_repo')}
			{@render validationIcon('valid', 'delete_repo')}
		{/if}
	</span>
{/snippet}

<fieldset hidden={!shown}>
	{#await settled then result}
		<!-- No `name`: every named input in the form is saved to the storage -->
		<input type="hidden" autocomplete="username" value={result?.user} />
	{/await}
	<!-- Only invites pasting, then it's hidden. It stays in the form to be saved -->
	<input
		bind:this={tokenField}
		bind:value={tokenValue}
		hidden={!isEmpty}
		type="text"
		name="personalToken[]"
		placeholder={t('Paste token', '粘贴令牌')}
		spellcheck="false"
		autocomplete="off"
		autocapitalize="off"
		size="20"
		onbeforeinput={allowOnlyPaste}
	/>
	{#if compact && !isEmpty}
		{#await settled}
			{@render compactScopesList()}
		{:then result}
			{@render compactScopesList(result?.scopes)}
		{/await}
	{/if}
	{#await tokenPromise}
		<span>{t('Validating…', '正在验证…')}</span>
	{:then result}
		<span>
			{result?.message ?? ''}
		</span>
	{:catch error}
		<span>
			{@render validationIcon('invalid')}
			{error.message}
		</span>
	{/await}
	{#if !isEmpty}
		<button type="button" onclick={copy}>
			{copied ? t('Copied', '已复制') : t('Copy token', '复制令牌')}
		</button>
		<button type="button" onclick={remove}>{t('Remove', '移除')}</button>
	{/if}
	{#if active && !last}
		{#await settled then result}
			{#if result}
				<button type="button" onclick={() => reveal(index + 1)}>{
					t(' Add user ', ' 添加用户 ')
				}</button>
			{/if}
		{/await}
	{/if}
</fieldset>

{#if active}
	<ul>
		{#await settled}
			{@render scopesList()}
		{:then result}
			{@render scopesList(compact ? undefined : result?.scopes)}
		{/await}
	</ul>
{/if}

<style>
	fieldset {
		margin: 0;
		padding: 0;
		border: none;
		margin-bottom: 1em;
	}

	fieldset :global(.octicon),
	li :global(.octicon) {
		vertical-align: middle;
	}

	code {
		padding: 0.15em 0.2em;
		border-radius: 0.375em;
		background: color-mix(in srgb, currentColor 8%, transparent);
		font-size: 0.8em;
	}

	.compact-scopes {
		display: inline-flex;
		gap: 0.2em;
		align-items: center;
	}
</style>
