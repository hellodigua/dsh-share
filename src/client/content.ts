import type { TurnBlock, TurnContent } from './dom.ts'

/** 一条进入各导出器的有序消息。 */
export interface ShareMessage extends TurnBlock {
  /** 与上一组所选问答之间省略的完整问答数量。 */
  omittedBefore: number
  /** 在当前会话消息中的稳定顺序。 */
  order: number
  turn: number
}

/** 选择模式保存的一轮完整问答；用户消息和回答始终关联。 */
export interface SelectedTurn {
  content: TurnContent
  id: string
  turn: number
}

/** 始终按会话顺序输出；一轮问答拆成连续的用户与回答消息供渲染器使用。 */
export function selectedTurnsToShareMessages(selected: Iterable<SelectedTurn>): ShareMessage[] {
  const ordered = [...selected].sort((left, right) => left.turn - right.turn)
  let nextOrder = 0
  return ordered.flatMap((item, index) => {
    const previous = ordered[index - 1]
    // 有插话时一轮可占用两个以上的顺序号。
    nextOrder = Math.max(item.turn * 2, nextOrder)
    const messages = turnToShareMessages(item.content, item.turn, nextOrder)
    nextOrder += messages.length
    messages[0]!.omittedBefore = previous === undefined
      ? 0
      : Math.max(0, item.turn - previous.turn - 1)
    return messages
  })
}

/** 同轮的提问、插话与回答按原顺序渲染，共用选择与分页的轮次。 */
export function turnToShareMessages(content: TurnContent, turn: number, firstOrder = turn * 2): ShareMessage[] {
  return content.blocks.map((block, index) => ({
    ...block,
    omittedBefore: 0,
    order: firstOrder + index,
    turn,
  }))
}
