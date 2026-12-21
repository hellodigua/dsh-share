import { type ShareLocale } from './i18n.ts';
import { type ShareSettings } from './settings.ts';
/**
 * Keep per-node inline styles bounded while preserving the visual properties
 * used by the share card. html-to-image otherwise inlines all ~1,000 computed
 * properties on every cloned node.
 */
export declare const SHARE_IMAGE_STYLE_PROPERTIES: readonly ["display", "box-sizing", "width", "height", "max-width", "margin", "padding", "position", "inset-block", "inset-inline", "overflow", "object-fit", "table-layout", "gap", "flex-flow", "place-content", "place-items", "border", "border-block", "border-block-start", "border-block-end", "border-inline", "border-left", "border-collapse", "border-radius", "box-shadow", "corner-shape", "background-color", "color", "color-scheme", "opacity", "fill", "stroke", "font", "font-size", "letter-spacing", "text-align", "vertical-align", "white-space", "word-break", "overflow-wrap", "text-overflow", "text-autospace", "-webkit-font-smoothing", "list-style"];
export type ImageRenderer = (element: HTMLElement) => Promise<Blob | Blob[]>;
export declare function renderShareImage(element: HTMLElement): Promise<Blob | Blob[]>;
export declare function downloadMarkdownFile(document: Document, markdown: string, title?: string): void;
/** 下载独立HTML文档，给宿主留出读取Blob的时间。 */
export declare function downloadHtmlFile(document: Document, html: string, title?: string): void;
interface PreviewDialogOptions {
    getConversationTitle?(): string | undefined;
    getLocale(): ShareLocale;
    onSettingsChange(settings: ShareSettings): void;
    onDismiss(): void;
}
export declare class PreviewDialog {
    private readonly document;
    private readonly options;
    readonly element: HTMLDialogElement;
    private readonly title;
    private readonly image;
    private readonly message;
    private readonly status;
    private readonly copyButton;
    private readonly downloadButton;
    private readonly downloadAllButton;
    private readonly directSingleTurnInput;
    private readonly hideProcessInput;
    private readonly agentOnlyInput;
    private readonly choiceButtons;
    private readonly storage?;
    private currentSettings;
    private currentDirectSingleTurn;
    private blob?;
    private objectUrl?;
    private pages;
    private pageUrls;
    private pageIndex;
    private archiveJob?;
    private readonly pager;
    private readonly previousPage;
    private readonly nextPage;
    private readonly pageLabel;
    constructor(document: Document, options: PreviewDialogOptions);
    get settings(): ShareSettings;
    /** 两处内容开关共用同一设置；切换范围时立即丢弃旧图片，避免误导出。 */
    setContentOptions(options: Partial<Pick<ShareSettings, 'hideProcess' | 'agentOnly'>>): void;
    get directSingleTurn(): boolean;
    /** 弹窗会跨语言切换复用；每次显示前都从 DSH 官方 locale 刷新静态文案。 */
    private updateCopy;
    showLoading(turnCount: number, preservePreview?: boolean, selectionExport?: boolean): void;
    /** 设置连续变化时先保留当前预览，只更新轻量状态；图片稍后统一重算。 */
    showPendingUpdate(): void;
    /** 先在独立 img 中完成解码，再原位替换当前预览，避免出现空白帧。 */
    showResult(result: Blob | Blob[], isCurrent?: () => boolean): Promise<boolean>;
    private selectPage;
    showError(preservePreview?: boolean, message?: string): void;
    private waitForImage;
    private nextFrame;
    destroy(): void;
    private open;
    private close;
    private createChoice;
    private updateControlState;
    private clearResult;
    private clearImageResult;
    private copy;
    private download;
    private cancelArchive;
    /** 一次保存全部分页，避免多次自动下载被宿主丢弃。 */
    private downloadAll;
}
export {};
//# sourceMappingURL=preview-dialog.d.ts.map