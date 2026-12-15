// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from 'vitest'
import { createShareMarkdown } from '../src/client/markdown.ts'
import type { ShareMessage } from '../src/client/content.ts'

afterEach(() => { vi.unstubAllGlobals() })

function user(turn: number, order: number, omittedBefore = 0): ShareMessage {
  const prompt = document.createElement('div')
  prompt.innerHTML = `<p>问题 ${turn}</p><ul><li>列表项</li></ul>`
  prompt.dataset.chatFlowKind = 'user'
  return { elements: [prompt], omittedBefore, order, role: 'user', turn }
}

function assistant(turn: number, order: number, omittedBefore = 0, process = false): ShareMessage {
  const intermediate = document.createElement('div')
  intermediate.dataset.chatFlowKind = 'assistant-step'
  intermediate.innerHTML = '<div data-variant="think">Think 过程</div><p>中间回答</p>'
  const tool = document.createElement('div')
  tool.dataset.chatFlowKind = 'tool-call'
  tool.innerHTML = '<div data-disclosure-row><span>Bash</span><span>pnpm test</span></div>'
  const answer = document.createElement('div')
  answer.dataset.chatFlowKind = 'assistant-step'
  answer.innerHTML = `<article><p>回答 ${turn}</p><pre><code class="language-ts">const value = ${turn}</code></pre></article>`
  return {
    elements: process ? [intermediate, tool, answer] : [answer],
    omittedBefore,
    order,
    role: 'assistant',
    turn,
  }
}

describe('Markdown 导出', () => {
  it('按问答组保留角色、列表、代码块和工具摘要，并标记不连续选择', async () => {
    const { markdown } = await createShareMarkdown([
      user(1, 2),
      assistant(1, 3, 0, true),
      user(3, 6, 1),
      assistant(3, 7),
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: false })

    expect(markdown).toContain('# 对话分享')
    expect(markdown.match(/## 用户/g)).toHaveLength(2)
    expect(markdown.match(/## DeepSeek/g)).toHaveLength(2)
    expect(markdown).toMatch(/-\s+列表项/)
    expect(markdown).toContain('```ts')
    expect(markdown).toContain('> Bash · pnpm test')
    expect(markdown).toContain('> 中间省略 1 组对话')
    expect(markdown.indexOf('问题 1')).toBeLessThan(markdown.indexOf('回答 3'))
  })

  it('把图片预览按钮中的 blob 附件内嵌到 Markdown，导出后不再依赖原会话地址', async () => {
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: vi.fn(() => 'blob:dsh-share-attachment') })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() })
    vi.stubGlobal('fetch', vi.fn(async () => new Response(new Uint8Array([1, 2, 3]), {
      headers: { 'content-type': 'image/webp' },
    })))
    const element = document.createElement('div')
    element.dataset.chatFlowKind = 'user'
    element.innerHTML = '<button type="button" class="frame" data-variant="single"><img src="blob:dsh-share-attachment" alt="截图"></button><button>复制</button>'

    const { markdown, missingImages } = await createShareMarkdown([
      { elements: [element], role: 'user', turn: 1, order: 1, omittedBefore: 0 },
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: false })

    expect(missingImages).toBe(0)
    expect(markdown).toContain('![截图](data:image/webp;base64,AQID)')
    expect(markdown).not.toContain('blob:dsh-share-attachment')
    expect(markdown).not.toContain('复制')
    expect(markdown).not.toContain('<button')
  })

  it('保留普通 HTTPS 图片链接，不额外请求外部资源', async () => {
    const fetcher = vi.fn()
    vi.stubGlobal('fetch', fetcher)
    const element = document.createElement('div')
    element.innerHTML = '<img src="https://example.org/photo.webp" alt="外链图片">'

    const result = await createShareMarkdown([
      { elements: [element], role: 'user', turn: 1, order: 1, omittedBefore: 0 },
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: false })

    expect(fetcher).not.toHaveBeenCalled()
    expect(result.markdown).toContain('![外链图片](https://example.org/photo.webp)')
    expect(result.missingImages).toBe(0)
  })

  it('图片读取失败或超过限制时在 Markdown 中留下明确占位', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(new Uint8Array(8 * 1024 * 1024 + 1), {
      headers: { 'content-type': 'image/png' },
    })))
    const element = document.createElement('div')
    element.innerHTML = '<p>保留正文</p><img src="blob:dsh-share-too-large" alt="大图">'

    const result = await createShareMarkdown([
      { elements: [element], role: 'user', turn: 1, order: 1, omittedBefore: 0 },
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: false })

    expect(result.missingImages).toBe(1)
    expect(result.markdown).toContain('保留正文')
    expect(result.markdown).toContain('[图片未能内嵌]')
    expect(result.markdown).not.toContain('![大图]')
    expect(result.markdown).not.toContain('blob:dsh-share-too-large')
  })

  it('图片读取失败时在 Markdown 中留下明确占位', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('Network unavailable') }))
    const element = document.createElement('div')
    element.innerHTML = '<p>保留正文</p><img src="blob:dsh-share-unavailable" alt="不可用">'

    const result = await createShareMarkdown([
      { elements: [element], role: 'user', turn: 1, order: 1, omittedBefore: 0 },
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: false })

    expect(result.missingImages).toBe(1)
    expect(result.markdown).toContain('保留正文')
    expect(result.markdown).toContain('[图片未能内嵌]')
    expect(result.markdown).not.toContain('blob:dsh-share-unavailable')
  })

  it('宿主图片加载失败时在 Markdown 中留下静态占位', async () => {
    const element = document.createElement('div')
    element.innerHTML = '<button type="button" class="R_Yw7q_error" data-variant="single">图片加载失败，点击重试</button>'

    const result = await createShareMarkdown([
      { elements: [element], role: 'user', turn: 1, order: 1, omittedBefore: 0 },
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: false })

    expect(result.missingImages).toBe(0)
    expect(result.markdown).toContain('加载失败')
    expect(result.markdown).not.toContain('点击重试')
    expect(result.markdown).not.toContain('<button')
  })

  it('底层转换器仍能处理单独的用户或回答片段', async () => {
    const { markdown: onlyUser } = await createShareMarkdown([
      user(2, 4),
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: false })
    const { markdown: onlyAssistant } = await createShareMarkdown([
      assistant(2, 5),
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: false })

    expect(onlyUser).toContain('## 用户')
    expect(onlyUser).not.toContain('## DeepSeek')
    expect(onlyAssistant).toContain('## DeepSeek')
    expect(onlyAssistant).not.toContain('## 用户')
  })

  it('不展示过程时同步移除 Think、工具调用和中间回答', async () => {
    const { markdown } = await createShareMarkdown([
      assistant(1, 3, 0, true),
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: true })

    expect(markdown).toContain('回答 1')
    expect(markdown).not.toContain('Think')
    expect(markdown).not.toContain('Bash')
    expect(markdown).not.toContain('中间回答')
  })

  it('按 alpha.3 的过程成员标记保留展开状态下的最终回答', async () => {
    const message = assistant(2, 5, 0, true)
    const [intermediate, tool, answer] = message.elements
    intermediate?.setAttribute('data-turn-process-member', 'true')
    tool?.setAttribute('data-turn-process-member', 'true')

    const { markdown } = await createShareMarkdown([
      message,
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: true })

    expect(markdown).toContain('回答 2')
    expect(markdown).not.toContain('Think')
    expect(markdown).not.toContain('Bash')
    expect(markdown).not.toContain('中间回答')
  })
})
