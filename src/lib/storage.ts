import type { Options } from '$lib/types';
let allowedTabId: number | null = null;

export async function getAllowedTabId(): Promise<number | null> {
	let tabId = allowedTabId;
	if (tabId) {
		return tabId;
	}

	try {
		// need to fetch from storage in case the service worker goes inactive (30 sec timeout)
		const { allowedTabId } = await browser.storage.local.get('allowedTabId');
		tabId = allowedTabId as number | null;
	} catch (error) {
		console.error(error);
	}

	return tabId;
}

export async function setAllowedTabId(tabId: number | null): Promise<void> {
	try {
		allowedTabId = tabId;
		await browser.storage.local.set({ allowedTabId });
	} catch (error) {
		console.error(error);
	}
}

export async function getOptions(): Promise<Options | Record<string, never>> {
	try {
		const { options = {} } = await browser.storage.local.get('options');
		const opts = options as Options;
		opts.clearOnActivate ??= true;
		return opts;
	} catch (error) {
		console.error(error);
		return {};
	}
}
