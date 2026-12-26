import webextAlert from 'webext-alert';
import {isContentScriptRegistered} from 'webext-dynamic-content-scripts/utils.js';
import {StorageItem} from 'webext-storage';
import createContextMenu from 'webext-tools/create-context-menu.js';

import {t} from '../helpers/locale.js';

// Always Firefox… https://developer.mozilla.org/docs/Mozilla/Add-ons/WebExtensions/API/storage/StorageArea/setAccessLevel
// Don't use `isFirefox` - #9065
const area = chrome.storage.session?.setAccessLevel === undefined ? 'local' : 'session';

export const contentScriptToggle = new StorageItem('contentScript', {
	area,
	defaultValue: true,
});

async function reload(_: unknown, tab: chrome.tabs.Tab): Promise<void> {
	if (tab.id && tab.url && await isContentScriptRegistered(tab.url)) {
		await contentScriptToggle.set(false);
		await chrome.tabs.reload(tab.id);
	} else {
		// TODO: Use https://github.com/fregante/webext-events/issues/31 to disable the item instead
		await webextAlert(t('Refined GitHub is already not running on this page', 'Refined GitHub 未在此页面运行'));
	}
}

export default function addReloadWithoutContentScripts(): void {
	void chrome.storage.session.setAccessLevel?.({accessLevel: 'TRUSTED_AND_UNTRUSTED_CONTEXTS'});

	void createContextMenu({
		id: 'reload-without-content-scripts',
		title: t('Reload without Refined GitHub', '重新加载且停用 Refined GitHub'),
		contexts: ['action'],
		onclick: reload,
	});
}
