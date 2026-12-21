import type { ObservableSnapshot } from '@deepseek-ai/dsh-client-store'
import { modalSelector, observeComposition } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { createShareCard, NoRepliesError } from './card.ts'
import {
  selectedTurnsToShareMessages,
  type SelectedTurn,
  type ShareMessage,
} from './content.ts'
import {
  findRenderedTurns,
  snapshotTurnContent,
  type TurnContent,
} from './dom.ts'
import { getDocumentLocale, t, type ShareLocale } from './i18n.ts'
import { createShareMarkdownDownload } from './markdown.ts'
import { createShareHtml } from './html.ts'
import { mountDownloadFormat } from './download-format.ts'
import {
  PreviewDialog,
  downloadMarkdownFile,
  downloadHtmlFile,
  renderShareImage,
  type ImageRenderer,
} from './preview-dialog.ts'
import { loadDirectSingleTurn, loadShareSettings, type ShareSettings } from './settings.ts'
import { STYLE_ID, STYLE_TEXT } from './styles.ts'

export interface InstallOptions {
  getLocale?: () => ShareLocale
  renderImage?: ImageRenderer
  subscribeLocale?: (listener: () => void) => () => void
}

interface RenderRequest {
  content: readonly ShareMessage[]
  epoch: number
  locale: 'zh' | 'en'
  preservePreview: boolean
  settings: ShareSettings
}

export interface ShareSelectionSnapshot {
  active: boolean
  allSelected: boolean
  count: number
  selectedIds: ReadonlySet<string>
  total: number
}

interface SelectableTurn {
  answerAnchors: HTMLElement[]
  content: TurnContent
  id: string
  questionAnchor: HTMLElement
  turn: number
}

interface SessionSelection extends ObservableSnapshot<ShareSelectionSnapshot> {
  title?: string
  available: Map<string, SelectableTurn>
  contentClickHandler?: EventListener
  disposeEscape?: () => void
  dirtySnapshotTurns: Set<string>
  footer?: HTMLElement
  downloadFormat?: ReturnType<typeof mountDownloadFormat>
  listeners: Set<() => void>
  observer?: MutationObserver
  refreshScheduled: boolean
  resizeObserver?: ResizeObserver
  scroll?: HTMLElement
  selected: Map<string, SelectedTurn>
  selectNewTurns: boolean
  sessionId: string
  snapshots: Map<string, SelectedTurn>
  snapshot: ShareSelectionSnapshot
}

export interface ShareRuntime {
  readonly document: Document
  getLocale(): ShareLocale
  selectionFor(sessionId: string): ObservableSnapshot<ShareSelectionSnapshot>
  enterSelection(sessionId: string, source?: HTMLElement, initialTurn?: number, title?: string): void
  cancelSelection(sessionId: string): void
  toggleSelection(sessionId: string, turnId: string): void
  openSelected(sessionId: string): void
  dispose(): void
}

function selectableTurns(root: ParentNode): SelectableTurn[] {
  const turns: SelectableTurn[] = []
  for (const { content, turn } of findRenderedTurns(root)) {
    const questionAnchor = content.prompts[0]
    if (!questionAnchor || content.answers.length === 0) continue
    turns.push({
      answerAnchors: [...new Set(content.answers.map(answer =>
        answer.closest<HTMLElement>('[data-step-process]') ?? answer,
      ))],
      content,
      id: String(turn),
      questionAnchor,
      turn,
    })
  }
  return turns.sort((left, right) => left.turn - right.turn)
}

const SELECTION_OWNED_SELECTOR = [
  '[data-dsh-share-selection-footer]',
  '[data-dsh-share-select-region]',
].join(',')

function isSelectionOwnedNode(node: Node): boolean {
  const element = node instanceof Element ? node : node.parentElement
  return Boolean(element?.matches(SELECTION_OWNED_SELECTOR) || element?.closest(SELECTION_OWNED_SELECTOR))
}

/** 插件自己的 footer、勾选框和文案更新不应再次触发整轮扫描。 */
function mutationNeedsSelectionRefresh(record: MutationRecord): boolean {
  if (isSelectionOwnedNode(record.target)) return false
  const changedNodes = [...record.addedNodes, ...record.removedNodes]
  return changedNodes.length === 0 || changedNodes.some(node => !isSelectionOwnedNode(node))
}

const IMAGE_STATE_SELECTOR = 'img, button[data-variant]'

/** 检测消息内部的图片地址、预览和加载状态变更。 */
function mutationTouchesImageState(record: MutationRecord): boolean {
  if (record.type === 'attributes') return record.target instanceof HTMLImageElement
  const target = record.target instanceof Element ? record.target : record.target.parentElement
  if (target?.closest(IMAGE_STATE_SELECTOR)) return true
  return [...record.addedNodes, ...record.removedNodes].some(node =>
    node instanceof Element
    && (node.matches(IMAGE_STATE_SELECTOR) || node.querySelector(IMAGE_STATE_SELECTOR) !== null),
  )
}

/** 整条消息被替换时，只有发生变化的消息根节点需要检查图片。 */
function imageRootsChanged(previous: readonly HTMLElement[], current: readonly HTMLElement[]): boolean {
  return previous.some((node, index) => node !== current[index] && node.querySelector(IMAGE_STATE_SELECTOR))
    || current.some((node, index) => node !== previous[index] && node.querySelector(IMAGE_STATE_SELECTOR))
}

function makeButton(document: Document, dataName: string): HTMLButtonElement {
  const button = document.createElement('button')
  button.type = 'button'
  button.dataset[dataName] = ''
  return button
}

function appendResponsiveLabel(
  document: Document,
  button: HTMLButtonElement,
  wide: string,
  compact: string,
): void {
  const wideLabel = document.createElement('span')
  wideLabel.dataset.dshShareLabel = 'wide'
  wideLabel.textContent = wide
  const compactLabel = document.createElement('span')
  compactLabel.dataset.dshShareLabel = 'compact'
  compactLabel.textContent = compact
  button.ariaLabel = wide
  button.append(wideLabel, compactLabel)
}

function updateResponsiveLabel(
  button: HTMLButtonElement,
  wide: string,
  compact: string,
): void {
  if (button.ariaLabel !== wide) button.ariaLabel = wide
  const wideLabel = button.querySelector<HTMLElement>('[data-dsh-share-label="wide"]')
  const compactLabel = button.querySelector<HTMLElement>('[data-dsh-share-label="compact"]')
  if (wideLabel && wideLabel.textContent !== wide) wideLabel.textContent = wide
  if (compactLabel && compactLabel.textContent !== compact) compactLabel.textContent = compact
}

export function createShareRuntime(document: Document, options: InstallOptions = {}): ShareRuntime {
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = STYLE_TEXT
  document.head.append(style)

  const renderImage = options.renderImage ?? renderShareImage
  const currentLocale = options.getLocale ?? (() => getDocumentLocale(document))
  let activeContent: readonly ShareMessage[] | undefined
  let activeTitle: string | undefined
  let activeGroupCount = 0
  let renderEpoch = 0
  let pendingRender: RenderRequest | undefined
  let renderRunning = false
  let settingsRenderTimer: number | undefined
  let dialog: PreviewDialog | undefined
  let initialSettings: ShareSettings | undefined

  /** 进入选择时只读取偏好，实际操作前无需创建预览弹窗。 */
  const contentSettings = (): ShareSettings => {
    if (dialog) return dialog.settings
    try {
      return initialSettings ??= loadShareSettings(document.defaultView?.localStorage)
    } catch {
      return initialSettings ??= loadShareSettings()
    }
  }
  const selections = new Map<string, SessionSelection>()

  const preserveScrollPosition = (scroll: HTMLElement, scrollTop: number): void => {
    const previousOverflowAnchor = scroll.style.overflowAnchor
    scroll.style.overflowAnchor = 'none'
    scroll.scrollTop = scrollTop
    const requestFrame = document.defaultView?.requestAnimationFrame
    if (!requestFrame) {
      scroll.style.overflowAnchor = previousOverflowAnchor
      return
    }
    // React 插槽会在状态发布后再提交一次 DOM；跨两帧锁住位置，避开浏览器自动滚动锚定。
    requestFrame(() => {
      scroll.scrollTop = scrollTop
      requestFrame(() => {
        scroll.scrollTop = scrollTop
        scroll.style.overflowAnchor = previousOverflowAnchor
      })
    })
  }

  const selectionFor = (sessionId: string): SessionSelection => {
    const existing = selections.get(sessionId)
    if (existing) return existing
    const listeners = new Set<() => void>()
    const controller: SessionSelection = {
      available: new Map(),
      dirtySnapshotTurns: new Set(),
      refreshScheduled: false,
      selected: new Map(),
      selectNewTurns: true,
      sessionId,
      snapshots: new Map(),
      snapshot: { active: false, allSelected: false, count: 0, selectedIds: new Set(), total: 0 },
      listeners,
      getSnapshot: () => controller.snapshot,
      subscribe: (listener) => {
        listeners.add(listener)
        return () => listeners.delete(listener)
      },
    }
    selections.set(sessionId, controller)
    return controller
  }

  const refreshSelectionCopy = (controller: SessionSelection): void => {
    const strings = t(currentLocale())
    if (controller.scroll) {
      for (const button of controller.scroll.querySelectorAll<HTMLButtonElement>(
        '[data-dsh-share-turn-select]',
      )) {
        const id = button.dataset.turnId ?? ''
        const selected = controller.selected.has(id)
        button.setAttribute('aria-checked', String(selected))
        button.ariaLabel = selected ? t(currentLocale()).unselectTurn : t(currentLocale()).selectTurn
      }
    }
    if (controller.footer) {
      const all = controller.footer.querySelector<HTMLButtonElement>('[data-dsh-share-select-all]')
      const allLabel = controller.footer.querySelector<HTMLElement>('[data-dsh-share-select-all-label]')
      const create = controller.footer.querySelector<HTMLButtonElement>('[data-dsh-share-selection-create]')
      if (all) {
        all.setAttribute('aria-checked', String(controller.snapshot.allSelected))
        if (all.ariaLabel !== strings.selectAll) all.ariaLabel = strings.selectAll
      }
      if (allLabel && allLabel.textContent !== strings.selectAll) allLabel.textContent = strings.selectAll
      if (create) {
        updateResponsiveLabel(create, strings.createSelection, strings.createSelectionCompact)
      }
      controller.downloadFormat?.update(currentLocale(), controller.selected.size, contentSettings())
      if (create) create.disabled = controller.selected.size === 0
    }
  }

  const publishSelection = (controller: SessionSelection, active: boolean): void => {
    const total = controller.available.size
    controller.snapshot = {
      active,
      allSelected: total > 0 && controller.selected.size === total,
      count: controller.selected.size,
      selectedIds: new Set(controller.selected.keys()),
      total,
    }
    refreshSelectionCopy(controller)
    for (const listener of controller.listeners) listener()
  }

  let unsubscribeLocale: (() => void) | undefined
  const subscribeSelectionLocale = (): void => {
    if (unsubscribeLocale || !options.subscribeLocale) return
    unsubscribeLocale = options.subscribeLocale(() => {
      for (const controller of selections.values()) {
        if (controller.snapshot.active) refreshSelectionCopy(controller)
      }
    })
  }
  const unsubscribeSelectionLocaleIfIdle = (): void => {
    if ([...selections.values()].some(controller => controller.snapshot.active)) return
    unsubscribeLocale?.()
    unsubscribeLocale = undefined
  }

  const cleanupSelectionDom = (controller: SessionSelection): void => {
    const scroll = controller.scroll
    const scrollTop = scroll?.scrollTop
    controller.disposeEscape?.()
    controller.disposeEscape = undefined
    controller.observer?.disconnect()
    controller.observer = undefined
    controller.resizeObserver?.disconnect()
    controller.resizeObserver = undefined
    controller.downloadFormat?.dispose()
    controller.downloadFormat = undefined
    controller.footer?.remove()
    controller.footer = undefined
    if (scroll) {
      if (controller.contentClickHandler) {
        scroll.removeEventListener('click', controller.contentClickHandler)
      }
      controller.contentClickHandler = undefined
      for (const region of scroll.querySelectorAll('[data-dsh-share-select-region]')) region.remove()
      for (const button of scroll.querySelectorAll('[data-dsh-share-turn-select]')) button.remove()
      for (const content of scroll.querySelectorAll<HTMLElement>('[data-dsh-share-select-content]')) {
        delete content.dataset.dshShareSelectContent
        delete content.dataset.dshShareSelectTurnId
      }
      for (const anchor of scroll.querySelectorAll<HTMLElement>('[data-dsh-share-select-anchor]')) {
        delete anchor.dataset.dshShareSelectAnchor
      }
      for (const root of scroll.querySelectorAll<HTMLElement>('[data-dsh-share-select-range-root]')) {
        delete root.dataset.dshShareSelectRangeRoot
      }
      delete scroll.dataset.dshShareSelection
      if (scrollTop !== undefined) {
        preserveScrollPosition(scroll, scrollTop)
      }
    }
    controller.scroll = undefined
    controller.refreshScheduled = false
  }

  const resetSelection = (controller: SessionSelection): void => {
    cleanupSelectionDom(controller)
    controller.available.clear()
    controller.selected.clear()
    controller.selectNewTurns = true
    controller.dirtySnapshotTurns.clear()
    controller.snapshots.clear()
    publishSelection(controller, false)
    unsubscribeSelectionLocaleIfIdle()
  }

  const snapshotTurn = (controller: SessionSelection, turn: SelectableTurn): SelectedTurn => {
    const existing = controller.snapshots.get(turn.id)
    if (existing) return existing
    const snapshot: SelectedTurn = {
      content: snapshotTurnContent(turn.content),
      id: turn.id,
      turn: turn.turn,
    }
    controller.snapshots.set(turn.id, snapshot)
    return snapshot
  }

  const toggleSelection = (controller: SessionSelection, turnId: string): void => {
    if (!controller.snapshot.active) return
    const turn = controller.available.get(turnId)
    if (!turn) return
    controller.selectNewTurns = false
    if (controller.selected.has(turnId)) controller.selected.delete(turnId)
    else controller.selected.set(turnId, snapshotTurn(controller, turn))
    publishSelection(controller, true)
  }

  const toggleAll = (controller: SessionSelection): void => {
    if (controller.snapshot.allSelected) {
      controller.selected.clear()
      controller.selectNewTurns = false
    } else {
      controller.selected = new Map(
        [...controller.available.values()].map(turn => [turn.id, snapshotTurn(controller, turn)]),
      )
      controller.selectNewTurns = true
    }
    publishSelection(controller, true)
  }

  const createTurnSelectionButton = (
    controller: SessionSelection,
    turn: SelectableTurn,
    kind: 'question' | 'answer',
  ): HTMLButtonElement => {
    const button = makeButton(document, 'dshShareTurnSelect')
    button.role = 'checkbox'
    button.dataset.turnId = turn.id
    button.dataset.dshShareTurnSelectKind = kind
    const box = document.createElement('span')
    box.dataset.dshShareTurnSelectBox = ''
    button.append(box)
    button.addEventListener('click', (event) => {
      event.preventDefault()
      event.stopPropagation()
      toggleSelection(controller, button.dataset.turnId ?? '')
    })
    return button
  }

  const attachSelectionContent = (
    turn: SelectableTurn,
    anchor: HTMLElement,
    kind: 'question' | 'answer',
  ): void => {
    anchor.dataset.dshShareSelectContent = kind
    anchor.dataset.dshShareSelectTurnId = turn.id
  }

  const attachQuestionSelectionButton = (
    controller: SessionSelection,
    turn: SelectableTurn,
  ): void => {
    const anchor = turn.questionAnchor
    anchor.dataset.dshShareSelectAnchor = ''
    for (const prompt of turn.content.prompts) attachSelectionContent(turn, prompt, 'question')
    let region = [...anchor.children].find(child =>
      child instanceof HTMLElement && child.dataset.dshShareSelectRegion === 'question') as HTMLElement | undefined
    if (!region) {
      region = document.createElement('div')
      region.dataset.dshShareSelectRegion = 'question'
      region.append(createTurnSelectionButton(controller, turn, 'question'))
      anchor.prepend(region)
    }
    const button = region.querySelector<HTMLButtonElement>('[data-dsh-share-turn-select]')
    if (button) button.dataset.turnId = turn.id
  }

  /**
   * 用过程分组容器与独立回答节点作为布局锚点，内容节点仍用于导出与点击选择。
   * 在共同父容器上建立一个覆盖整段回答的绝对定位区间，
   * 内层 sticky 按钮才能像官网一样在长回答中吸顶，并在本轮回答末尾被推走。
   */
  const attachAnswerSelectionButton = (
    controller: SessionSelection,
    turn: SelectableTurn,
  ): void => {
    const first = turn.answerAnchors[0]
    const last = turn.answerAnchors.at(-1)
    const root = first?.parentElement
    if (!first || !last || !root || last.parentElement !== root) return
    for (const content of turn.content.answers) attachSelectionContent(turn, content, 'answer')
    root.dataset.dshShareSelectRangeRoot = ''
    controller.resizeObserver?.observe(root)
    let region = [...root.children].find(child =>
      child instanceof HTMLElement
      && child.dataset.dshShareSelectRegion === 'answer'
      && child.dataset.turnId === turn.id) as HTMLElement | undefined
    if (!region) {
      region = document.createElement('div')
      region.dataset.dshShareSelectRegion = 'answer'
      region.dataset.turnId = turn.id
      const sticky = document.createElement('div')
      sticky.dataset.dshShareSelectSticky = ''
      sticky.append(createTurnSelectionButton(controller, turn, 'answer'))
      region.append(sticky)
      root.append(region)
    }
    const rootRect = root.getBoundingClientRect()
    const firstRect = first.getBoundingClientRect()
    const lastRect = last.getBoundingClientRect()
    region.style.top = `${Math.max(0, firstRect.top - rootRect.top)}px`
    region.style.height = `${Math.max(44, lastRect.bottom - firstRect.top)}px`
    const button = region.querySelector<HTMLButtonElement>('[data-dsh-share-turn-select]')
    if (button) button.dataset.turnId = turn.id
  }

  const attachSelectionButtons = (
    controller: SessionSelection,
    turn: SelectableTurn,
  ): void => {
    attachQuestionSelectionButton(controller, turn)
    attachAnswerSelectionButton(controller, turn)
  }

  const refreshSelection = (controller: SessionSelection): void => {
    const scroll = controller.scroll
    if (!scroll || !controller.snapshot.active) return
    for (const turn of selectableTurns(scroll)) {
      const previous = controller.available.get(turn.id)
      controller.available.set(turn.id, turn)
      const imageUpdated = controller.dirtySnapshotTurns.delete(turn.id)
      if (previous && controller.snapshots.has(turn.id) && (
        imageUpdated
        || imageRootsChanged(previous.content.prompts, turn.content.prompts)
        || imageRootsChanged(previous.content.answers, turn.content.answers)
      )) {
        controller.snapshots.delete(turn.id)
        if (controller.selected.has(turn.id)) {
          controller.selected.set(turn.id, snapshotTurn(controller, turn))
        }
      }
      if (!previous && controller.selectNewTurns) {
        controller.selected.set(turn.id, snapshotTurn(controller, turn))
      }
      attachSelectionButtons(controller, turn)
    }
    publishSelection(controller, true)
  }

  const scheduleRefresh = (controller: SessionSelection): void => {
    if (controller.refreshScheduled) return
    controller.refreshScheduled = true
    Promise.resolve().then(() => {
      controller.refreshScheduled = false
      refreshSelection(controller)
    })
  }

  const createSelectionFooter = (controller: SessionSelection): HTMLElement => {
    const strings = t(currentLocale())
    const footer = document.createElement('div')
    footer.dataset.dshShareSelectionFooter = ''
    const inner = document.createElement('div')
    inner.dataset.dshShareSelectionFooterInner = ''

    const selectAll = makeButton(document, 'dshShareSelectAll')
    selectAll.role = 'checkbox'
    selectAll.ariaLabel = strings.selectAll
    const selectAllBox = document.createElement('span')
    selectAllBox.dataset.dshShareSelectAllBox = ''
    const selectAllLabel = document.createElement('span')
    selectAllLabel.dataset.dshShareSelectAllLabel = ''
    selectAllLabel.textContent = strings.selectAll
    selectAll.append(selectAllBox, selectAllLabel)
    selectAll.addEventListener('click', () => toggleAll(controller))

    const divider = document.createElement('span')
    divider.dataset.dshShareSelectionDivider = ''

    const create = makeButton(document, 'dshShareSelectionCreate')
    appendResponsiveLabel(
      document,
      create,
      strings.createSelection,
      strings.createSelectionCompact,
    )
    create.addEventListener('click', () => {
      const messages = selectedTurnsToShareMessages(controller.selected.values())
      if (messages.length === 0) return
      activeContent = messages
      activeTitle = controller.title
      activeGroupCount = controller.selected.size
      void renderContent(messages, activeGroupCount)
    })

    const actions = document.createElement('div')
    actions.dataset.dshShareSelectionActions = ''
    const htmlStatus = document.createElement('span')
    htmlStatus.role = 'status'
    htmlStatus.dataset.dshShareHtmlStatus = ''
    controller.downloadFormat = mountDownloadFormat(actions, options => {
      htmlStatus.textContent = ''
      ensureDialog().setContentOptions(options)
    }, () => resetSelection(controller), async selectedFormat => {
      const messages = selectedTurnsToShareMessages(controller.selected.values())
      if (!messages.length) return
      const locale = currentLocale()
      const title = controller.title
      const settings = ensureDialog().settings
      htmlStatus.textContent = t(locale)[selectedFormat === 'markdown' ? 'markdownExporting' : 'htmlExporting']
      try {
        if (selectedFormat === 'markdown') {
          const result = await createShareMarkdownDownload(messages, locale, settings)
          if (!footer.isConnected) return
          downloadMarkdownFile(document, result.markdown, title)
          htmlStatus.textContent = result.missingImages ? t(currentLocale()).markdownMissingImages : ''
        } else {
          const result = await createShareHtml(document, messages, locale, settings)
          if (!footer.isConnected) return
          downloadHtmlFile(document, result.html, title)
          htmlStatus.textContent = result.missingImages ? t(currentLocale()).htmlMissingImages : ''
        }
      } catch (error) {
        if (footer.isConnected) {
          htmlStatus.textContent = error instanceof NoRepliesError ? t(currentLocale()).noReplies
            : t(currentLocale())[selectedFormat === 'markdown' ? 'markdownExportFailed' : 'htmlExportFailed']
        }
      }
    })
    inner.append(selectAll, divider, actions, create, htmlStatus)
    footer.append(inner)
    return footer
  }

  const clearSettingsRenderTimer = (): void => {
    if (settingsRenderTimer === undefined) return
    document.defaultView?.clearTimeout(settingsRenderTimer)
    settingsRenderTimer = undefined
  }

  const createRenderRequest = (
    content: readonly ShareMessage[],
    groupCount: number,
    preservePreview = false,
    epoch = ++renderEpoch,
  ): RenderRequest => {
    const locale = currentLocale()
    const preview = ensureDialog()
    const settings = preview.settings
    preview.showLoading(groupCount, preservePreview, true)
    return { content, epoch, locale, preservePreview, settings }
  }

  const executeRender = async (request: RenderRequest): Promise<void> => {
    const preview = ensureDialog()
    let card: ReturnType<typeof createShareCard> | undefined
    try {
      card = createShareCard(document, request.content, request.locale, request.settings)
      const blob = await renderImage(card.element)
      if (request.epoch === renderEpoch) {
        await preview.showResult(blob, () => request.epoch === renderEpoch)
      }
    } catch (error) {
      if (request.epoch === renderEpoch) {
        if (error instanceof NoRepliesError) {
          preview.showError(false, t(request.locale).noReplies)
          return
        }
        console.warn('[dsh-share] Failed to render conversation image', error)
        preview.showError(request.preservePreview)
      }
    } finally {
      card?.dispose()
    }
  }

  /** 图片生成不可取消，因此只允许一个画布任务运行；等待中的请求只保留最新一次。 */
  const drainRenderQueue = async (): Promise<void> => {
    if (renderRunning) return
    renderRunning = true
    try {
      while (pendingRender) {
        const request = pendingRender
        pendingRender = undefined
        await executeRender(request)
      }
    } finally {
      renderRunning = false
      if (pendingRender) void drainRenderQueue()
    }
  }

  const renderContent = (
    content: readonly ShareMessage[],
    groupCount: number,
    preservePreview = false,
  ): void => {
    clearSettingsRenderTimer()
    pendingRender = createRenderRequest(content, groupCount, preservePreview)
    void drainRenderQueue()
  }

  const scheduleSettingsRender = (
    content: readonly ShareMessage[],
    groupCount: number,
  ): void => {
    clearSettingsRenderTimer()
    pendingRender = undefined
    const epoch = ++renderEpoch
    dialog?.showPendingUpdate()
    const window = document.defaultView
    if (!window) {
      pendingRender = createRenderRequest(content, groupCount, true, epoch)
      void drainRenderQueue()
      return
    }
    // 连续点击宽度、字号或过程开关时，只渲染用户最终停留的设置。
    settingsRenderTimer = window.setTimeout(() => {
      settingsRenderTimer = undefined
      if (epoch !== renderEpoch) return
      pendingRender = createRenderRequest(content, groupCount, true, epoch)
      void drainRenderQueue()
    }, 80)
  }

  const invalidateRenderQueue = (): void => {
    clearSettingsRenderTimer()
    pendingRender = undefined
    renderEpoch += 1
  }

  function ensureDialog(): PreviewDialog {
    if (dialog) return dialog
    dialog = new PreviewDialog(document, {
      getConversationTitle: () => activeTitle,
      getLocale: currentLocale,
      onSettingsChange: settings => {
        for (const controller of selections.values()) {
          controller.downloadFormat?.update(currentLocale(), controller.selected.size, settings)
        }
        if (activeContent && dialog?.element.open) scheduleSettingsRender(activeContent, activeGroupCount)
      },
      onDismiss: () => {
        activeContent = undefined
        activeGroupCount = 0
        invalidateRenderQueue()
      },
    })
    return dialog
  }

  const directSingleTurnEnabled = (): boolean => {
    if (dialog) return dialog.directSingleTurn
    try {
      return loadDirectSingleTurn(document.defaultView?.localStorage)
    } catch {
      return false
    }
  }

  const enterSelection = (sessionId: string, source?: HTMLElement, initialTurn?: number, title?: string): void => {
    for (const [id, other] of selections) {
      if (id !== sessionId && other.snapshot.active) resetSelection(other)
    }
    const controller = selectionFor(sessionId)
    if (controller.snapshot.active) return
    resetSelection(controller)
    controller.title = title
    const root = source?.closest<HTMLElement>('[data-phase]')
    const scroll = root?.querySelector<HTMLElement>('[data-conversation-scroll]')
      ?? document.querySelector<HTMLElement>('[data-conversation-scroll]')
    if (!scroll) return
    if (initialTurn !== undefined && directSingleTurnEnabled()) {
      const selected = selectableTurns(scroll).find(turn => turn.turn === initialTurn)
      if (!selected) return
      const messages = selectedTurnsToShareMessages([{
        content: snapshotTurnContent(selected.content),
        id: selected.id,
        turn: selected.turn,
      }])
      activeContent = messages
      activeTitle = controller.title
      activeGroupCount = 1
      void renderContent(messages, activeGroupCount)
      return
    }
    subscribeSelectionLocale()
    const scrollTop = scroll.scrollTop
    controller.scroll = scroll
    controller.selectNewTurns = initialTurn === undefined
    scroll.dataset.dshShareSelection = ''
    controller.contentClickHandler = (event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      if (target.closest('[data-dsh-share-turn-select]')) return
      const content = target.closest<HTMLElement>('[data-dsh-share-select-content]')
      if (!content || !scroll.contains(content)) return
      event.preventDefault()
      event.stopPropagation()
      toggleSelection(controller, content.dataset.dshShareSelectTurnId ?? '')
    }
    scroll.addEventListener('click', controller.contentClickHandler)
    const composition = observeComposition(document)
    // 菜单在捕获阶段处理 Esc；这里只消费当前会话的退出操作，避免计入宿主的双击 Esc。
    const onEscape = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape' || event.defaultPrevented || event.repeat || composition.guards(event)
        || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return
      if (!controller.footer?.isConnected || scroll.closest('[hidden], [inert], [aria-hidden="true"]')
        || document.querySelector(`dialog[open], ${modalSelector}`)) return
      const target = event.target instanceof Element ? event.target : document.activeElement
      if (target && target !== document.body && target !== document.documentElement
        && (!(root ?? scroll).contains(target)
          || target.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""], .xterm'))) return
      event.preventDefault()
      resetSelection(controller)
    }
    document.addEventListener('keydown', onEscape)
    controller.disposeEscape = () => {
      document.removeEventListener('keydown', onEscape)
      composition.dispose()
    }
    const ResizeObserverConstructor = document.defaultView?.ResizeObserver
    if (ResizeObserverConstructor) {
      controller.resizeObserver = new ResizeObserverConstructor(entries => {
        const pane = entries.find(entry => entry.target === scroll)
        if (pane) controller.footer?.toggleAttribute('data-dsh-share-compact', pane.contentRect.width <= 720)
        scheduleRefresh(controller)
      })
      controller.resizeObserver.observe(scroll)
    }
    publishSelection(controller, true)
    refreshSelection(controller)
    if (initialTurn !== undefined) {
      const selected = controller.available.get(String(initialTurn))
      if (selected) controller.selected.set(selected.id, snapshotTurn(controller, selected))
    }
    controller.footer = createSelectionFooter(controller)
    scroll.append(controller.footer)
    publishSelection(controller, true)
    const MutationObserverConstructor = document.defaultView?.MutationObserver
    if (MutationObserverConstructor) {
      controller.observer = new MutationObserverConstructor((records) => {
        const relevant = records.filter(mutationNeedsSelectionRefresh)
        if (relevant.length === 0) return
        for (const record of relevant) {
          if (!(record.target instanceof Element)) continue
          const owner = record.target.closest<HTMLElement>('[data-dsh-share-select-turn-id]')
          const id = owner?.dataset.dshShareSelectTurnId
          if (id && mutationTouchesImageState(record)) controller.dirtySnapshotTurns.add(id)
        }
        scheduleRefresh(controller)
      })
      controller.observer.observe(scroll, {
        attributeFilter: ['src', 'srcset'],
        attributes: true,
        childList: true,
        subtree: true,
      })
    }
    preserveScrollPosition(scroll, scrollTop)
  }

  let disposed = false
  return {
    document,
    getLocale: currentLocale,
    selectionFor,
    enterSelection,
    cancelSelection: (sessionId) => {
      resetSelection(selectionFor(sessionId))
    },
    toggleSelection: (sessionId, turnId) => toggleSelection(selectionFor(sessionId), turnId),
    openSelected: (sessionId) => {
      const controller = selectionFor(sessionId)
      const messages = selectedTurnsToShareMessages(controller.selected.values())
      if (messages.length === 0) return
      activeContent = messages
      activeTitle = controller.title
      activeGroupCount = controller.selected.size
      void renderContent(messages, activeGroupCount)
    },
    dispose: () => {
      if (disposed) return
      disposed = true
      activeContent = undefined
      activeGroupCount = 0
      invalidateRenderQueue()
      for (const controller of selections.values()) {
        cleanupSelectionDom(controller)
        controller.listeners.clear()
        controller.available.clear()
        controller.dirtySnapshotTurns.clear()
        controller.selected.clear()
        controller.snapshots.clear()
      }
      selections.clear()
      unsubscribeLocale?.()
      unsubscribeLocale = undefined
      style.remove()
      dialog?.destroy()
      dialog = undefined
    },
  }
}
