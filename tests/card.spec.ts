// @vitest-environment jsdom

import { afterEach, describe, expect, it } from 'vitest'
import { SHARE_DARK_BACKGROUND, SHARE_LIGHT_BACKGROUND } from '../src/client/background.ts'
import { cloneShareMessage, createShareCard } from '../src/client/card.ts'
import type { ShareMessage } from '../src/client/content.ts'
import { STYLE_TEXT } from '../src/client/styles.ts'

it.each([false, true])('fallback HARNESS 徽标前景背景分离，暗色=%s', (dark) => {
  document.body.toggleAttribute('data-ds-dark-theme', dark)
  const card = createShareCard(document, [], 'zh')
  const badge = card.element.querySelector<HTMLElement>('[data-dsh-share-badge]')!
  expect(badge.style.color).toBe('rgb(255, 255, 255)')
  expect(badge.style.background).toBe('rgb(17, 24, 39)')
  card.dispose()
})

function pair(
  prompt: HTMLElement,
  answers: HTMLElement[],
  turn = 1,
): ShareMessage[] {
  return [
    { elements: [prompt], omittedBefore: 0, order: turn * 2, role: 'user', turn },
    { elements: answers, omittedBefore: 0, order: turn * 2 + 1, role: 'assistant', turn },
  ]
}

afterEach(() => {
  document.body.innerHTML = ''
  document.body.removeAttribute('data-ds-dark-theme')
})

describe('分享图片卡片', () => {
  it('行内代码为文字单独保留宽度，不影响原消息、长文本折行或多行代码块', () => {
    const style = document.createElement('style')
    style.textContent = `
      .markdown code { box-sizing: border-box; }
      .markdown :not(pre) > code { display: inline-flex; border: .5px solid; padding: 0 5px; overflow-wrap: anywhere; }
    ` + STYLE_TEXT
    document.head.append(style)
    const source = document.createElement('div')
    source.className = 'markdown'
    source.innerHTML = '<ul><li><code>USD</code>、<code>$21.94</code></li></ul><pre><code>first\nsecond</code></pre>'
    document.body.append(source)
    const card = createShareCard(document, [{ role: 'assistant', turn: 1, order: 1, omittedBefore: 0, elements: [source] }], 'zh')
    try {
      expect(getComputedStyle(source.querySelector('code')!).boxSizing).toBe('border-box')
      const page = card.element.cloneNode(true) as HTMLElement
      card.element.after(page)
      for (const copy of [card.element, page]) {
        const inline = copy.querySelectorAll('li code')
        expect([...inline].map(code => code.textContent)).toEqual(['USD', '$21.94'])
        for (const code of inline) {
          const computed = getComputedStyle(code)
          expect(computed.boxSizing).toBe('content-box')
          expect(computed.display).toBe('inline-flex')
          expect(computed.overflowWrap).toBe('anywhere')
          expect(computed.whiteSpace).not.toBe('nowrap')
        }
        expect(getComputedStyle(copy.querySelector('pre code')!).boxSizing).toBe('border-box')
        expect(copy.querySelector('pre code')!.textContent).toBe('first\nsecond')
      }
    } finally {
      card.dispose()
      style.remove()
    }
  })

  it('导出表格约束换行和单元格宽度，解除固定行高且不修改源表格', () => {
    const style = document.createElement('style')
    style.textContent = '.host-table :is(th, td, tr) { white-space: nowrap; height: 480px; }\n' + STYLE_TEXT
    document.head.append(style)
    const source = document.createElement('div')
    source.innerHTML = '<table class="host-table"><thead><tr><th>内容</th></tr></thead><tbody><tr><td>长文本WithoutSpaces</td></tr></tbody></table>'
    document.body.append(source)
    const card = createShareCard(document, [{ role: 'assistant', turn: 1, order: 1, omittedBefore: 0, elements: [source] }], 'zh')
    try {
      expect(getComputedStyle(source.querySelector('td')!).whiteSpace).toBe('nowrap')
      const table = card.element.querySelector('table')!
      expect(getComputedStyle(table).borderCollapse).toBe('collapse')
      expect(getComputedStyle(table).tableLayout).toBe('fixed')
      for (const cell of table.querySelectorAll('th, td')) {
        const computed = getComputedStyle(cell)
        expect(computed.maxWidth).toBe('100%')
        expect(computed.whiteSpace).toBe('pre-line')
        expect(computed.height).toBe('auto')
        expect(computed.verticalAlign).toBe('top')
        expect(computed.overflowWrap).toBe('anywhere')
      }
      for (const row of table.rows) expect(getComputedStyle(row).height).toBe('auto')
      const pageCopy = card.element.cloneNode(true) as HTMLElement
      card.element.after(pageCopy)
      expect(getComputedStyle(pageCopy.querySelector('td')!).whiteSpace).toBe('pre-line')
      pageCopy.remove()
    } finally {
      card.dispose()
      style.remove()
    }
  })

  it.each(['pre-wrap', 'pre-line'])('保留 %s 单元格的显式换行及 br，并允许副本自动折行', (whiteSpace) => {
    const style = document.createElement('style')
    style.textContent = `.source-table :is(th, td) { white-space: ${whiteSpace}; }\n` + STYLE_TEXT
    document.head.append(style)
    const source = document.createElement('div')
    source.innerHTML = '<table class="source-table"><tr><th>标题\n说明</th><td>第一行\n第二行\n\n第三行<br>第四行</td></tr></table>'
    document.body.append(source)
    const card = createShareCard(document, [{ role: 'assistant', turn: 1, order: 1, omittedBefore: 0, elements: [source] }], 'zh')
    try {
      expect(getComputedStyle(source.querySelector('td')!).whiteSpace).toBe(whiteSpace)
      const pageCopy = card.element.cloneNode(true) as HTMLElement
      card.element.after(pageCopy)
      for (const copy of [card.element, pageCopy]) {
        for (const tag of ['th', 'td']) {
          const cell = copy.querySelector(tag)!
          expect(cell.textContent).toBe(source.querySelector(tag)!.textContent)
          expect(getComputedStyle(cell).whiteSpace).toBe('pre-line')
          expect(getComputedStyle(cell).overflowWrap).toBe('anywhere')
        }
        expect(copy.querySelectorAll('td br')).toHaveLength(1)
      }
    } finally {
      card.dispose()
      style.remove()
    }
  })

  it('按用户消息和回答消息分别克隆内容，并移除原消息操作按钮', () => {
    const prompt = document.createElement('div')
    prompt.innerHTML = '<div data-time-hover-root><p>测试问题</p><div><button>复制</button></div></div>'
    const answer = document.createElement('div')
    answer.innerHTML = '<article><p>测试回答</p><button>代码复制</button></article>'

    const card = createShareCard(document, pair(prompt, [answer]), 'zh')

    expect(card.element.textContent).toContain('测试问题')
    expect(card.element.textContent).toContain('测试回答')
    expect(card.element.textContent).not.toContain('提问')
    expect(card.element.textContent).not.toContain('复制')
    expect(card.element.textContent).not.toContain('对话分享')
    expect(card.element.querySelector('header')).toBeNull()
    expect(card.element.querySelector('button')).toBeNull()
    expect(card.element.querySelectorAll(':scope > [data-dsh-share-turn]')).toHaveLength(2)
    expect(card.element.querySelector('[data-dsh-share-message-group="user"]')?.childElementCount).toBe(1)
    expect(card.element.querySelector('[data-dsh-share-message-group="assistant"]')?.childElementCount).toBe(1)
    card.dispose()
    expect(document.querySelector('[data-dsh-share-card-host]')).toBeNull()
  })

  it('保留用户消息图片预览按钮中的图片，只移除普通操作按钮', () => {
    const prompt = document.createElement('div')
    prompt.dataset.chatFlowKind = 'user'
    prompt.innerHTML = `
      <div class="gallery">
        <button type="button" class="frame" data-variant="single" style="width: 120px; height: 40px" title="打开原图" aria-label="打开原图">
          <img src="https://example.org/attachment.webp" alt="截图">
        </button>
        <button type="button" class="frame" data-variant="tile" style="width: 64px; height: 64px">
          <img src="https://example.org/second.png" alt="第二张图片">
        </button>
        <button type="button" class="copy" aria-label="复制"><img src="https://example.org/icon.png" alt="">复制</button>
        <button type="button" class="branch" aria-label="分支"><svg></svg></button>
      </div>`
    const before = prompt.outerHTML

    const clone = cloneShareMessage(prompt, 'zh')

    expect([...clone.querySelectorAll('img')].map(image => image.getAttribute('src'))).toEqual([
      'https://example.org/attachment.webp',
      'https://example.org/second.png',
    ])
    expect(clone.querySelector('button')).toBeNull()
    expect(clone.textContent).not.toContain('复制')
    expect(clone.querySelector('svg')).toBeNull()
    const preview = clone.querySelector<HTMLElement>('[data-variant="single"]')!
    expect(preview.tagName).toBe('SPAN')
    expect(preview.className).toBe('frame')
    expect(preview.style.width).toBe('120px')
    expect(preview.style.height).toBe('40px')
    expect(preview.style.boxSizing).toBe('border-box')
    for (const attribute of ['type', 'title', 'aria-label', 'role', 'tabindex']) {
      expect(preview.hasAttribute(attribute)).toBe(false)
    }
    expect(prompt.outerHTML).toBe(before)
  })

  it('宿主图片加载失败时把重试按钮静态化为占位，不把图标当图片导出', () => {
    const prompt = document.createElement('div')
    prompt.innerHTML = `
      <button type="button" class="R_Yw7q_error" data-variant="single" aria-label="图片加载失败，点击重试">图片加载失败，点击重试</button>
      <button type="button" data-variant="thumbnail" aria-label="图片加载失败，点击重试" title="图片加载失败，点击重试"><span aria-hidden="true"><svg></svg></span></button>`

    const clone = cloneShareMessage(prompt, 'zh')

    expect(clone.querySelector('button')).toBeNull()
    expect(clone.querySelector('svg')).toBeNull()
    expect(clone.textContent?.match(/加载失败/g)).toHaveLength(2)
    expect(clone.textContent).not.toContain('点击重试')
    const placeholders = clone.querySelectorAll<HTMLElement>('[data-dsh-share-image-failure]')
    expect(placeholders).toHaveLength(2)
    expect([...placeholders].map(node => node.dataset.variant)).toEqual(['single', 'thumbnail'])
    expect(placeholders[0]?.className).toContain('error')
  })

  it('保留工具调用摘要和文件路径，但移除展开内容', () => {
    const prompt = document.createElement('div')
    prompt.textContent = '问题'
    const toolCall = document.createElement('div')
    toolCall.dataset.chatFlowKind = 'tool-call'
    toolCall.innerHTML = `
      <div data-chat-call-id="call-1">
        <div data-variant="read" data-open>
          <div>
            <div data-disclosure-row data-expandable role="button" tabindex="0" aria-expanded="true">
              <span class="leading"><svg data-icon></svg></span>
              <span class="title">Read</span>
              <span class="separator"></span>
              <button class="file-link">src/main.ts</button>
            </div>
            <div><p>不应出现在分享图中的完整文件内容</p><button>Inspect</button></div>
          </div>
        </div>
      </div>`
    const answer = document.createElement('div')
    answer.textContent = '最终回答'

    const card = createShareCard(document, pair(prompt, [toolCall, answer]), 'zh')

    expect(card.element.textContent).toContain('Read')
    expect(card.element.textContent).toContain('src/main.ts')
    expect(card.element.textContent).toContain('最终回答')
    expect(card.element.textContent).not.toContain('完整文件内容')
    expect(card.element.textContent).not.toContain('Inspect')
    expect(card.element.querySelector('button')).toBeNull()
    expect(card.element.querySelector('[data-open]')).toBeNull()
    const summary = card.element.querySelector<HTMLElement>('[data-dsh-share-tool-summary]')
    expect(summary).not.toBeNull()
    expect(summary?.hasAttribute('data-disclosure-row')).toBe(true)
    expect(summary?.hasAttribute('data-expandable')).toBe(false)
    expect(summary?.hasAttribute('role')).toBe(false)
    expect(summary?.querySelector('[data-icon]')).not.toBeNull()
    expect(summary?.querySelector('span.file-link')?.textContent).toBe('src/main.ts')
    card.dispose()
  })

  it('保留 Bash 摘要，但移除展开的终端输出', () => {
    const prompt = document.createElement('div')
    prompt.textContent = '问题'
    const toolCall = document.createElement('div')
    toolCall.dataset.chatFlowKind = 'tool-call'
    toolCall.innerHTML = `
      <div data-chat-call-id="call-2">
        <div class="bash-card">
          <div class="native-bash-row" data-sample="bash" data-variant="bash" data-expandable role="button" aria-expanded="true">
            <span class="leading"><svg data-icon></svg></span>
            <span class="title">Bash</span><span class="summary">List project files</span>
          </div>
          <div data-terminal><pre>secret terminal output</pre><button>Inspect</button></div>
        </div>
      </div>`
    const answer = document.createElement('div')
    answer.textContent = '最终回答'

    const card = createShareCard(document, pair(prompt, [toolCall, answer]), 'zh')

    expect(card.element.textContent).toContain('Bash')
    expect(card.element.textContent).toContain('List project files')
    expect(card.element.textContent).not.toContain('secret terminal output')
    expect(card.element.textContent).not.toContain('Inspect')
    const summary = card.element.querySelector<HTMLElement>('[data-dsh-share-tool-summary]')
    expect(summary?.className).toBe('native-bash-row')
    expect(summary?.querySelector('[data-icon]')).not.toBeNull()
    expect(summary?.hasAttribute('aria-expanded')).toBe(false)
    card.dispose()
  })

  it('隐藏过程时只过滤回答消息，用户消息保持不变', () => {
    const prompt = document.createElement('div')
    prompt.dataset.chatFlowKind = 'user'
    prompt.textContent = '用户问题'
    const intermediate = document.createElement('div')
    intermediate.dataset.chatFlowKind = 'assistant-step'
    intermediate.innerHTML = '<div data-variant="think">Think 一</div><p>正在处理</p>'
    const toolCall = document.createElement('div')
    toolCall.dataset.chatFlowKind = 'tool-call'
    toolCall.innerHTML = '<div data-disclosure-row><span>Bash</span><span>pnpm test</span></div>'
    const finalAnswer = document.createElement('div')
    finalAnswer.dataset.chatFlowKind = 'assistant-step'
    finalAnswer.innerHTML = '<div data-variant="think">Think 二</div><article>最终回答</article>'

    const card = createShareCard(document, pair(prompt, [intermediate, toolCall, finalAnswer]), 'zh', {
      width: 'tablet', fontSize: 'normal', hideProcess: true,
    })

    expect(card.element.textContent).toContain('用户问题')
    expect(card.element.textContent).toContain('最终回答')
    expect(card.element.textContent).not.toContain('正在处理')
    expect(card.element.textContent).not.toContain('Think')
    expect(card.element.textContent).not.toContain('Bash')
    expect(card.element.querySelector('[data-variant="think"]')).toBeNull()
    expect(card.element.querySelector('[data-dsh-share-tool-call]')).toBeNull()
    card.dispose()
  })

  it('适配 alpha.3 的折叠过程成员，并按过程边界识别最终回答', () => {
    const prompt = document.createElement('div')
    prompt.dataset.chatFlowKind = 'user'
    prompt.textContent = '用户问题'
    const intermediate = document.createElement('div')
    intermediate.dataset.chatFlowKind = 'assistant-step'
    intermediate.dataset.turnProcessMember = 'true'
    intermediate.dataset.turnProcessHidden = 'true'
    intermediate.setAttribute('hidden', 'until-found')
    intermediate.innerHTML = '<div data-variant="think">新版思考过程</div>'
    const toolCall = document.createElement('div')
    toolCall.dataset.chatFlowKind = 'tool-call'
    toolCall.dataset.turnProcessMember = 'true'
    toolCall.setAttribute('hidden', 'until-found')
    toolCall.innerHTML = '<div data-disclosure-row><span>Bash</span><span>pnpm test</span></div>'
    const finalAnswer = document.createElement('div')
    finalAnswer.dataset.chatFlowKind = 'assistant-step'
    finalAnswer.dataset.turnProcessAnswer = 'true'
    finalAnswer.innerHTML = `
      <div data-turn-process-inline hidden="until-found">
        <div data-variant="think">行内思考过程</div>
      </div>
      <article>最终回答</article>`

    const visibleCard = createShareCard(
      document,
      pair(prompt, [intermediate, toolCall, finalAnswer]),
      'zh',
      { width: 'tablet', fontSize: 'normal', hideProcess: false },
    )
    expect(visibleCard.element.textContent).toContain('新版思考过程')
    expect(visibleCard.element.textContent).toContain('行内思考过程')
    expect(visibleCard.element.textContent).toContain('Bash')
    expect(visibleCard.element.querySelector('[hidden="until-found"]')).toBeNull()
    expect(visibleCard.element.querySelector('[data-turn-process-member]')).toBeNull()
    expect(visibleCard.element.querySelector('[data-turn-process-inline]')).toBeNull()
    visibleCard.dispose()

    const compactCard = createShareCard(
      document,
      pair(prompt, [intermediate, toolCall, finalAnswer]),
      'zh',
      { width: 'tablet', fontSize: 'normal', hideProcess: true },
    )
    expect(compactCard.element.textContent).toContain('最终回答')
    expect(compactCard.element.textContent).not.toContain('新版思考过程')
    expect(compactCard.element.textContent).not.toContain('行内思考过程')
    expect(compactCard.element.textContent).not.toContain('Bash')
    compactCard.dispose()

    // 过程展开时最终回答不再带 data-turn-process-answer，仍应通过 member 边界识别。
    finalAnswer.removeAttribute('data-turn-process-answer')
    const cleanCard = createShareCard(
      document,
      pair(prompt, [intermediate, toolCall, finalAnswer]),
      'zh',
      { width: 'tablet', fontSize: 'normal', hideProcess: true },
    )
    expect(cleanCard.element.textContent).toContain('用户问题')
    expect(cleanCard.element.textContent).toContain('最终回答')
    expect(cleanCard.element.textContent).not.toContain('新版思考过程')
    expect(cleanCard.element.textContent).not.toContain('行内思考过程')
    expect(cleanCard.element.textContent).not.toContain('Bash')
    cleanCard.dispose()
  })

  it('按预设设置图片宽度和正文基准字号', () => {
    const prompt = document.createElement('div')
    prompt.textContent = '问题'
    const answer = document.createElement('div')
    answer.textContent = '回答'

    const card = createShareCard(document, pair(prompt, [answer]), 'zh', {
      width: 'tablet', fontSize: 'large', hideProcess: false,
    })

    expect(card.element.style.width).toBe('768px')
    expect(card.element.style.getPropertyValue('--dsh-share-font-size')).toBe('18px')
    expect(card.element.querySelectorAll('[data-dsh-share-message]')).toHaveLength(2)
    expect(card.element.querySelector('[data-dsh-share-wordmark]')?.textContent).toContain('deepseek')
    expect(card.element.querySelector('footer')?.style.justifyContent).toBe('center')
    card.dispose()
  })

  it('按会话顺序渲染不连续的完整问答组，并插入省略标记', () => {
    const firstPrompt = document.createElement('div')
    firstPrompt.textContent = '问题 一'
    const firstAnswer = document.createElement('div')
    firstAnswer.textContent = '回答 一'
    const thirdPrompt = document.createElement('div')
    thirdPrompt.textContent = '问题 三'
    const thirdAnswer = document.createElement('div')
    thirdAnswer.dataset.chatFlowKind = 'assistant-step'
    thirdAnswer.textContent = '回答 三'

    const card = createShareCard(document, [
      { elements: [firstPrompt], omittedBefore: 0, order: 2, role: 'user', turn: 1 },
      { elements: [firstAnswer], omittedBefore: 0, order: 3, role: 'assistant', turn: 1 },
      { elements: [thirdPrompt], omittedBefore: 1, order: 6, role: 'user', turn: 3 },
      { elements: [thirdAnswer], omittedBefore: 0, order: 7, role: 'assistant', turn: 3 },
    ], 'zh')

    const text = card.element.textContent ?? ''
    expect(text.indexOf('问题 一')).toBeLessThan(text.indexOf('回答 三'))
    expect(card.element.querySelectorAll('[data-dsh-share-turn]')).toHaveLength(4)
    expect(card.element.querySelector('[data-dsh-share-omission]')?.textContent).toBe('···')
    expect(card.element.querySelectorAll('footer')).toHaveLength(1)
    card.dispose()
  })

  it('复用页面侧边栏的完整品牌字标', () => {
    document.body.innerHTML = `
      <svg id="sidebar-wordmark" style="--dsw-alias-label-primary-inverted:rgb(250, 250, 250)" viewBox="0 0 182 24">
        <path d="M0 0h24v24z"/>
      </svg>`
    const prompt = document.createElement('div')
    prompt.textContent = '问题'
    const answer = document.createElement('div')
    answer.textContent = '回答'

    const card = createShareCard(document, pair(prompt, [answer]), 'zh')
    const wordmark = card.element.querySelector<SVGSVGElement>('[data-dsh-share-wordmark] svg')

    expect(wordmark?.getAttribute('viewBox')).toBe('0 0 182 24')
    expect(wordmark?.getAttribute('id')).toBe('sidebar-wordmark')
    expect(wordmark?.getAttribute('width')).toBe('137')
    expect(wordmark?.getAttribute('height')).toBe('18')
    expect(wordmark?.parentElement?.style.getPropertyValue('--dsw-alias-label-primary-inverted'))
      .toBe('rgb(250, 250, 250)')
    card.dispose()
  })

  it('卡片导出底色始终是不透明实色', () => {
    const prompt = document.createElement('div')
    prompt.textContent = '问题'
    const answer = document.createElement('div')
    answer.textContent = '回答'

    const light = createShareCard(document, pair(prompt, [answer]), 'zh')
    expect(light.element.style.backgroundColor).toBe(SHARE_LIGHT_BACKGROUND)
    light.dispose()

    document.body.setAttribute('data-ds-dark-theme', '')
    const dark = createShareCard(document, pair(prompt, [answer]), 'zh')
    expect(dark.element.style.backgroundColor).toBe(SHARE_DARK_BACKGROUND)
    dark.dispose()
  })
})
