import type { ShareMessage } from './content.ts';
import { type ShareSettings } from './settings.ts';
export interface ShareCard {
    element: HTMLElement;
    dispose(): void;
}
export declare function cloneShareMessage(source: HTMLElement, locale: 'zh' | 'en', hideReasoning?: boolean): HTMLElement;
/** 已选内容经筛选后没有可导出的 Agent 回复。 */
export declare class NoRepliesError extends Error {
}
/** 按同一规则为 PNG、Markdown 和 HTML 生成可见消息副本。 */
export declare function cloneShareMessages(messages: readonly ShareMessage[], locale: 'zh' | 'en', { hideProcess, agentOnly }: Pick<ShareSettings, 'hideProcess' | 'agentOnly'>): ShareMessage[];
export declare function createShareCard(document: Document, messages: readonly ShareMessage[], locale: 'zh' | 'en', settings?: ShareSettings): ShareCard;
//# sourceMappingURL=card.d.ts.map