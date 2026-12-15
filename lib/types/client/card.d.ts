import type { ShareMessage } from './content.ts';
import { type ShareSettings } from './settings.ts';
export interface ShareCard {
    element: HTMLElement;
    dispose(): void;
}
export declare function cloneShareMessage(source: HTMLElement, locale: 'zh' | 'en', hideReasoning?: boolean): HTMLElement;
/** 按同一规则为 PNG、Markdown 和 HTML 生成可见消息副本。 */
export declare function cloneShareMessages(messages: readonly ShareMessage[], locale: 'zh' | 'en', hideProcess: boolean): ShareMessage[];
export declare function createShareCard(document: Document, messages: readonly ShareMessage[], locale: 'zh' | 'en', settings?: ShareSettings): ShareCard;
//# sourceMappingURL=card.d.ts.map