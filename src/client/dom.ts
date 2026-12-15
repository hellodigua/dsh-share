import { saveExportTheme } from './export-theme.ts'

export const TURN_TAIL_SELECTOR = '[data-turn-tail]'
export const TURN_FLOW_SELECTOR = '[data-chat-flow-kind="turn-tail"]'

export interface TurnBlock {
  role: 'user' | 'assistant'
  elements: HTMLElement[]
}

export interface TurnContent {
  blocks: TurnBlock[]
  prompts: HTMLElement[]
  answers: HTMLElement[]
  tail: HTMLElement
}

/** 导出以片段顺序为准，选择锚点与公开的分类列表复用同一批节点。 */
function turnContent(blocks: TurnBlock[], tail: HTMLElement): TurnContent {
  return {
    blocks,
    prompts: blocks.flatMap(block => block.role === 'user' ? block.elements : []),
    answers: blocks.flatMap(block => block.role === 'assistant' ? block.elements : []),
    tail,
  }
}

export interface RenderedTurn {
  content: TurnContent
  turn: number
}

/** 立即克隆消息节点，后续滚动卸载原 DOM 也不会影响导出。 */
export function snapshotElements(elements: readonly HTMLElement[]): HTMLElement[] {
  return elements.map(element => {
    const snapshot = element.cloneNode(true) as HTMLElement
    for (const owned of snapshot.querySelectorAll(
      '[data-dsh-share-select-region], [data-dsh-share-selection-footer]',
    )) {
      owned.remove()
    }
    for (const node of [snapshot, ...snapshot.querySelectorAll<HTMLElement>('*')]) {
      delete node.dataset.dshShareSelectAnchor
      delete node.dataset.dshShareSelectContent
      delete node.dataset.dshShareSelectRangeRoot
      delete node.dataset.dshShareSelectTurnId
    }
    saveExportTheme(element, snapshot)
    return snapshot
  })
}

/**
 * 在用户勾选一轮时立即保存消息节点，避免后续滚动加载或视图切换影响导出内容。
 * tail 保留原节点引用，只用于判断会话顺序；真正渲染的问答均使用脱离页面的副本。
 */
export function snapshotTurnContent(content: TurnContent): TurnContent {
  return turnContent(content.blocks.map(block => ({
    role: block.role,
    elements: snapshotElements(block.elements),
  })), content.tail)
}

/**
 * 这里集中保存当前 DSH 页面结构的假设，方便上游 DOM 调整后只改一个地方。
 * 从 turn-tail 回溯到本轮 user，并展开过程分组中的消息座位，保留原始顺序。
 */
export function findTurnContent(tail: HTMLElement): TurnContent | undefined {
  const flowTail = tail.closest<HTMLElement>(TURN_FLOW_SELECTOR)
  if (!flowTail) return undefined

  const blocks: TurnBlock[] = []
  let answers: HTMLElement[] = []
  let sibling = flowTail.previousElementSibling

  while (sibling instanceof HTMLElement) {
    const kind = sibling.dataset.chatFlowKind

    if (kind === 'assistant-step' || kind === 'tool-call') {
      answers.unshift(sibling)
    } else if (sibling.hasAttribute('data-step-process')) {
      const members = sibling.querySelectorAll<HTMLElement>(
        '[data-step-process-content] > [data-chat-flow-kind]',
      )
      answers.unshift(...[...members].filter(member =>
        member.dataset.chatFlowKind === 'assistant-step' || member.dataset.chatFlowKind === 'tool-call',
      ))
    } else if (kind === 'steering' || kind === 'user') {
      if (answers.length) blocks.push({ role: 'assistant', elements: answers })
      blocks.push({ role: 'user', elements: [sibling] })
      if (kind === 'user') {
        const content = turnContent(blocks.reverse(), tail)
        return content.answers.length ? content : undefined
      }
      answers = []
    } else if (kind === 'turn-tail') {
      break
    }

    sibling = sibling.previousElementSibling
  }

  return undefined
}

/** 从官方 assistant-actions 插槽渲染的按钮定位并收集当前轮内容。 */
export function findTurnContentFromAction(action: HTMLElement): TurnContent | undefined {
  const tail = action.closest<HTMLElement>(TURN_TAIL_SELECTOR)
  return tail ? findTurnContent(tail) : undefined
}

/** 收集当前会话页面中已经渲染并完成的轮次，按 DSH 原始 turn 排序。 */
export function findRenderedTurns(root: ParentNode): RenderedTurn[] {
  return [...root.querySelectorAll<HTMLElement>(TURN_TAIL_SELECTOR)]
    .map((tail): RenderedTurn | undefined => {
      const turn = Number(tail.dataset.turnTail)
      if (!Number.isFinite(turn)) return undefined
      const content = findTurnContent(tail)
      return content ? { content, turn } : undefined
    })
    .filter((item): item is RenderedTurn => item !== undefined)
    .sort((left, right) => left.turn - right.turn)
}
