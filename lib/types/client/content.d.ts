import type { TurnBlock, TurnContent } from './dom.ts';
/** 一条进入各导出器的有序消息。 */
export interface ShareMessage extends TurnBlock {
    /** 与上一组所选问答之间省略的完整问答数量。 */
    omittedBefore: number;
    /** 在当前会话消息中的稳定顺序。 */
    order: number;
    turn: number;
}
/** 选择模式保存的一轮完整问答；用户消息和回答始终关联。 */
export interface SelectedTurn {
    content: TurnContent;
    id: string;
    turn: number;
}
/** 始终按会话顺序输出；一轮问答拆成连续的用户与回答消息供渲染器使用。 */
export declare function selectedTurnsToShareMessages(selected: Iterable<SelectedTurn>): ShareMessage[];
/** 同轮的提问、插话与回答按原顺序渲染，共用选择与分页的轮次。 */
export declare function turnToShareMessages(content: TurnContent, turn: number, firstOrder?: number): ShareMessage[];
//# sourceMappingURL=content.d.ts.map