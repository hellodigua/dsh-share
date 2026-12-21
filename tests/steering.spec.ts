// @vitest-environment jsdom

import { describe, expect, it, vi } from 'vitest'
import { createShareCard, NoRepliesError } from '../src/client/card.ts'
import { selectedTurnsToShareMessages, type ShareMessage } from '../src/client/content.ts'
import { findTurnContent, snapshotTurnContent } from '../src/client/dom.ts'
import { createShareHtml } from '../src/client/html.ts'
import { createShareMarkdown, createShareMarkdownDownload } from '../src/client/markdown.ts'
import { DEFAULT_SHARE_SETTINGS } from '../src/client/settings.ts'

/** 选中后清空原节点，确保导出只依赖选中时的有序快照。 */
function selectTurn(body: string, turn = 1) {
  const column = document.createElement('div')
  column.innerHTML = `
    <div data-chat-flow-kind="user">Q1</div>
    ${body}
    <div data-chat-flow-kind="turn-tail"><div data-turn-tail="${turn}"></div></div>`
  const tail = column.querySelector<HTMLElement>('[data-turn-tail]')!
  const content = snapshotTurnContent(findTurnContent(tail)!)
  column.querySelectorAll('[data-chat-flow-kind]').forEach(node => node.replaceChildren())
  return { content, id: String(turn), turn }
}

/** 同时检查三种格式的消息顺序，以及是否多出空白回答。 */
async function checkExports(messages: ShareMessage[], hideProcess: boolean, expected: string, replies: number, agentOnly = false) {
  const settings = { ...DEFAULT_SHARE_SETTINGS, hideProcess, agentOnly }
  const card = createShareCard(document, messages, 'zh', settings)
  try {
    const markdown = createShareMarkdown(messages, 'zh', settings)
    const { html } = await createShareHtml(document, messages, 'zh', settings)
    const body = new DOMParser().parseFromString(html, 'text/html').body
    for (const text of [card.element.textContent, markdown, body.textContent]) {
      expect(text?.match(/[QART]\d/g)?.join(' ')).toBe(expected)
    }
    expect(card.element.querySelectorAll('[data-dsh-share-message-group="assistant"]')).toHaveLength(replies)
    expect(markdown.match(/^## DeepSeek$/gm) ?? []).toHaveLength(replies)
    expect(body.querySelectorAll('section.assistant')).toHaveLength(replies)
  } finally {
    card.dispose()
  }
}

describe('同轮补充提问的导出顺序', () => {
  it('在每次插话前分别保留最后一条正文，切换过程显示不改变快照', async () => {
    const turn = selectTurn(`
      <div data-chat-flow-kind="assistant-step">A0</div>
      <div data-chat-flow-kind="assistant-step" data-turn-process-member="true" hidden="until-found">A1</div>
      <div data-chat-flow-kind="tool-call"><span data-disclosure-row>T1</span></div>
      <div data-chat-flow-kind="steering">Q2</div>
      <div data-chat-flow-kind="assistant-step">A2</div>
      <div data-chat-flow-kind="assistant-step"><span data-turn-process-inline>R2</span><button>复制</button></div>
      <div data-chat-flow-kind="steering">Q3</div>
      <div data-chat-flow-kind="assistant-step" data-turn-process-answer="true">A3</div>`)
    const messages = selectedTurnsToShareMessages([turn])
    await checkExports(messages, false, 'A0 A1 T1 A2 R2 A3', 3, true)
    await checkExports(messages, true, 'A1 A2 A3', 3, true)
    await checkExports(messages, true, 'Q1 A1 Q2 A2 Q3 A3', 3)
    await checkExports(messages, false, 'Q1 A0 A1 T1 Q2 A2 R2 Q3 A3', 3)
  })

  it('插话前只有推理和工具调用时保留位置，隐藏过程时不生成空回复', async () => {
    const turn = selectTurn(`
      <div data-step-process><div data-step-process-content>
        <div data-chat-flow-kind="assistant-step" data-chat-group-part="reasoning">R1</div>
        <div data-chat-flow-kind="tool-call"><span data-disclosure-row>T1</span></div>
        <div data-chat-flow-kind="assistant-step"><div data-variant="think">R2</div></div>
        <div data-chat-flow-kind="tool-call"><span data-disclosure-row>T2</span></div>
      </div></div>
      <div data-chat-flow-kind="steering">Q2</div>
      <div data-chat-flow-kind="assistant-step" data-chat-group-part="reasoning">R3</div>
      <div data-chat-flow-kind="assistant-step" data-chat-group-part="response">A3</div>`)
    const messages = selectedTurnsToShareMessages([turn])
    await checkExports(messages, false, 'Q1 R1 T1 R2 T2 Q2 R3 A3', 2)
    await checkExports(messages, true, 'Q1 Q2 A3', 1)
    await checkExports(messages, true, 'A3', 1, true)
  })

  it('仅回复保留跨轮省略提示，不嵌入用户附件或修改原快照', async () => {
    const answer = '<div data-chat-flow-kind="assistant-step">A1</div>'
    const messages = selectedTurnsToShareMessages([selectTurn(answer), selectTurn(answer, 4)])
    messages[0]!.elements[0]!.innerHTML = '<img src="blob:private" alt="private-file">Q1'
    const settings = { ...DEFAULT_SHARE_SETTINGS, agentOnly: true }
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const card = createShareCard(document, messages, 'zh', settings)
    try {
      const { markdown } = await createShareMarkdownDownload(messages, 'zh', settings)
      const { html } = await createShareHtml(document, messages, 'zh', settings)
      expect(card.element.querySelectorAll('[data-dsh-share-omission]')).toHaveLength(1)
      expect(card.element.querySelector('[data-dsh-share-message-group="user"]')).toBeNull()
      for (const text of [markdown, html]) expect(text).toContain('中间省略 2 组对话')
      for (const text of [markdown, html, card.element.innerHTML]) expect(text).not.toMatch(/Q1|private-file|blob:private/)
      expect(fetchSpy).not.toHaveBeenCalled()
      expect(messages[0]!.elements[0]!.textContent).toContain('Q1')
    } finally {
      fetchSpy.mockRestore()
      card.dispose()
    }
  })

  it('隐藏过程且只有推理时拒绝生成空文件', async () => {
    const messages = selectedTurnsToShareMessages([selectTurn(
      '<div data-chat-flow-kind="assistant-step" data-chat-group-part="reasoning">R1</div>',
    )])
    const settings = { ...DEFAULT_SHARE_SETTINGS, agentOnly: true, hideProcess: true }
    expect(() => createShareCard(document, messages, 'zh', settings)).toThrow(NoRepliesError)
    await expect(createShareMarkdownDownload(messages, 'zh', settings)).rejects.toThrow(NoRepliesError)
    await expect(createShareHtml(document, messages, 'zh', settings)).rejects.toThrow(NoRepliesError)
  })

  it('连续插话和跨轮选择只在跳过完整轮次处标记省略', () => {
    const answer = '<div data-chat-flow-kind="assistant-step">A1</div>'
    const turn = selectTurn('<div data-chat-flow-kind="steering">Q2</div>' + answer, 4)
    const messages = selectedTurnsToShareMessages([selectTurn(answer, 5), turn, selectTurn(answer)])
    expect(messages.map(message => message.turn)).toEqual([1, 1, 4, 4, 4, 5, 5])
    expect(messages.map(message => message.order)).toEqual([2, 3, 8, 9, 10, 11, 12])
    expect(messages.map(message => message.omittedBefore)).toEqual([0, 0, 2, 0, 0, 0, 0])
  })
})
