import type { ShareMessage } from './content.ts';
import type { ShareSettings } from './settings.ts';
/** 同步生成 Markdown，保留图片原地址，不读取附件。 */
export declare function createShareMarkdown(messages: readonly ShareMessage[], locale: 'zh' | 'en', settings: ShareSettings): string;
/** 下载时先在消息副本里内嵌临时图片，再生成 Markdown 并报告缺图数量。 */
export declare function createShareMarkdownDownload(messages: readonly ShareMessage[], locale: 'zh' | 'en', settings: ShareSettings): Promise<{
    markdown: string;
    missingImages: number;
}>;
//# sourceMappingURL=markdown.d.ts.map