import { PluginSettingTab, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorsSettingItems, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { PRO_UI } from './pro';
import type PdfReplyExportPlugin from './main';
import { helloSettingItems } from './hello/settings';

export class PdfReplyExportSettingTab extends PluginSettingTab {
	constructor(app: ConstructorParameters<typeof PluginSettingTab>[0], public plugin: PdfReplyExportPlugin) { super(app, plugin); }
	getSettingDefinitions(): SettingDefinitionItem[] {
		// The product rows, then the "More from NoteMods" card (packages/hello).
		return [...this.productSettingDefinitions(), ...helloSettingItems()];
	}

	productSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				name: 'Pro catalog value',
				visible: () => !this.plugin.pro || proNoticeKind(this.plugin.pro) === 'pitch',
				render: (setting: Setting) => {
					setting.settingEl.empty();
					renderProValueCard(setting.settingEl, {
						pluginId: 'pdf-reply-export',
						surface: 'settings',
						detail: PRO_UI.proSummary,
						proFeatures: [
							'Filter exported PDF replies by specific annotation authors',
							'Filter review notes using saved annotation date ranges',
							'Batch export review notes across an entire selected PDF folder',
						],
					});
				},
			},
			...(this.plugin.pro ? sponsorsSettingItems(this.plugin.pro, PRO_UI).flatMap((item) => 'type' in item && item.type === 'group' ? item.items ?? [] : [item]) : []),
		];
	}
}
