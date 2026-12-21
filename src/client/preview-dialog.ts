import { toBlob } from 'html-to-image'
import { createDownloadFilename } from './filename.ts'
import { createPagesZip } from './zip.ts'
import { shareExportBackground } from './background.ts'
import { t, type ShareLocale, type Translation } from './i18n.ts'
import { createSharePages } from './pagination.ts'
import {
  loadDirectSingleTurn,
  loadShareSettings,
  saveDirectSingleTurn,
  saveShareSettings,
  WIDTH_PRESETS,
  type FontSizePreset,
  type ShareSettings,
  type WidthPreset,
} from './settings.ts'

const TRANSPARENT_IMAGE_PLACEHOLDER =
  'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='

// 保守导出预算，不代表浏览器硬上限；倍率不足以容纳完整内容时明确失败。
const MAX_IMAGE_SIDE = 32767
const MAX_IMAGE_AREA = 32 * 1024 * 1024
const IMAGE_PIXEL_RATIOS = [2, 1, 0.5] as const

/**
 * Keep per-node inline styles bounded while preserving the visual properties
 * used by the share card. html-to-image otherwise inlines all ~1,000 computed
 * properties on every cloned node.
 */
export const SHARE_IMAGE_STYLE_PROPERTIES = [
  'display', 'box-sizing', 'width', 'height', 'max-width', 'margin', 'padding',
  'position', 'inset-block', 'inset-inline', 'overflow', 'object-fit',
  'table-layout', 'gap', 'flex-flow', 'place-content', 'place-items',
  'border', 'border-block', 'border-block-start', 'border-block-end',
  'border-inline', 'border-left', 'border-collapse', 'border-radius', 'box-shadow',
  'corner-shape', 'background-color', 'color', 'color-scheme', 'opacity', 'fill', 'stroke',
  // html-to-image applies its small font-size compatibility adjustment only
  // when font-size is listed explicitly, after the font shorthand.
  'font', 'font-size', 'letter-spacing', 'text-align', 'vertical-align', 'white-space',
  'word-break', 'overflow-wrap', 'text-overflow', 'text-autospace', '-webkit-font-smoothing',
  'list-style',
] as const

export type ImageRenderer = (element: HTMLElement) => Promise<Blob | Blob[]>

export async function renderShareImage(element: HTMLElement): Promise<Blob | Blob[]> {
  const options = {
    backgroundColor: shareExportBackground(element),
    imagePlaceholder: TRANSPARENT_IMAGE_PLACEHOLDER,
    skipFonts: true,
    skipAutoScale: true,
    includeStyleProperties: [...SHARE_IMAGE_STYLE_PROPERTIES],
  }
  const cards = await createSharePages(element)
  const images: Blob[] = []
  try {
    for (const card of cards.elements) {
      const rect = card.getBoundingClientRect()
      const width = Math.ceil(rect.width)
      const height = Math.ceil(rect.height)
      let blob: Blob | null = null
      let cause: unknown
      for (const pixelRatio of IMAGE_PIXEL_RATIOS) {
        const imageWidth = Math.floor(width * pixelRatio)
        const imageHeight = Math.floor(height * pixelRatio)
        if (!Number.isFinite(imageWidth) || !Number.isFinite(imageHeight)
          || imageWidth < 1 || imageHeight < 1
          || imageWidth > MAX_IMAGE_SIDE || imageHeight > MAX_IMAGE_SIDE
          || imageWidth * imageHeight > MAX_IMAGE_AREA) continue
        try {
          blob = await toBlob(card, { ...options, width, height, pixelRatio })
          if (blob?.size) break
        } catch (error) {
          cause = error
        }
      }
      if (!blob?.size) throw new Error('Could not render a complete image within the export budget', { cause })
      images.push(blob)
    }
    return images.length === 1 ? images[0]! : images
  } finally {
    cards.dispose()
  }
}

export function downloadMarkdownFile(document: Document, markdown: string, title?: string): void {
  if (!markdown) return
  const objectUrl = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }))
  const anchor = document.createElement('a')
  anchor.href = objectUrl
  anchor.download = createDownloadFilename('md', title)
  anchor.click()
  document.defaultView?.setTimeout(() => URL.revokeObjectURL(objectUrl), 0)
}

/** 下载独立HTML文档，给宿主留出读取Blob的时间。 */
export function downloadHtmlFile(document: Document, html: string, title?: string): void {
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = createDownloadFilename('html', title)
  anchor.click()
  document.defaultView?.setTimeout(() => URL.revokeObjectURL(url), 60000)
}

interface PreviewDialogOptions {
  getConversationTitle?(): string | undefined
  getLocale(): ShareLocale
  onSettingsChange(settings: ShareSettings): void
  onDismiss(): void
}

export class PreviewDialog {
  readonly element: HTMLDialogElement
  private readonly title: HTMLElement
  private readonly image: HTMLImageElement
  private readonly message: HTMLElement
  private readonly status: HTMLElement
  private readonly copyButton: HTMLButtonElement
  private readonly downloadButton: HTMLButtonElement
  private readonly downloadAllButton: HTMLButtonElement
  private readonly directSingleTurnInput: HTMLInputElement
  private readonly hideProcessInput: HTMLInputElement
  private readonly agentOnlyInput: HTMLInputElement
  private readonly choiceButtons: HTMLButtonElement[]
  private readonly storage?: Storage
  private currentSettings: ShareSettings
  private currentDirectSingleTurn: boolean
  private blob?: Blob
  private objectUrl?: string
  private pages: Blob[] = []
  private pageUrls: string[] = []
  private pageIndex = 0
  private archiveJob?: AbortController
  private readonly pager: HTMLElement
  private readonly previousPage: HTMLButtonElement
  private readonly nextPage: HTMLButtonElement
  private readonly pageLabel: HTMLElement

  constructor(
    private readonly document: Document,
    private readonly options: PreviewDialogOptions,
  ) {
    const strings = t(options.getLocale())
    let storage: Storage | undefined
    try {
      storage = document.defaultView?.localStorage
    } catch {
      storage = undefined
    }
    this.storage = storage
    this.currentSettings = loadShareSettings(storage)
    this.currentDirectSingleTurn = loadDirectSingleTurn(storage)

    const dialog = document.createElement('dialog')
    dialog.dataset.dshShareDialog = ''
    dialog.innerHTML = `
      <div class="dsh-share-dialog__header">
        <span data-dsh-share-title></span>
        <button class="dsh-share-dialog__close" data-dsh-share-close type="button"></button>
      </div>
      <div class="dsh-share-dialog__controls">
        <div class="dsh-share-dialog__field">
          <span class="dsh-share-dialog__field-label" data-dsh-share-width-label></span>
          <div class="dsh-share-dialog__segmented" data-dsh-share-width role="group"></div>
        </div>
        <div class="dsh-share-dialog__field">
          <span class="dsh-share-dialog__field-label" data-dsh-share-font-size-label></span>
          <div class="dsh-share-dialog__segmented" data-dsh-share-font-size role="group"></div>
        </div>
        <div class="dsh-share-dialog__toggles">
          <label class="dsh-share-dialog__toggle">
            <input data-dsh-share-direct-single-turn type="checkbox" />
            <span data-dsh-share-direct-single-turn-label></span>
          </label>
          <label class="dsh-share-dialog__toggle">
            <input data-dsh-share-hide-process type="checkbox" />
            <span data-dsh-share-hide-process-label></span>
          </label>
          <label class="dsh-share-dialog__toggle">
            <input data-dsh-share-agent-only type="checkbox" />
            <span data-dsh-share-agent-only-label></span>
          </label>
        </div>
      </div>
      <div class="dsh-share-dialog__body">
        <p class="dsh-share-dialog__message" data-dsh-share-message role="status"></p>
        <img class="dsh-share-dialog__preview" data-dsh-share-preview hidden alt="" />
      </div>
      <div class="dsh-share-dialog__footer">
        <span data-dsh-share-pages hidden>
          <button class="dsh-share-dialog__action" data-dsh-share-prev type="button"></button>
          <span data-dsh-share-page-label aria-live="polite"></span>
          <button class="dsh-share-dialog__action" data-dsh-share-next type="button"></button>
        </span>
        <span class="dsh-share-dialog__status" data-dsh-share-status role="status"></span>
        <button class="dsh-share-dialog__action" data-dsh-share-download type="button"></button>
        <button class="dsh-share-dialog__action" data-dsh-share-download-all type="button" hidden disabled></button>
        <button class="dsh-share-dialog__action dsh-share-dialog__action--primary" data-dsh-share-copy type="button"></button>
      </div>`

    this.element = dialog
    this.title = dialog.querySelector('[data-dsh-share-title]') as HTMLElement
    this.image = dialog.querySelector('[data-dsh-share-preview]') as HTMLImageElement
    this.message = dialog.querySelector('[data-dsh-share-message]') as HTMLElement
    this.status = dialog.querySelector('[data-dsh-share-status]') as HTMLElement
    this.pager = dialog.querySelector('[data-dsh-share-pages]') as HTMLElement
    this.previousPage = dialog.querySelector('[data-dsh-share-prev]') as HTMLButtonElement
    this.nextPage = dialog.querySelector('[data-dsh-share-next]') as HTMLButtonElement
    this.pageLabel = dialog.querySelector('[data-dsh-share-page-label]') as HTMLElement
    this.previousPage.addEventListener('click', () => this.selectPage(this.pageIndex - 1))
    this.nextPage.addEventListener('click', () => this.selectPage(this.pageIndex + 1))
    this.copyButton = dialog.querySelector('[data-dsh-share-copy]') as HTMLButtonElement
    this.downloadButton = dialog.querySelector('[data-dsh-share-download]') as HTMLButtonElement
    this.downloadAllButton = dialog.querySelector('[data-dsh-share-download-all]') as HTMLButtonElement
    this.directSingleTurnInput = dialog.querySelector('[data-dsh-share-direct-single-turn]') as HTMLInputElement
    this.hideProcessInput = dialog.querySelector('[data-dsh-share-hide-process]') as HTMLInputElement
    this.agentOnlyInput = dialog.querySelector('[data-dsh-share-agent-only]') as HTMLInputElement

    const widthGroup = dialog.querySelector('[data-dsh-share-width]') as HTMLElement
    const fontSizeGroup = dialog.querySelector('[data-dsh-share-font-size]') as HTMLElement
    const widthChoices: Array<[WidthPreset, string]> = [
      ['phone', strings.phone],
      ['tablet', strings.tablet],
      ['desktop', strings.desktop],
    ]
    const fontSizeChoices: Array<[FontSizePreset, string]> = [
      ['normal', strings.normal],
      ['large', strings.large],
      ['xlarge', strings.xlarge],
    ]
    for (const [value, label] of widthChoices) {
      widthGroup.append(this.createChoice('width', value, label))
    }
    for (const [value, label] of fontSizeChoices) {
      fontSizeGroup.append(this.createChoice('font-size', value, label))
    }
    this.choiceButtons = Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-dsh-share-choice]'))

    const close = dialog.querySelector('[data-dsh-share-close]') as HTMLButtonElement
    const widthLabel = dialog.querySelector('[data-dsh-share-width-label]') as HTMLElement
    const fontSizeLabel = dialog.querySelector('[data-dsh-share-font-size-label]') as HTMLElement
    const directSingleTurnLabel = dialog.querySelector('[data-dsh-share-direct-single-turn-label]') as HTMLElement
    const hideProcessLabel = dialog.querySelector('[data-dsh-share-hide-process-label]') as HTMLElement
    const agentOnlyLabel = dialog.querySelector('[data-dsh-share-agent-only-label]') as HTMLElement
    this.title.textContent = strings.title
    widthLabel.textContent = strings.width
    fontSizeLabel.textContent = strings.fontSize
    directSingleTurnLabel.textContent = strings.directSingleTurn
    hideProcessLabel.textContent = strings.hideProcess
    agentOnlyLabel.textContent = strings.agentOnly
    widthGroup.ariaLabel = strings.width
    fontSizeGroup.ariaLabel = strings.fontSize
    close.textContent = '×'
    close.title = strings.close
    close.ariaLabel = strings.close
    this.copyButton.textContent = strings.copy
    this.downloadButton.textContent = strings.download
    this.downloadAllButton.textContent = strings.downloadAll
    this.downloadAllButton.title = strings.downloadAllHint

    close.addEventListener('click', () => this.close())
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) this.close()
    })
    dialog.addEventListener('close', () => {
      this.clearResult()
      this.options.onDismiss()
    })
    this.copyButton.addEventListener('click', () => void this.copy())
    this.downloadButton.addEventListener('click', () => this.download())
    this.downloadAllButton.addEventListener('click', () => void this.downloadAll())
    this.directSingleTurnInput.addEventListener('change', () => {
      this.currentDirectSingleTurn = this.directSingleTurnInput.checked
      saveDirectSingleTurn(this.storage, this.currentDirectSingleTurn)
      this.updateControlState()
    })
    this.hideProcessInput.addEventListener('change', () => this.setContentOptions({ hideProcess: this.hideProcessInput.checked }))
    this.agentOnlyInput.addEventListener('change', () => this.setContentOptions({ agentOnly: this.agentOnlyInput.checked }))
    this.updateControlState()
    document.body.append(dialog)
  }

  get settings(): ShareSettings {
    return { ...this.currentSettings }
  }

  /** 两处内容开关共用同一设置；切换范围时立即丢弃旧图片，避免误导出。 */
  setContentOptions(options: Partial<Pick<ShareSettings, 'hideProcess' | 'agentOnly'>>): void {
    const next = { ...this.currentSettings, ...options }
    if (next.hideProcess === this.currentSettings.hideProcess && next.agentOnly === this.currentSettings.agentOnly) return
    this.clearImageResult()
    this.currentSettings = next
    saveShareSettings(this.storage, next)
    this.updateControlState()
    this.options.onSettingsChange(this.settings)
  }

  get directSingleTurn(): boolean {
    return this.currentDirectSingleTurn
  }

  /** 弹窗会跨语言切换复用；每次显示前都从 DSH 官方 locale 刷新静态文案。 */
  private updateCopy(): Translation {
    const strings = t(this.options.getLocale())
    const widthGroup = this.element.querySelector<HTMLElement>('[data-dsh-share-width]')
    const fontSizeGroup = this.element.querySelector<HTMLElement>('[data-dsh-share-font-size]')
    const close = this.element.querySelector<HTMLButtonElement>('[data-dsh-share-close]')
    const labels: Record<string, string> = {
      phone: strings.phone,
      tablet: strings.tablet,
      desktop: strings.desktop,
      normal: strings.normal,
      large: strings.large,
      xlarge: strings.xlarge,
    }
    const widthLabel = this.element.querySelector<HTMLElement>('[data-dsh-share-width-label]')
    const fontSizeLabel = this.element.querySelector<HTMLElement>('[data-dsh-share-font-size-label]')
    const directSingleTurnLabel = this.element.querySelector<HTMLElement>('[data-dsh-share-direct-single-turn-label]')
    const hideProcessLabel = this.element.querySelector<HTMLElement>('[data-dsh-share-hide-process-label]')
    const agentOnlyLabel = this.element.querySelector<HTMLElement>('[data-dsh-share-agent-only-label]')
    if (widthLabel) widthLabel.textContent = strings.width
    if (fontSizeLabel) fontSizeLabel.textContent = strings.fontSize
    if (directSingleTurnLabel) directSingleTurnLabel.textContent = strings.directSingleTurn
    if (hideProcessLabel) hideProcessLabel.textContent = strings.hideProcess
    if (agentOnlyLabel) agentOnlyLabel.textContent = strings.agentOnly
    if (widthGroup) widthGroup.ariaLabel = strings.width
    if (fontSizeGroup) fontSizeGroup.ariaLabel = strings.fontSize
    if (close) {
      close.title = strings.close
      close.ariaLabel = strings.close
    }
    for (const button of this.choiceButtons) {
      button.textContent = labels[button.dataset.value ?? ''] ?? button.textContent
    }
    this.copyButton.textContent = strings.copy
    this.downloadButton.textContent = strings.download
    this.downloadAllButton.textContent = strings.downloadAll
    this.downloadAllButton.title = strings.downloadAllHint
    if (this.pages.length) this.selectPage(this.pageIndex)
    return strings
  }

  showLoading(
    turnCount: number,
    preservePreview = false,
    selectionExport = false,
  ): void {
    this.cancelArchive()
    const strings = this.updateCopy()
    const canPreserve = preservePreview && this.blob !== undefined && this.objectUrl !== undefined
    this.title.textContent = selectionExport ? strings.selectedTitle(turnCount) : strings.title
    this.element.ariaBusy = 'true'
    this.copyButton.disabled = true
    this.downloadButton.disabled = true
    this.downloadAllButton.disabled = true

    if (canPreserve) {
      this.message.hidden = true
      this.image.hidden = false
      this.status.textContent = strings.updating
      this.open()
      return
    }

    this.clearImageResult()
    this.message.hidden = false
    this.message.textContent = strings.loading
    this.image.hidden = true
    this.status.textContent = ''
    this.open()
  }

  /** 设置连续变化时先保留当前预览，只更新轻量状态；图片稍后统一重算。 */
  showPendingUpdate(): void {
    this.cancelArchive()
    const strings = this.updateCopy()
    const canPreserve = this.blob !== undefined && this.objectUrl !== undefined
    this.element.ariaBusy = 'true'
    this.copyButton.disabled = true
    this.downloadButton.disabled = true
    this.downloadAllButton.disabled = true
    if (canPreserve) {
      this.message.hidden = true
      this.image.hidden = false
      this.status.textContent = strings.updating
    } else {
      this.message.hidden = false
      this.message.textContent = strings.loading
      this.image.hidden = true
      this.status.textContent = ''
    }
    this.open()
  }

  /** 先在独立 img 中完成解码，再原位替换当前预览，避免出现空白帧。 */
  async showResult(result: Blob | Blob[], isCurrent: () => boolean = () => true): Promise<boolean> {
    const pages = Array.isArray(result) ? result : [result]
    if (!pages.length) throw new Error('No image pages')
    const urls: string[] = []
    try {
      for (const blob of pages) {
        const nextObjectUrl = URL.createObjectURL(blob)
        urls.push(nextObjectUrl)
        const preloader = this.document.createElement('img')
        preloader.src = nextObjectUrl
        if (typeof preloader.decode === 'function') await preloader.decode()
        else await this.waitForImage(preloader)
      }

      if (!isCurrent()) {
        urls.forEach(url => URL.revokeObjectURL(url))
        return false
      }
    } catch (error) {
      urls.forEach(url => URL.revokeObjectURL(url))
      throw error
    }

    this.cancelArchive()
    const previousUrls = this.pageUrls
    this.pages = pages
    this.pageUrls = urls
    this.selectPage(0)
    this.image.style.width = `${WIDTH_PRESETS[this.currentSettings.width]}px`
    this.image.hidden = false
    this.message.hidden = true
    this.status.textContent = ''
    this.element.ariaBusy = 'false'
    this.copyButton.disabled = false
    this.downloadButton.disabled = false
    this.downloadAllButton.disabled = false

    // 新图已进入解码缓存；延后一帧释放旧 URL，保证浏览器完成原位绘制。
    await this.nextFrame()
    previousUrls.forEach(url => URL.revokeObjectURL(url))
    return true
  }

  private selectPage(index: number): void {
    if (index < 0 || index >= this.pages.length) return
    this.pageIndex = index
    this.blob = this.pages[index]
    this.objectUrl = this.pageUrls[index]
    this.image.src = this.objectUrl!
    this.status.textContent = ''
    const strings = t(this.options.getLocale())
    this.pager.hidden = this.pages.length <= 1
    this.downloadAllButton.hidden = this.pages.length <= 1
    this.previousPage.textContent = strings.previousPage
    this.nextPage.textContent = strings.nextPage
    this.previousPage.disabled = index === 0
    this.nextPage.disabled = index === this.pages.length - 1
    this.pageLabel.textContent = strings.pageNumber(index + 1, this.pages.length)
    this.copyButton.textContent = this.pages.length > 1 ? strings.copyPage : strings.copy
    this.downloadButton.textContent = this.pages.length > 1 ? strings.downloadPage : strings.download
  }

  showError(preservePreview = false, message?: string): void {
    const strings = t(this.options.getLocale())
    const canPreserve = preservePreview && this.blob !== undefined && this.objectUrl !== undefined
    this.element.ariaBusy = 'false'
    if (canPreserve) {
      this.message.hidden = true
      this.image.hidden = false
      this.status.textContent = strings.updateFailed
      this.copyButton.disabled = false
      this.downloadButton.disabled = false
      this.downloadAllButton.disabled = false
      this.open()
      return
    }

    this.clearImageResult()
    this.message.hidden = false
    this.message.textContent = message ?? strings.renderFailed
    this.image.hidden = true
    this.copyButton.disabled = true
    this.downloadButton.disabled = true
    this.downloadAllButton.disabled = true
    this.open()
  }

  private waitForImage(image: HTMLImageElement): Promise<void> {
    return new Promise((resolve, reject) => {
      image.addEventListener('load', () => resolve(), { once: true })
      image.addEventListener('error', () => reject(new Error('Failed to decode preview image')), { once: true })
    })
  }

  private nextFrame(): Promise<void> {
    const requestFrame = this.document.defaultView?.requestAnimationFrame
    if (!requestFrame) return Promise.resolve()
    return new Promise(resolve => requestFrame(() => resolve()))
  }

  destroy(): void {
    this.clearResult()
    this.element.remove()
  }

  private open(): void {
    if (this.element.open) return
    if (typeof this.element.showModal === 'function') this.element.showModal()
    else this.element.setAttribute('open', '')
  }

  private close(): void {
    if (typeof this.element.close === 'function') this.element.close()
    else {
      this.element.removeAttribute('open')
      this.clearResult()
      this.options.onDismiss()
    }
  }

  private createChoice(
    kind: 'width' | 'font-size',
    value: WidthPreset | FontSizePreset,
    label: string,
  ): HTMLButtonElement {
    const button = this.document.createElement('button')
    button.type = 'button'
    button.className = 'dsh-share-dialog__choice'
    button.dataset.dshShareChoice = kind
    button.dataset.value = value
    button.textContent = label
    button.addEventListener('click', () => {
      const next = kind === 'width'
        ? { ...this.currentSettings, width: value as WidthPreset }
        : { ...this.currentSettings, fontSize: value as FontSizePreset }
      if (next.width === this.currentSettings.width && next.fontSize === this.currentSettings.fontSize) return
      this.currentSettings = next
      saveShareSettings(this.storage, next)
      this.updateControlState()
      this.options.onSettingsChange(this.settings)
    })
    return button
  }

  private updateControlState(): void {
    for (const button of this.choiceButtons) {
      const selected = button.dataset.dshShareChoice === 'width'
        ? button.dataset.value === this.currentSettings.width
        : button.dataset.value === this.currentSettings.fontSize
      button.setAttribute('aria-pressed', String(selected))
    }
    this.directSingleTurnInput.checked = this.currentDirectSingleTurn
    this.hideProcessInput.checked = this.currentSettings.hideProcess
    this.agentOnlyInput.checked = !!this.currentSettings.agentOnly
  }

  private clearResult(): void {
    this.clearImageResult()
  }

  private clearImageResult(): void {
    this.cancelArchive()
    this.blob = undefined
    this.pageUrls.forEach(url => URL.revokeObjectURL(url))
    this.pageUrls = []
    this.pages = []
    this.pager.hidden = true
    this.downloadAllButton.hidden = true
    this.downloadAllButton.disabled = true
    this.objectUrl = undefined
    this.image.removeAttribute('src')
    this.status.textContent = ''
    this.element.ariaBusy = 'false'
  }

  private async copy(): Promise<void> {
    if (!this.blob) return
    const strings = t(this.options.getLocale())
    const clipboard = this.document.defaultView?.navigator.clipboard
    const ClipboardItemConstructor = this.document.defaultView?.ClipboardItem
    if (!clipboard?.write || !ClipboardItemConstructor) {
      this.status.textContent = strings.copyUnsupported
      return
    }

    try {
      await clipboard.write([new ClipboardItemConstructor({ 'image/png': this.blob })])
      this.status.textContent = strings.copied
    } catch (error) {
      console.warn('[dsh-share] Failed to copy image', error)
      this.status.textContent = strings.copyFailed
    }
  }

  private download(): void {
    if (!this.objectUrl) return
    const anchor = this.document.createElement('a')
    anchor.href = this.objectUrl
    anchor.download = createDownloadFilename('png', this.options.getConversationTitle?.(), this.pages.length > 1 ? this.pageIndex + 1 : undefined)
    anchor.click()
  }

  private cancelArchive(): void {
    this.archiveJob?.abort()
    this.archiveJob = undefined
  }

  /** 一次保存全部分页，避免多次自动下载被宿主丢弃。 */
  private async downloadAll(): Promise<void> {
    if (this.downloadAllButton.disabled || this.pages.length < 2 || this.archiveJob) return
    const job = new AbortController()
    this.archiveJob = job
    const pages = [...this.pages]
    const title = this.options.getConversationTitle?.()
    const now = new Date()
    this.downloadAllButton.disabled = true
    this.status.textContent = t(this.options.getLocale()).zipCreating
    try {
      const blob = await createPagesZip(pages, title, now, job.signal)
      if (job.signal.aborted || !this.element.isConnected) return
      const url = URL.createObjectURL(blob)
      const anchor = this.document.createElement('a')
      anchor.href = url
      anchor.download = createDownloadFilename('zip', title, undefined, now)
      try {
        anchor.click()
      } finally {
        this.document.defaultView?.setTimeout(() => URL.revokeObjectURL(url), 60000)
      }
      this.status.textContent = ''
    } catch {
      if (!job.signal.aborted) this.status.textContent = t(this.options.getLocale()).zipFailed
    } finally {
      if (this.archiveJob === job) {
        this.archiveJob = undefined
        this.downloadAllButton.disabled = this.pages.length < 2 || this.element.ariaBusy === 'true'
      }
    }
  }

}
