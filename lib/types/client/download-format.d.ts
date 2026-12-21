import { type ShareLocale } from './i18n.ts';
import type { ShareSettings } from './settings.ts';
export type DownloadFormat = 'markdown' | 'html';
type ContentOptions = Pick<ShareSettings, 'agentOnly' | 'hideProcess'>;
interface FormatProps {
    locale: ShareLocale;
    count: number;
    settings: ContentOptions;
    onContentChange(options: Partial<ContentOptions>): void;
    onCancel(): void;
    onDownload(format: DownloadFormat): Promise<void>;
}
/** 在独立节点挂载宿主React菜单，仅在输入变化时更新，避免观察器回环。 */
export declare function mountDownloadFormat(element: HTMLElement, onContentChange: FormatProps['onContentChange'], onCancel: FormatProps['onCancel'], onDownload: FormatProps['onDownload']): {
    update(locale: ShareLocale, count: number, settings: ContentOptions): void;
    dispose(): void;
};
export {};
//# sourceMappingURL=download-format.d.ts.map