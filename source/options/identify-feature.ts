import alert from 'webext-alert';
import {isContentScriptRegistered} from 'webext-dynamic-content-scripts/utils.js';
import createContextMenu from 'webext-tools/create-context-menu.js';

import {startFeatureIdentification} from '../helpers/bisect.js';
import {t} from '../helpers/locale.js';

async function confirmAndReload(_menuInfo: unknown, tab: chrome.tabs.Tab): Promise<void> {
	if (tab.id && tab.url && await isContentScriptRegistered(tab.url)) {
		await startFeatureIdentification(new URL(tab.url).origin);
		await chrome.tabs.reload(tab.id);
	} else {
		await alert(t('Refined GitHub is not running on this page', 'Refined GitHub 未在此页面运行'));
	}
}

export default function addIdentifyFeatureContextMenu(): void {
	void createContextMenu({
		id: 'identify-feature',
		title: t('Reload page and identify feature…', '重新加载并识别功能…'),
		contexts: ['action'],
		onclick: confirmAndReload,
	});
}
