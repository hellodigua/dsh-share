// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Fragment } from 'react'
import { IconShareOutlineRegular, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives/client'
import {
  apply,
  createShareMarkdown,
  createShareRuntime,
  ShareAction,
  ShareConversationAction,
  type ShareActionProps,
  type ShareConversationActionProps,
  type ShareRuntime,
} from '../src/client/index.ts'

interface ConversationFixture {
  column: HTMLElement
  root: HTMLElement
  scroll: HTMLElement
  source: HTMLButtonElement
}

function createMemoryStorage(): Storage {
  const entries = new Map<string, string>()
  return {
    get length() { return entries.size },
    clear: () => entries.clear(),
    getItem: key => entries.get(key) ?? null,
    key: index => Array.from(entries.keys())[index] ?? null,
    removeItem: key => { entries.delete(key) },
    setItem: (key, value) => { entries.set(key, value) },
  }
}

function createConversation(): ConversationFixture {
  const root = document.createElement('main')
  root.dataset.phase = 'active'
  root.innerHTML = `
    <header><button data-header-share-source type="button">分享</button></header>
    <div data-conversation-scroll>
      <div data-test-chat-column></div>
      <div data-composer-seat><textarea>继续对话</textarea></div>
    </div>`
  document.body.append(root)
  return {
    column: root.querySelector('[data-test-chat-column]') as HTMLElement,
    root,
    scroll: root.querySelector('[data-conversation-scroll]') as HTMLElement,
    source: root.querySelector('[data-header-share-source]') as HTMLButtonElement,
  }
}

function addTurn(
  fixture: ConversationFixture,
  id: string,
  turn: number,
  process = false,
): HTMLElement {
  const container = document.createElement('div')
  container.innerHTML = process
    ? `
      <div data-chat-flow-kind="user"><div data-time-hover-root><p>问题 ${id}</p><div><button>复制</button></div></div></div>
      <div data-chat-flow-kind="assistant-step"><div data-variant="think">Think 中间步骤</div><p>中间说明</p></div>
      <div data-chat-flow-kind="tool-call"><div data-disclosure-row><span>Bash</span><span>pnpm test</span></div></div>
      <div data-chat-flow-kind="assistant-step"><div data-variant="think">Think 最终步骤</div><article><p>最终回答 ${id}</p></article></div>
      <div data-chat-flow-kind="turn-tail"><div data-turn-tail="${turn}"><div><button>复制</button><button>分支</button></div></div></div>`
    : `
      <div data-chat-flow-kind="user"><div data-time-hover-root><p>问题 ${id}</p><div><button>复制</button></div></div></div>
      <div data-chat-flow-kind="assistant-step"><article><p>回答 ${id}</p></article></div>
      <div data-chat-flow-kind="turn-tail"><div data-turn-tail="${turn}"><div><button>复制</button><button>分支</button><span>1 秒</span></div></div></div>`
  fixture.column.append(...Array.from(container.children))
  return fixture.column.querySelector(`[data-turn-tail="${turn}"]`) as HTMLElement
}

function actionProps(
  runtime: ShareRuntime,
  messageId = 'message-1',
  sessionId = 'session-1',
): ShareActionProps {
  const locale = {
    active: runtime.getLocale(),
    locales: [],
    revision: 0,
  } as const
  return {
    messageId,
    sessionId,
    shareRuntime: runtime,
    useShareLocale: selector => selector(locale),
    useShareSelection: () => { throw new Error('ShareAction must not subscribe to selection state') },
    useSessions: selector => selector({ byId: { [sessionId]: { title: '测试对话' } } } as never),
    useSession: () => { throw new Error('ShareAction must not subscribe to the session') },
  } as ShareActionProps
}

function headerProps(runtime: ShareRuntime, sessionId = 'session-1'): ShareConversationActionProps {
  const selection = runtime.selectionFor(sessionId)
  const locale = {
    active: runtime.getLocale(),
    locales: [],
    revision: 0,
  } as const
  return {
    sessionId,
    shareRuntime: runtime,
    useShareLocale: selector => selector(locale),
    useShareSelection: selector => selector(selection.getSnapshot()),
    useSessions: selector => selector({ byId: { [sessionId]: { title: '测试对话' } } } as never),
  } as ShareConversationActionProps
}

function clickHeaderShare(runtime: ShareRuntime, source: HTMLButtonElement): void {
  const tooltip = ShareConversationAction(headerProps(runtime))
  const button = tooltip.props.children
  button.props.onClick({ currentTarget: source })
}

/** 模拟可被本地控件先行消费的 Esc。 */
function pressEscape(target: EventTarget = document.body, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true, ...init })
  target.dispatchEvent(event)
  return event
}

/** 等待 React 挂载下载按钮和相邻的格式选择器。 */
async function getDownloadButton(root: HTMLElement): Promise<HTMLButtonElement> {
  return vi.waitFor(() => {
    const button = root.querySelector<HTMLButtonElement>('[data-dsh-share-selection-download]')
    expect(button).not.toBeNull()
    return button!
  })
}

async function readBlobText(blob: Blob): Promise<string> {
  return await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsText(blob)
  })
}

function triggerShareAction(
  tail: HTMLElement,
  runtime: ShareRuntime,
  messageId = 'message-1',
): HTMLButtonElement {
  const button = document.createElement('button')
  button.dataset.dshShareButton = ''
  tail.lastElementChild?.append(button)
  const tooltip = ShareAction(actionProps(runtime, messageId))
  tooltip.props.children.props.onClick({ currentTarget: button })
  return button
}

beforeEach(() => {
  document.documentElement.lang = 'zh-CN'
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: createMemoryStorage(),
  })
  Object.defineProperty(window.HTMLImageElement.prototype, 'decode', {
    configurable: true,
    value: vi.fn(async () => undefined),
  })
})

afterEach(() => {
  document.body.innerHTML = ''
  document.head.innerHTML = ''
  window.localStorage.clear()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('分享按钮运行时', () => {
  it('公开的 createShareMarkdown 同步返回可直接写入 Blob 的字符串', async () => {
    const element = document.createElement('div')
    element.innerHTML = '<p>正文</p><img src="blob:attachment" alt="截图">'
    const fetcher = vi.fn()
    vi.stubGlobal('fetch', fetcher)
    const markdown: string = createShareMarkdown([
      { elements: [element], role: 'user', turn: 1, order: 1, omittedBefore: 0 },
    ], 'zh', { width: 'tablet', fontSize: 'normal', hideProcess: false })

    expect(await readBlobText(new Blob([markdown]))).toContain('正文')
    expect(markdown).toContain('![截图](blob:attachment)')
    expect(fetcher).not.toHaveBeenCalled()
  })

  it.each([
    ['消息', 1, false],
    ['消息', 0, true],
    ['Header', 1, false],
    ['Header', 0, true],
  ] as const)('%s 入口 detail=%s 时在打开分享前保留焦点=%s', (entry, detail, keepFocus) => {
    const fixture = createConversation()
    const tail = addTurn(fixture, 'one', 1)
    const runtime = createShareRuntime(document)
    const source = entry === 'Header' ? fixture.source : document.createElement('button')
    if (entry === '消息') tail.append(source)
    const enter = vi.spyOn(runtime, 'enterSelection').mockImplementation(() => {
      expect(document.activeElement === source).toBe(keepFocus)
    })
    const tooltip = entry === 'Header'
      ? ShareConversationAction(headerProps(runtime))
      : ShareAction(actionProps(runtime))
    source.focus()
    expect(document.activeElement).toBe(source)
    tooltip.props.children.props.onClick({ currentTarget: source, detail })
    expect(enter).toHaveBeenCalledWith('session-1', source, entry === '消息' ? 1 : undefined, '测试对话')
    runtime.dispose()
  })

  it('通过官方消息与 Header 插槽注册双入口，并在卸载时清理', () => {
    const fixture = createConversation()
    addTurn(fixture, 'one', 1)
    const disposeRegistration = vi.fn()
    const disposeLocale = vi.fn()
    const injectionDisposers: Array<() => void> = []
    const register = vi.fn(() => disposeRegistration)
    const subscribeLocale = vi.fn(() => disposeLocale)
    const injectSlot = vi.fn((_name: string, callback: () => void | (() => void)) => {
      const dispose = callback()
      if (dispose) injectionDisposers.push(dispose)
    })

    const localeSnapshot = { active: 'zh', locales: [], revision: 0 } as const
    apply({
      locale: {
        getLocale: () => localeSnapshot,
        getSnapshot: () => localeSnapshot,
        subscribe: subscribeLocale,
      },
      slots: { inject: injectSlot, register },
    } as never)

    expect(injectSlot).toHaveBeenCalledWith('conversation.chat.assistant-actions', expect.any(Function))
    expect(injectSlot).toHaveBeenCalledWith('conversation.session.header.utilities', expect.any(Function))
    const actionRegistration = register.mock.calls.find(call =>
      (call[0] as { name: string }).name === 'conversation.chat.assistant-actions')
    const headerRegistration = register.mock.calls.find(call =>
      (call[0] as { name: string }).name === 'conversation.session.header.utilities')
    const [actionOptions, actionComponent] = actionRegistration as unknown as [
      {
        name: string
        id: string
        order: number
        inject(sessionId: string): { shareRuntime: ShareRuntime }
      },
      (props: ShareActionProps) => ReturnType<typeof ShareAction>,
    ]
    expect(actionOptions).toMatchObject({
      name: 'conversation.chat.assistant-actions',
      id: 'share',
      order: 20,
    })

    const runtime = actionOptions.inject('session-one').shareRuntime
    expect(subscribeLocale).not.toHaveBeenCalled()
    expect(document.querySelector('[data-dsh-share-dialog]')).toBeNull()
    const [headerOptions, headerComponent] = headerRegistration as unknown as [
      {
        name: string
        id: string
        order: number
        inject(sessionId: string): { shareRuntime: ShareRuntime }
      },
      (props: ShareConversationActionProps) => ReturnType<typeof ShareConversationAction>,
    ]
    expect(headerOptions).toMatchObject({
      name: 'conversation.session.header.utilities',
      id: 'share-conversation',
      order: -10,
    })
    expect(headerOptions.inject('session-one').shareRuntime).toBe(runtime)
    expect(subscribeLocale).not.toHaveBeenCalled()

    const action = actionComponent(actionProps(runtime, 'message-one'))
    expect(action.type).toBe(Tooltip)
    expect(action.props).toMatchObject({ label: '分享', side: 'bottom' })
    expect(action.props.children.type).toBe('button')
    expect(action.props.children.props).toMatchObject({
      'data-dsh-share-button': '',
      'aria-label': '将当前问答分享为图片',
    })
    expect(action.props.children.props.children).toMatchObject({
      type: IconShareOutlineRegular,
      props: { size: 16 },
    })

    const header = headerComponent(headerProps(runtime))
    expect(header.type).toBe(Tooltip)
    expect(header.props).toMatchObject({ label: '分享对话', side: 'bottom' })
    expect(header.props.children.props).toMatchObject({
      'data-dsh-share-conversation': '',
      'aria-label': '分享对话',
    })
    header.props.children.props.onClick({ currentTarget: fixture.source })
    expect(subscribeLocale).toHaveBeenCalledOnce()

    const styleText = document.getElementById('dsh-share-style')?.textContent ?? ''
    expect(styleText).toContain('[data-dsh-share-button] { order: 1; }')
    expect(styleText).toContain('[data-dsh-share-turn-select]')
    expect(styleText).toContain('[data-dsh-share-selection-footer]')
    expect(styleText).toContain('height: 66px')
    expect(styleText).toContain('height: 108px')
    expect(styleText).not.toContain('[data-dsh-share-select]')

    for (const dispose of injectionDisposers) dispose()
    expect(disposeRegistration).toHaveBeenCalledTimes(2)
    expect(disposeLocale).toHaveBeenCalledOnce()
    expect(document.querySelector('[data-dsh-share-dialog]')).toBeNull()
    expect(document.getElementById('dsh-share-style')).toBeNull()
  })

  it('使用 DSH 官方语言状态渲染英文，而不是依赖固定的 HTML lang', () => {
    const fixture = createConversation()
    const tail = addTurn(fixture, 'one', 1)
    let locale: 'zh' | 'en' = 'en'
    const runtime = createShareRuntime(document, {
      getLocale: () => locale,
      renderImage: vi.fn(async () => new Blob(['image'], { type: 'image/png' })),
    })
    const action = ShareAction(actionProps(runtime, 'message-en'))
    const header = ShareConversationAction(headerProps(runtime))

    expect(action.props.label).toBe('Share')
    expect(action.props.children.props['aria-label']).toBe('Share this Q&A as an image')
    expect(header.props.label).toBe('Share conversation')
    expect(document.querySelector('[data-dsh-share-dialog]')).toBeNull()

    locale = 'zh'
    triggerShareAction(tail, runtime)
    document.querySelector<HTMLButtonElement>('[data-dsh-share-selection-create]')?.click()
    expect(document.querySelector('[data-dsh-share-close]')?.getAttribute('aria-label')).toBe('关闭')
    expect(document.querySelector('[data-dsh-share-choice][data-value="phone"]')?.textContent).toBe('手机')

    runtime.dispose()
  })

  it('选择模式打开时跟随 DSH 语言刷新完整操作栏', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'one', 1)
    let locale: 'zh' | 'en' = 'zh'
    let notifyLocale = (): void => undefined
    const disposeLocale = vi.fn()
    const runtime = createShareRuntime(document, {
      getLocale: () => locale,
      subscribeLocale: (listener) => {
        notifyLocale = listener
        return disposeLocale
      },
    })
    clickHeaderShare(runtime, fixture.source)

    locale = 'en'
    notifyLocale()

    const footer = fixture.scroll.querySelector('[data-dsh-share-selection-footer]') as HTMLElement
    const selectAll = footer.querySelector<HTMLButtonElement>('[data-dsh-share-select-all]')
    const markdown = await getDownloadButton(footer)
    const cancel = footer.querySelector<HTMLButtonElement>('[data-dsh-share-selection-cancel]')
    const create = footer.querySelector<HTMLButtonElement>('[data-dsh-share-selection-create]')
    expect(selectAll?.ariaLabel).toBe('Select all')
    expect(selectAll?.textContent).toBe('Select all')
    expect(footer.querySelector('[data-dsh-share-selection-count]')?.textContent)
      .toBe('1 selected')
    expect(cancel?.textContent).toBe('Cancel')
    expect(cancel?.getAttribute('aria-keyshortcuts')).toBe('Escape')
    expect(cancel?.dataset.tooltip).toBe('Cancel')
    expect(markdown.ariaLabel).toBe('Download Markdown')
    expect(markdown.dataset.tooltip).toBe('Download Markdown')
    expect(create?.ariaLabel).toBe('Create image')
    expect(create?.querySelector('[data-dsh-share-label="wide"]')?.textContent).toBe('Create image')
    expect(create?.querySelector('[data-dsh-share-label="compact"]')?.textContent).toBe('Image')
    expect([...fixture.scroll.querySelectorAll<HTMLButtonElement>('[data-dsh-share-turn-select]')]
      .every(button => button.ariaLabel === 'Unselect this conversation group')).toBe(true)
    selectAll?.click()
    await vi.waitFor(() => expect(footer.querySelector('[data-dsh-share-selection-count]')?.textContent).toBe('0 selected'))

    runtime.cancelSelection('session-1')
    expect(disposeLocale).toHaveBeenCalledOnce()
    runtime.dispose()
    expect(disposeLocale).toHaveBeenCalledOnce()
  })

  it('英文工具栏随对话面板宽度切换布局，按钮和计数保持单行', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'one', 1)
    let resize!: (width: number) => void
    vi.stubGlobal('ResizeObserver', class {
      constructor(notify: (entries: Partial<ResizeObserverEntry>[]) => void) {
        resize = width => notify([{ target: fixture.scroll, contentRect: new DOMRect(0, 0, width, 600) }])
      }
      observe() {}
      disconnect() {}
    })
    const runtime = createShareRuntime(document, { getLocale: () => 'en' })
    clickHeaderShare(runtime, fixture.source)
    const inner = fixture.scroll.querySelector('[data-dsh-share-selection-footer-inner]')!
    await getDownloadButton(fixture.scroll)
    const all = inner.querySelector('[data-dsh-share-select-all]')!
    const count = inner.querySelector('[data-dsh-share-selection-count]')!
    for (const width of [1024, 650, 320, 1024]) {
      resize(width)
      expect(getComputedStyle(inner).display).toBe(width === 1024 ? 'flex' : 'grid')
      expect(getComputedStyle(all).whiteSpace).toBe('nowrap')
      expect(getComputedStyle(count).whiteSpace).toBe('nowrap')
    }
    runtime.dispose()
  })

  it('运行时重复释放不会报错', () => {
    const runtime = createShareRuntime(document)
    runtime.dispose()
    runtime.dispose()
    expect(document.querySelector('[data-dsh-share-dialog]')).toBeNull()
  })

  it('把单轮分享按钮显示在分支右侧，并保持用量和时间信息在其后', () => {
    const runtime = createShareRuntime(document)
    const turnTail = document.createElement('div')
    const row = document.createElement('div')
    row.style.display = 'flex'
    row.innerHTML = `
      <button data-copy></button>
      <div data-slot="conversation.chat.assistant-actions" style="display: contents">
        <button data-dsh-share-button></button>
      </div>
      <button data-branch></button>
      <span data-usage><button></button></span>
      <span data-duration><button></button></span>
      <span data-clock></span>`
    turnTail.append(row)
    document.body.append(turnTail)

    expect(getComputedStyle(row.querySelector('[data-branch]') as HTMLElement).order).toBe('')
    expect(getComputedStyle(row.querySelector('[data-dsh-share-button]') as HTMLElement).order).toBe('1')
    expect(getComputedStyle(row.querySelector('[data-usage]') as HTMLElement).order).toBe('2')
    expect(getComputedStyle(row.querySelector('[data-duration]') as HTMLElement).order).toBe('2')
    expect(getComputedStyle(row.querySelector('[data-clock]') as HTMLElement).order).toBe('2')

    runtime.dispose()
  })

  it('进入官网式选择模式后默认全选，每轮问题和回答各放一个联动选择框', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    addTurn(fixture, 'second', 2)
    fixture.scroll.scrollTop = 128
    const runtime = createShareRuntime(document)

    clickHeaderShare(runtime, fixture.source)

    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({
      active: true,
      allSelected: true,
      count: 2,
      total: 2,
    })
    const checkboxes = fixture.scroll.querySelectorAll<HTMLButtonElement>('[data-dsh-share-turn-select]')
    expect(checkboxes).toHaveLength(4)
    expect([...checkboxes].map(button => `${button.dataset.turnId}:${button.dataset.dshShareTurnSelectKind}`))
      .toEqual(['1:question', '2:question', '1:answer', '2:answer'])
    expect([...checkboxes].every(button => button.getAttribute('aria-checked') === 'true')).toBe(true)
    expect(fixture.column.querySelector(
      '[data-chat-flow-kind="user"] > [data-dsh-share-select-region="question"] [data-dsh-share-turn-select]',
    )).not.toBeNull()
    expect(fixture.column.querySelectorAll('[data-dsh-share-select-region="answer"]')).toHaveLength(2)
    expect(fixture.column.querySelectorAll('[data-dsh-share-select-content="question"]')).toHaveLength(2)
    expect(fixture.column.querySelectorAll('[data-dsh-share-select-content="answer"]')).toHaveLength(2)
    const firstQuestion = fixture.column.querySelector<HTMLElement>(
      '[data-dsh-share-select-content="question"][data-dsh-share-select-turn-id="1"]',
    )
    const firstAnswer = fixture.column.querySelector<HTMLElement>(
      '[data-dsh-share-select-content="answer"][data-dsh-share-select-turn-id="1"]',
    )
    expect(getComputedStyle(firstQuestion as HTMLElement).cursor).toBe('pointer')
    expect(getComputedStyle(firstQuestion?.querySelector('p') as HTMLElement).pointerEvents).toBe('none')
    expect(getComputedStyle(firstAnswer?.querySelector('article') as HTMLElement).pointerEvents).toBe('none')
    expect(getComputedStyle(fixture.column.querySelector('[data-dsh-share-select-sticky]') as HTMLElement).position)
      .toBe('sticky')
    expect(getComputedStyle(fixture.column.querySelector('[data-dsh-share-select-sticky]') as HTMLElement).top)
      .toBe('0px')
    expect(fixture.scroll.dataset.dshShareSelection).toBe('')
    expect(fixture.scroll.scrollTop).toBe(128)
    expect(getComputedStyle(fixture.root.querySelector('[data-composer-seat]') as HTMLElement).visibility).toBe('hidden')
    expect(getComputedStyle(fixture.root.querySelector('[data-chat-flow-kind="turn-tail"]') as HTMLElement).visibility).toBe('hidden')

    const footer = fixture.scroll.querySelector('[data-dsh-share-selection-footer]') as HTMLElement
    expect(footer).not.toBeNull()
    expect(footer.textContent).toContain('全选')
    expect(getComputedStyle(footer).height).toBe('66px')
    const markdown = await getDownloadButton(footer)
    expect(footer.textContent).toContain('已选 2 组')
    const create = footer.querySelector<HTMLButtonElement>('[data-dsh-share-selection-create]')
    expect(markdown.ariaLabel).toBe('下载 Markdown')
    expect(markdown.querySelector('[data-official-download-icon]')).not.toBeNull()
    expect(markdown.textContent).toBe('')
    expect(markdown.closest('[data-dsh-share-selection-actions]')?.nextElementSibling).toBe(create)
    expect(create?.ariaLabel).toBe('生成分享图片')
    expect(create?.querySelector('[data-dsh-share-label="wide"]')?.textContent).toBe('生成分享图片')
    expect(create?.querySelector('[data-dsh-share-label="compact"]')?.textContent).toBe('生成图片')
    expect(create?.querySelector('svg')).toBeNull()
    expect(ShareAction(actionProps(runtime)).type).toBe(Tooltip)
    expect(ShareConversationAction(headerProps(runtime)).type).toBe(Fragment)

    runtime.dispose()
  })

  it('同轮补充提问共用一对勾选框，点击插话切换整轮选择', () => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1, true)
    const steering = document.createElement('div')
    steering.dataset.chatFlowKind = 'steering'
    steering.textContent = '补充提问'
    fixture.column.querySelector('[data-chat-flow-kind="tool-call"]')!.after(steering)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)

    const selection = runtime.selectionFor('session-1')
    expect(selection.getSnapshot()).toMatchObject({ count: 1, total: 1 })
    expect(fixture.scroll.querySelectorAll('[data-dsh-share-turn-select]')).toHaveLength(2)
    steering.click()
    expect(selection.getSnapshot()).toMatchObject({ count: 0, total: 1 })
    runtime.dispose()
  })

  it('点击问题或回答正文会切换整组选择，并阻止原内容交互穿透', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1, true)
    addTurn(fixture, 'second', 2)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)

    const firstPair = fixture.scroll.querySelectorAll<HTMLButtonElement>(
      '[data-dsh-share-turn-select][data-turn-id="1"]',
    )
    const question = fixture.scroll.querySelector<HTMLElement>(
      '[data-dsh-share-select-content="question"][data-dsh-share-select-turn-id="1"]',
    )
    const answerParts = fixture.scroll.querySelectorAll<HTMLElement>(
      '[data-dsh-share-select-content="answer"][data-dsh-share-select-turn-id="1"]',
    )
    const toolControl = answerParts[1]?.querySelector<HTMLElement>('[data-disclosure-row]')

    expect(answerParts).toHaveLength(3)
    expect(getComputedStyle(toolControl as HTMLElement).pointerEvents).toBe('none')

    const answerClick = new MouseEvent('click', { bubbles: true, cancelable: true })
    answerParts[1]?.dispatchEvent(answerClick)
    expect(answerClick.defaultPrevented).toBe(true)
    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({ count: 1 })
    expect([...firstPair].every(button => button.getAttribute('aria-checked') === 'false')).toBe(true)

    const questionClick = new MouseEvent('click', { bubbles: true, cancelable: true })
    question?.dispatchEvent(questionClick)
    expect(questionClick.defaultPrevented).toBe(true)
    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({ count: 2 })
    expect([...firstPair].every(button => button.getAttribute('aria-checked') === 'true')).toBe(true)

    await getDownloadButton(fixture.scroll)
    ;(fixture.scroll.querySelector('[data-dsh-share-selection-cancel]') as HTMLButtonElement).click()
    expect(fixture.scroll.querySelector('[data-dsh-share-select-content]')).toBeNull()

    runtime.dispose()
  })

  it.each([false, true])('过程分组展开=%s 时回答选择区域覆盖整轮且与问题联动', (expanded) => {
    const fixture = createConversation()
    addTurn(fixture, 'grouped', 1, true)
    const parts = [...fixture.column.querySelectorAll<HTMLElement>(
      '[data-chat-flow-kind="assistant-step"], [data-chat-flow-kind="tool-call"]',
    )]
    const group = document.createElement('div')
    group.dataset.stepProcess = ''
    group.innerHTML = `<button data-process-toggle>过程</button><div data-step-process-body style="height:${expanded ? 'auto' : '0px'};overflow:hidden"><div data-step-process-content></div></div>`
    parts[0]!.before(group)
    group.querySelector('[data-step-process-content]')!.append(...parts.slice(0, 2))
    const response = parts[2]!
    vi.spyOn(fixture.column, 'getBoundingClientRect').mockReturnValue({ top: 10 } as DOMRect)
    vi.spyOn(group, 'getBoundingClientRect').mockReturnValue({ top: 50 } as DOMRect)
    vi.spyOn(response, 'getBoundingClientRect').mockReturnValue({ bottom: 250 } as DOMRect)
    const runtime = createShareRuntime(document)
    try {
      clickHeaderShare(runtime, fixture.source)
      const pair = fixture.scroll.querySelectorAll<HTMLButtonElement>('[data-dsh-share-turn-select]')
      const region = fixture.column.querySelector<HTMLElement>(':scope > [data-dsh-share-select-region="answer"]')
      expect(pair).toHaveLength(2)
      expect(region?.style.top).toBe('40px')
      expect(region?.style.height).toBe('200px')
      expect(fixture.scroll.querySelectorAll('[data-dsh-share-select-content="answer"]')).toHaveLength(3)
      // 分组开关保持原有交互，不把分组标题当作导出内容或可选正文。
      const headerClick = new MouseEvent('click', { bubbles: true, cancelable: true })
      group.querySelector('button')!.dispatchEvent(headerClick)
      expect(headerClick.defaultPrevented).toBe(false)
      expect(runtime.selectionFor('session-1').getSnapshot().count).toBe(1)
      response.querySelector('p')!.click()
      expect(runtime.selectionFor('session-1').getSnapshot().count).toBe(0)
      expect([...pair].every(button => button.getAttribute('aria-checked') === 'false')).toBe(true)
      fixture.column.querySelector<HTMLElement>('[data-chat-flow-kind="user"] p')!.click()
      expect([...pair].every(button => button.getAttribute('aria-checked') === 'true')).toBe(true)
      if (expanded) {
        parts[1]!.click()
        expect(runtime.selectionFor('session-1').getSnapshot().count).toBe(0)
        pair[1]!.click()
        expect(runtime.selectionFor('session-1').getSnapshot().count).toBe(1)
      }
      runtime.cancelSelection('session-1')
      expect(fixture.scroll.querySelector('[data-dsh-share-select-content]')).toBeNull()
      expect(fixture.scroll.querySelector('[data-dsh-share-select-region]')).toBeNull()
      expect(fixture.scroll.querySelector('[data-dsh-share-select-range-root]')).toBeNull()
      expect(group.querySelectorAll('[data-chat-flow-kind]')).toHaveLength(2)
    } finally {
      runtime.dispose()
    }
  })

  it('切换已有问答组时复用快照，不重新深拷贝全部消息 DOM', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    addTurn(fixture, 'second', 2)
    const cloneNode = vi.spyOn(window.Node.prototype, 'cloneNode')
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)
    await Promise.resolve()

    const clonesAfterEntry = cloneNode.mock.calls.length
    expect(clonesAfterEntry).toBeGreaterThan(0)

    const first = fixture.scroll.querySelector<HTMLButtonElement>('[data-turn-id="1"]')
    first?.click()
    await new Promise(resolve => window.setTimeout(resolve, 0))
    first?.click()
    await new Promise(resolve => window.setTimeout(resolve, 0))

    expect(cloneNode).toHaveBeenCalledTimes(clonesAfterEntry)
    runtime.dispose()
  })

  it('列表顶部加载带图历史时只为新增轮次建立快照', async () => {
    const fixture = createConversation()
    for (let turn = 2; turn <= 13; turn++) addTurn(fixture, String(turn), turn)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)
    const cloneNode = vi.spyOn(window.Node.prototype, 'cloneNode')

    fixture.column.insertAdjacentHTML('afterbegin', `
      <div data-chat-flow-kind="user"><button data-variant="single"><img src="blob:history"></button></div>
      <div data-chat-flow-kind="assistant-step">回答</div>
      <div data-chat-flow-kind="turn-tail"><div data-turn-tail="1"></div></div>`)
    await new Promise(resolve => window.setTimeout(resolve, 0))

    expect(runtime.selectionFor('session-1').getSnapshot().count).toBe(13)
    expect(cloneNode).toHaveBeenCalledTimes(2)
    runtime.dispose()
  })

  it('输入区新增图片不影响已选消息快照', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)
    const cloneNode = vi.spyOn(window.Node.prototype, 'cloneNode')

    fixture.scroll.querySelector('[data-composer-seat]')!.append(document.createElement('img'))
    await new Promise(resolve => window.setTimeout(resolve, 0))

    expect(cloneNode).not.toHaveBeenCalled()
    runtime.dispose()
  })

  it('替换带图消息和更新图片地址时只刷新该轮快照', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    addTurn(fixture, 'second', 2)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)
    const cloneNode = vi.spyOn(window.Node.prototype, 'cloneNode')

    const prompt = document.createElement('div')
    prompt.dataset.chatFlowKind = 'user'
    prompt.innerHTML = '<img src="blob:first">'
    fixture.column.querySelector('[data-chat-flow-kind="user"]')!.replaceWith(prompt)
    await new Promise(resolve => window.setTimeout(resolve, 0))
    expect(cloneNode).toHaveBeenCalledTimes(2)
    expect(cloneNode.mock.contexts).toContain(prompt)

    cloneNode.mockClear()
    prompt.querySelector('img')!.src = 'blob:second'
    await new Promise(resolve => window.setTimeout(resolve, 0))
    expect(cloneNode).toHaveBeenCalledTimes(2)
    expect(cloneNode.mock.contexts).toContain(prompt)
    runtime.dispose()
  })

  it('支持单组取消、全选与清空，并在零选择时禁用生成按钮', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    addTurn(fixture, 'second', 2)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)

    const firstPair = fixture.scroll.querySelectorAll<HTMLButtonElement>(
      '[data-dsh-share-turn-select][data-turn-id="1"]',
    )
    const first = firstPair[1]
    const selectAll = fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-select-all]')
    const markdown = await getDownloadButton(fixture.scroll)
    const create = fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-selection-create]')
    first?.click()
    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({
      allSelected: false,
      count: 1,
    })
    expect(first?.getAttribute('aria-checked')).toBe('false')
    expect([...firstPair].every(button => button.getAttribute('aria-checked') === 'false')).toBe(true)
    expect(selectAll?.getAttribute('aria-checked')).toBe('false')

    selectAll?.click()
    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({
      allSelected: true,
      count: 2,
    })
    selectAll?.click()
    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({
      allSelected: false,
      count: 0,
    })
    await vi.waitFor(() => expect(markdown.disabled).toBe(true))
    expect(create?.disabled).toBe(true)
    expect(getComputedStyle(create as HTMLElement).opacity).toBe('0.45')

    runtime.dispose()
  })

  it('按轮次生成不连续问答组，并可下载同一内容的 Markdown', async () => {
    const createdBlobs: Blob[] = []
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn((blob: Blob) => {
        createdBlobs.push(blob)
        return blob.type.startsWith('text/markdown') ? 'blob:dsh-share-markdown' : 'blob:dsh-share-multi'
      }),
    })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() })
    let downloadedFilename = ''
    vi.spyOn(window.HTMLAnchorElement.prototype, 'click').mockImplementation(function () {
      downloadedFilename = this.download
    })

    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    addTurn(fixture, 'second', 2)
    addTurn(fixture, 'third', 3)
    const rendered: HTMLElement[] = []
    const renderImage = vi.fn(async (element: HTMLElement) => {
      rendered.push(element.cloneNode(true) as HTMLElement)
      return new Blob(['png'], { type: 'image/png' })
    })
    const runtime = createShareRuntime(document, { renderImage })
    clickHeaderShare(runtime, fixture.source)
    ;(fixture.scroll.querySelector('[data-dsh-share-select-all]') as HTMLButtonElement).click()
    ;(fixture.scroll.querySelector('[data-turn-id="1"]') as HTMLButtonElement).click()
    ;(fixture.scroll.querySelector('[data-turn-id="3"]') as HTMLButtonElement).click()

    const markdownButton = await getDownloadButton(fixture.scroll)
    expect(markdownButton.disabled).toBe(false)
    markdownButton.click()
    await vi.waitFor(() => expect(createdBlobs.some(blob => blob.type.startsWith('text/markdown'))).toBe(true))
    expect(downloadedFilename).toBe('dsh-测试对话.md')
    await vi.waitFor(() => expect(markdownButton.disabled).toBe(false))

    await vi.waitFor(() => expect(fixture.scroll.querySelector('[data-dsh-share-format-trigger]')).not.toBeNull())
    fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-format-trigger]')!.click()
    await vi.waitFor(() => expect(document.querySelector('[role="menu"]')).not.toBeNull())
    const htmlOption = [...document.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')].find(item => item.textContent?.includes('HTML'))!
    htmlOption.click()
    await vi.waitFor(() => expect(fixture.scroll.querySelector('[data-dsh-share-format-trigger]')!.textContent).toBe('HTML'))
    markdownButton.click()
    await vi.waitFor(() => expect(downloadedFilename).toBe('dsh-测试对话.html'))
    expect(createdBlobs.some(blob => blob.type.startsWith('text/html'))).toBe(true)
    await vi.waitFor(() => expect(markdownButton.disabled).toBe(false))

    ;(fixture.scroll.querySelector('[data-dsh-share-selection-create]') as HTMLButtonElement).click()

    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledOnce())
    const text = rendered[0]?.textContent ?? ''
    expect(text).toContain('问题 first')
    expect(text).toContain('回答 first')
    expect(text).toContain('问题 third')
    expect(text).toContain('回答 third')
    expect(text).not.toContain('问题 second')
    expect(text.indexOf('问题 first')).toBeLessThan(text.indexOf('问题 third'))
    expect(rendered[0]?.querySelectorAll('[data-dsh-share-message-group]')).toHaveLength(4)
    expect(rendered[0]?.querySelector('[data-dsh-share-omission]')).not.toBeNull()
    expect(document.querySelector('[data-dsh-share-title]')?.textContent).toBe('生成图片')
    const dialogFooter = document.querySelector('.dsh-share-dialog__footer') as HTMLElement
    expect(dialogFooter.querySelector('[data-dsh-share-download-markdown]')).toBeNull()
    expect(dialogFooter.querySelectorAll(':scope > button:not([hidden])')).toHaveLength(2)
    expect(dialogFooter.querySelector<HTMLElement>('[data-dsh-share-download-all]')!.hidden).toBe(true)
    expect(dialogFooter.querySelector<HTMLElement>('[data-dsh-share-pages]')?.hidden).toBe(true)
    expect(dialogFooter.querySelector('[data-dsh-share-download]')?.textContent).toBe('下载图片')
    expect(dialogFooter.querySelector('[data-dsh-share-copy]')).not.toBeNull()
    await vi.waitFor(() => expect(dialogFooter.querySelector<HTMLButtonElement>('[data-dsh-share-download]')!.disabled).toBe(false))
    dialogFooter.querySelector<HTMLButtonElement>('[data-dsh-share-download]')!.click()
    expect(downloadedFilename).toBe('dsh-测试对话.png')

    runtime.dispose()
  })

  it('选中后才加载的图片会更新受影响轮次，卸载后三种导出仍保留图片', async () => {
    const createdBlobs: Blob[] = []
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn((blob: Blob) => {
        createdBlobs.push(blob)
        return `blob:dsh-share-${createdBlobs.length}`
      }),
    })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() })
    vi.spyOn(window.HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    vi.stubGlobal('fetch', vi.fn(async () => new Response(new Uint8Array([1, 2, 3]), {
      headers: { 'content-type': 'image/png' },
    })))

    const rendered: HTMLElement[] = []
    const renderImage = vi.fn(async (element: HTMLElement) => {
      rendered.push(element)
      return new Blob(['png'], { type: 'image/png' })
    })
    const fixture = createConversation()
    addTurn(fixture, 'late-image', 1)
    const prompt = fixture.column.querySelector<HTMLElement>('[data-chat-flow-kind="user"]')!
    const preview = document.createElement('button')
    preview.type = 'button'
    preview.className = 'frame'
    preview.dataset.variant = 'single'
    preview.innerHTML = '<span>图片加载中…</span>'
    prompt.append(preview)

    const runtime = createShareRuntime(document, { renderImage })
    clickHeaderShare(runtime, fixture.source)
    preview.innerHTML = '<img src="blob:dsh-share-attachment" alt="迟到图片">'
    await new Promise(resolve => window.setTimeout(resolve, 0))
    // 滚动卸载原消息后，已刷新的快照仍应可以导出。
    prompt.remove()

    const downloadButton = await getDownloadButton(fixture.scroll)
    downloadButton.click()
    await vi.waitFor(() => {
      expect(createdBlobs.some(blob => blob.type.startsWith('text/markdown'))).toBe(true)
    })
    const markdownBlob = createdBlobs.find(blob => blob.type.startsWith('text/markdown'))!
    const markdown = await readBlobText(markdownBlob)
    expect(markdown).toContain('![迟到图片](data:image/png;base64,AQID)')

    await vi.waitFor(() => {
      expect(fixture.scroll.querySelector('[data-dsh-share-format-trigger]')).not.toBeNull()
    })
    fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-format-trigger]')!.click()
    await vi.waitFor(() => expect(document.querySelector('[role="menu"]')).not.toBeNull())
    const htmlOption = [...document.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')]
      .find(item => item.textContent?.includes('HTML'))!
    htmlOption.click()
    await vi.waitFor(() => {
      expect(fixture.scroll.querySelector('[data-dsh-share-format-trigger]')!.textContent).toBe('HTML')
    })
    downloadButton.click()
    await vi.waitFor(() => {
      expect(createdBlobs.some(blob => blob.type.startsWith('text/html'))).toBe(true)
    })
    const htmlBlob = createdBlobs.find(blob => blob.type.startsWith('text/html'))!
    const html = await readBlobText(htmlBlob)
    expect(html).toContain('data:image/png;base64,AQID')

    fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-selection-create]')!.click()
    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledOnce())
    expect(rendered[0]?.querySelector('img')?.getAttribute('src')).toBe('blob:dsh-share-attachment')
    expect(rendered[0]?.querySelector('[data-dsh-share-select-region], [data-dsh-share-turn-select]')).toBeNull()

    runtime.dispose()
  })

  it('取消勾选后图片才加载完成时，重新选择会取用新快照', async () => {
    const rendered: HTMLElement[] = []
    const renderImage = vi.fn(async (element: HTMLElement) => {
      rendered.push(element)
      return new Blob(['png'], { type: 'image/png' })
    })
    const fixture = createConversation()
    addTurn(fixture, 'reselect-image', 1)
    const prompt = fixture.column.querySelector<HTMLElement>('[data-chat-flow-kind="user"]')!
    const preview = document.createElement('button')
    preview.type = 'button'
    preview.className = 'frame'
    preview.dataset.variant = 'single'
    preview.innerHTML = '<span>图片加载中…</span>'
    prompt.append(preview)

    const runtime = createShareRuntime(document, { renderImage })
    clickHeaderShare(runtime, fixture.source)
    const selectButton = fixture.scroll.querySelector<HTMLButtonElement>(
      '[data-dsh-share-turn-select][data-turn-id="1"]',
    )!
    selectButton.click()
    expect(runtime.selectionFor('session-1').getSnapshot().count).toBe(0)

    preview.innerHTML = '<img src="https://example.org/late.png" alt="迟到图片">'
    await new Promise(resolve => window.setTimeout(resolve, 0))
    selectButton.click()
    fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-selection-create]')!.click()
    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledOnce())

    expect(rendered[0]?.querySelector('img')?.getAttribute('src')).toBe('https://example.org/late.png')
    runtime.dispose()
  })

  it('新消息渲染后补上选择框，并遵守用户当前的全选意图', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)

    addTurn(fixture, 'second', 2)
    await vi.waitFor(() => {
      expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({ count: 2, total: 2 })
    })

    ;(fixture.scroll.querySelector('[data-turn-id="1"]') as HTMLButtonElement).click()
    addTurn(fixture, 'third', 3)
    await vi.waitFor(() => {
      expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({ count: 1, total: 3 })
    })
    expect(fixture.scroll.querySelector('[data-turn-id="3"]')?.getAttribute('aria-checked')).toBe('false')

    runtime.dispose()
  })

  it.each(['点击取消', '按 Esc'])('%s 会完整清理选择界面并保持当前位置', async (method) => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)
    await getDownloadButton(fixture.scroll)
    fixture.scroll.scrollTop = 246

    const cancel = fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-selection-cancel]')!
    if (method === '点击取消') cancel.click()
    else expect(pressEscape(cancel).defaultPrevented).toBe(true)

    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({ active: false, count: 0, total: 0 })
    expect(fixture.scroll.querySelector('[data-dsh-share-selection-footer]')).toBeNull()
    expect(fixture.scroll.querySelector('[data-dsh-share-turn-select]')).toBeNull()
    expect(fixture.scroll.hasAttribute('data-dsh-share-selection')).toBe(false)
    expect(fixture.scroll.scrollTop).toBe(246)
    expect(pressEscape().defaultPrevented).toBe(false)
    expect(getComputedStyle(fixture.root.querySelector('[data-composer-seat]') as HTMLElement).visibility).not.toBe('hidden')

    runtime.dispose()
  })

  it('菜单、预览和已消费的 Esc 不退出选择；返回选择后仅消费一次', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'one', 1)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)
    const button = await getDownloadButton(fixture.scroll)
    const trigger = fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-format-trigger]')!
    trigger.click()
    await vi.waitFor(() => expect(trigger.ariaExpanded).toBe('true'))
    expect(pressEscape(trigger).defaultPrevented).toBe(false)
    trigger.click()
    await vi.waitFor(() => expect(trigger.ariaExpanded).toBe('false'))
    trigger.addEventListener('keydown', event => event.preventDefault(), { once: true })
    pressEscape(trigger)
    const dialog = document.createElement('dialog')
    dialog.open = true
    document.body.append(dialog)
    expect(pressEscape(button).defaultPrevented).toBe(false)
    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({ active: true, count: 1 })
    dialog.remove()
    expect(pressEscape(button).defaultPrevented).toBe(true)
    expect(pressEscape().defaultPrevented).toBe(false)
    runtime.dispose()
  })

  it('组合键、输入法、长按、其他会话和卸载后的 Esc 留给宿主', () => {
    const fixture = createConversation()
    const other = createConversation()
    addTurn(fixture, 'one', 1)
    const runtime = createShareRuntime(document)
    clickHeaderShare(runtime, fixture.source)
    for (const init of [{ isComposing: true }, { repeat: true }, { shiftKey: true },
      { altKey: true }, { metaKey: true }, { ctrlKey: true }, { key: 'Enter' }]) {
      expect(pressEscape(fixture.source, init).defaultPrevented).toBe(false)
    }
    expect(pressEscape(other.source).defaultPrevented).toBe(false)
    expect(runtime.selectionFor('session-1').getSnapshot().active).toBe(true)
    runtime.dispose()
    expect(pressEscape(fixture.source).defaultPrevented).toBe(false)
  })

  it('点击单轮按钮后进入多选模式，仅预选当前问答组', async () => {
    const createObjectURL = vi.fn(() => 'blob:dsh-share-preview')
    const revokeObjectURL = vi.fn()
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: createObjectURL })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: revokeObjectURL })

    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    const tail = addTurn(fixture, 'click', 2)
    addTurn(fixture, 'third', 3)
    const renderImage = vi.fn(async (element: HTMLElement) => {
      expect(element.textContent).toContain('问题 click')
      expect(element.textContent).toContain('回答 click')
      expect(element.querySelectorAll('[data-dsh-share-message-group]')).toHaveLength(2)
      return new Blob(['png'], { type: 'image/png' })
    })
    const runtime = createShareRuntime(document, { renderImage })
    triggerShareAction(tail, runtime, 'message-2')

    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({
      active: true,
      allSelected: false,
      count: 1,
      total: 3,
    })
    expect(runtime.selectionFor('session-1').getSnapshot().selectedIds).toEqual(new Set(['2']))
    const checkboxes = fixture.scroll.querySelectorAll<HTMLButtonElement>('[data-dsh-share-turn-select]')
    expect(checkboxes).toHaveLength(6)
    expect([...checkboxes].filter(button => button.getAttribute('aria-checked') === 'true')
      .map(button => button.dataset.dshShareTurnSelectKind)).toEqual(['question', 'answer'])
    await vi.waitFor(() => expect(fixture.scroll.querySelector('[data-dsh-share-selection-count]')?.textContent)
      .toBe('已选 1 组'))
    expect(renderImage).not.toHaveBeenCalled()
    expect(document.querySelector('[data-dsh-share-dialog]')).toBeNull()

    ;(fixture.scroll.querySelector('[data-dsh-share-selection-create]') as HTMLButtonElement).click()

    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledOnce())
    await vi.waitFor(() => {
      const image = document.querySelector('[data-dsh-share-preview]') as HTMLImageElement
      expect(image.src).toBe('blob:dsh-share-preview')
      expect(image.hidden).toBe(false)
      expect(image.style.width).toBe('768px')
    })
    expect(document.querySelector('[data-dsh-share-title]')?.textContent).toBe('生成图片')

    runtime.dispose()
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:dsh-share-preview')
  })

  it('开启分享直接生成图片后，单轮按钮直接打开预览且顶部入口仍进入多选', async () => {
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn(() => 'blob:dsh-share-direct'),
    })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() })
    window.localStorage.setItem('dsh-share.direct-single-turn', 'true')

    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    const tail = addTurn(fixture, 'direct', 2)
    addTurn(fixture, 'third', 3)
    const renderImage = vi.fn(async (element: HTMLElement) => {
      expect(element.textContent).toContain('问题 direct')
      expect(element.textContent).toContain('回答 direct')
      expect(element.textContent).not.toContain('问题 first')
      expect(element.textContent).not.toContain('问题 third')
      return new Blob(['png'], { type: 'image/png' })
    })
    const runtime = createShareRuntime(document, { renderImage })

    triggerShareAction(tail, runtime, 'message-2')

    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({
      active: false,
      count: 0,
      total: 0,
    })
    expect(fixture.scroll.querySelector('[data-dsh-share-selection-footer]')).toBeNull()
    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledOnce())
    await vi.waitFor(() => {
      const image = document.querySelector('[data-dsh-share-preview]') as HTMLImageElement
      expect(image.src).toBe('blob:dsh-share-direct')
      expect(image.hidden).toBe(false)
    })

    ;(document.querySelector('[data-dsh-share-close]') as HTMLButtonElement).click()
    clickHeaderShare(runtime, fixture.source)
    expect(runtime.selectionFor('session-1').getSnapshot()).toMatchObject({
      active: true,
      count: 3,
      total: 3,
    })

    runtime.dispose()
  })

  it('单轮入口只为已选问答建立快照，首次选择其他轮次后缓存复用', async () => {
    const fixture = createConversation()
    addTurn(fixture, 'first', 1)
    const secondTail = addTurn(fixture, 'second', 2)
    addTurn(fixture, 'third', 3)
    const cloneNode = vi.spyOn(window.Node.prototype, 'cloneNode')
    const runtime = createShareRuntime(document)
    triggerShareAction(secondTail, runtime, 'message-2')
    await Promise.resolve()

    expect(cloneNode).toHaveBeenCalledTimes(2)
    const first = fixture.scroll.querySelector<HTMLButtonElement>('[data-turn-id="1"]')
    first?.click()
    await Promise.resolve()
    expect(cloneNode).toHaveBeenCalledTimes(4)

    first?.click()
    first?.click()
    await Promise.resolve()
    expect(cloneNode).toHaveBeenCalledTimes(4)

    runtime.dispose()
  })

  it('切换电脑和大字号后重新生成图片并保存偏好', async () => {
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn(() => `blob:dsh-share-${Math.random()}`),
    })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() })

    const fixture = createConversation()
    const tail = addTurn(fixture, 'settings', 1)
    const renderedSettings: Array<{ width: string; fontSize: string }> = []
    const renderImage = vi.fn(async (element: HTMLElement) => {
      renderedSettings.push({
        width: element.style.width,
        fontSize: element.style.getPropertyValue('--dsh-share-font-size'),
      })
      return new Blob(['png'], { type: 'image/png' })
    })
    const runtime = createShareRuntime(document, { renderImage })
    triggerShareAction(tail, runtime)
    ;(fixture.scroll.querySelector('[data-dsh-share-selection-create]') as HTMLButtonElement).click()
    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledTimes(1))
    expect(renderedSettings[0]).toEqual({ width: '768px', fontSize: '16px' })

    const directToggle = document.querySelector('[data-dsh-share-direct-single-turn]') as HTMLInputElement
    const hideProcessToggle = document.querySelector('[data-dsh-share-hide-process]') as HTMLInputElement
    expect(directToggle.checked).toBe(false)
    expect(directToggle.parentElement?.textContent).toContain('分享直接生成图片')
    expect(directToggle.parentElement?.nextElementSibling).toBe(hideProcessToggle.parentElement)
    directToggle.click()
    expect(window.localStorage.getItem('dsh-share.direct-single-turn')).toBe('true')
    expect(renderImage).toHaveBeenCalledTimes(1)

    ;(document.querySelector('[data-dsh-share-choice="width"][data-value="desktop"]') as HTMLButtonElement).click()
    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledTimes(2))
    expect(renderedSettings[1]).toEqual({ width: '1024px', fontSize: '16px' })
    ;(document.querySelector('[data-dsh-share-choice="font-size"][data-value="large"]') as HTMLButtonElement).click()
    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledTimes(3))
    expect(renderedSettings[2]).toEqual({ width: '1024px', fontSize: '18px' })
    expect(window.localStorage.getItem('dsh-share.width')).toBe('desktop')
    expect(window.localStorage.getItem('dsh-share.font-size')).toBe('large')

    runtime.dispose()
  })

  it('导出内容与图片预览双向同步，切换范围立即撤下旧图并保留过程偏好', async () => {
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: vi.fn(() => 'blob:scope') })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() })
    const fixture = createConversation()
    addTurn(fixture, 'scope', 1, true)
    const renders: string[] = []
    const runtime = createShareRuntime(document, { renderImage: async element => {
      renders.push(element.textContent ?? '')
      return new Blob(['png'], { type: 'image/png' })
    } })
    clickHeaderShare(runtime, fixture.source)
    await getDownloadButton(fixture.scroll)
    const trigger = fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-content-trigger]')!
    expect(trigger.textContent).toContain('完整问答')
    for (const label of ['仅 Agent 回复', '不展示过程']) {
      trigger.click()
      const item = await vi.waitFor(() => {
        const items = Array.from(fixture.scroll.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'))
        const target = items.find(button => button.textContent === label)
        expect(target).toBeDefined()
        return target!
      })
      item.click()
      await vi.waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'))
    }
    expect(trigger.textContent).toContain('仅回复')
    expect(window.localStorage.getItem('dsh-share.agent-only')).toBe('true')
    fixture.scroll.querySelector<HTMLButtonElement>('[data-dsh-share-selection-create]')!.click()
    const image = document.querySelector<HTMLImageElement>('[data-dsh-share-preview]')!
    await vi.waitFor(() => expect(image.src).toBe('blob:scope'))
    expect(renders[0]).toContain('最终回答 scope')
    expect(renders[0]).not.toMatch(/问题|Think|Bash/)
    const toggle = document.querySelector<HTMLInputElement>('[data-dsh-share-agent-only]')!
    expect(toggle.checked).toBe(true)
    toggle.click()
    expect(image.hasAttribute('src')).toBe(false)
    expect(document.querySelector<HTMLButtonElement>('[data-dsh-share-download]')!.disabled).toBe(true)
    expect(document.querySelector<HTMLButtonElement>('[data-dsh-share-copy]')!.disabled).toBe(true)
    await vi.waitFor(() => expect(renders[1]).toContain('问题 scope'))
    expect(renders[1]).not.toMatch(/Think|Bash/)
    expect(trigger.textContent).toContain('完整问答')
    expect(window.localStorage.getItem('dsh-share.agent-only')).toBe('false')
    expect(window.localStorage.getItem('dsh-share.hide-process')).toBe('true')
    runtime.dispose()
  })

  it('勾选不展示过程后隐藏 Think、工具调用和中间步骤', async () => {
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn(() => `blob:dsh-share-${Math.random()}`),
    })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() })

    const fixture = createConversation()
    const tail = addTurn(fixture, 'clean', 1, true)
    const renderedContent: string[] = []
    const renderImage = vi.fn(async (element: HTMLElement) => {
      renderedContent.push(element.textContent ?? '')
      return new Blob(['png'], { type: 'image/png' })
    })
    const runtime = createShareRuntime(document, { renderImage })
    triggerShareAction(tail, runtime)
    ;(fixture.scroll.querySelector('[data-dsh-share-selection-create]') as HTMLButtonElement).click()
    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledTimes(1))
    expect(renderedContent[0]).toContain('Think 中间步骤')
    expect(renderedContent[0]).toContain('Bash')

    const toggle = document.querySelector('[data-dsh-share-hide-process]') as HTMLInputElement
    toggle.click()

    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledTimes(2))
    expect(renderedContent[1]).toContain('问题 clean')
    expect(renderedContent[1]).toContain('最终回答 clean')
    expect(renderedContent[1]).not.toContain('Think')
    expect(renderedContent[1]).not.toContain('Bash')
    expect(renderedContent[1]).not.toContain('中间说明')
    expect(window.localStorage.getItem('dsh-share.hide-process')).toBe('true')

    runtime.dispose()
  })

  it('连续修改图片设置时串行渲染，并只执行最后一组待处理设置', async () => {
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn(() => 'blob:dsh-share-latest'),
    })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() })

    let finishFirst: (() => void) | undefined
    let activeRenders = 0
    let maxActiveRenders = 0
    const renderedSettings: Array<{ width: string; fontSize: string }> = []
    const renderImage = vi.fn(async (element: HTMLElement) => {
      activeRenders += 1
      maxActiveRenders = Math.max(maxActiveRenders, activeRenders)
      renderedSettings.push({
        width: element.style.width,
        fontSize: element.style.getPropertyValue('--dsh-share-font-size'),
      })
      if (renderedSettings.length === 1) {
        await new Promise<void>((resolve) => { finishFirst = resolve })
      }
      activeRenders -= 1
      return new Blob(['png'], { type: 'image/png' })
    })

    const fixture = createConversation()
    const tail = addTurn(fixture, 'serial', 1)
    const runtime = createShareRuntime(document, { renderImage })
    triggerShareAction(tail, runtime)
    ;(fixture.scroll.querySelector('[data-dsh-share-selection-create]') as HTMLButtonElement).click()
    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledTimes(1))

    ;(document.querySelector('[data-dsh-share-choice="width"][data-value="desktop"]') as HTMLButtonElement).click()
    ;(document.querySelector('[data-dsh-share-choice="font-size"][data-value="xlarge"]') as HTMLButtonElement).click()
    await new Promise(resolve => window.setTimeout(resolve, 120))
    expect(renderImage).toHaveBeenCalledTimes(1)

    finishFirst?.()
    await vi.waitFor(() => expect(renderImage).toHaveBeenCalledTimes(2))
    expect(renderedSettings).toEqual([
      { width: '768px', fontSize: '16px' },
      { width: '1024px', fontSize: '20px' },
    ])
    expect(maxActiveRenders).toBe(1)

    runtime.dispose()
  })

  it('更新预览时保留旧图，等新图解码后再原位替换', async () => {
    const objectUrls = ['blob:preview-1', 'blob:preview-2']
    const createObjectURL = vi.fn(() => objectUrls.shift() as string)
    const revokeObjectURL = vi.fn()
    Object.defineProperty(URL, 'createObjectURL', { configurable: true, value: createObjectURL })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: revokeObjectURL })

    let finishSecondDecode: (() => void) | undefined
    const decode = vi.fn()
      .mockResolvedValueOnce(undefined)
      .mockImplementationOnce(() => new Promise<void>((resolve) => {
        finishSecondDecode = resolve
      }))
    Object.defineProperty(window.HTMLImageElement.prototype, 'decode', {
      configurable: true,
      value: decode,
    })

    const fixture = createConversation()
    const tail = addTurn(fixture, 'smooth', 1)
    const renderImage = vi.fn(async () => new Blob(['png'], { type: 'image/png' }))
    const runtime = createShareRuntime(document, { renderImage })
    triggerShareAction(tail, runtime)
    ;(fixture.scroll.querySelector('[data-dsh-share-selection-create]') as HTMLButtonElement).click()
    const preview = document.querySelector('[data-dsh-share-preview]') as HTMLImageElement
    await vi.waitFor(() => expect(preview.src).toBe('blob:preview-1'))
    expect(preview.style.width).toBe('768px')

    ;(document.querySelector('[data-dsh-share-choice="width"][data-value="desktop"]') as HTMLButtonElement).click()
    await vi.waitFor(() => expect(decode).toHaveBeenCalledTimes(2))

    expect(preview.hidden).toBe(false)
    expect(preview.src).toBe('blob:preview-1')
    expect(preview.style.width).toBe('768px')
    expect(document.querySelector('[data-dsh-share-status]')?.textContent).toBe('正在更新预览…')
    expect((document.querySelector('[data-dsh-share-copy]') as HTMLButtonElement).disabled).toBe(true)
    expect(revokeObjectURL).not.toHaveBeenCalledWith('blob:preview-1')

    finishSecondDecode?.()
    await vi.waitFor(() => expect(preview.src).toBe('blob:preview-2'))
    expect(preview.style.width).toBe('1024px')
    await vi.waitFor(() => expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview-1'))
    expect((document.querySelector('[data-dsh-share-copy]') as HTMLButtonElement).disabled).toBe(false)

    runtime.dispose()
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview-2')
  })
})
