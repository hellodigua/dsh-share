import { createElement, Fragment, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { IconChevronDownOutlineRegular, IconDownloadOutlineRegular, Menu, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { t, type ShareLocale } from './i18n.ts'
import type { ShareSettings } from './settings.ts'

export type DownloadFormat = 'markdown' | 'html'

type ContentOptions = Pick<ShareSettings, 'agentOnly' | 'hideProcess'>

interface FormatProps {
  locale: ShareLocale
  count: number
  settings: ContentOptions
  onContentChange(options: Partial<ContentOptions>): void
  onCancel(): void
  onDownload(format: DownloadFormat): Promise<void>
}

/** 下载按钮和宿主菜单共享当前格式，提示和导出目标保持一致。 */
function FormatMenu({ locale, count, settings, onContentChange, onCancel, onDownload }: FormatProps) {
  const [format, setFormat] = useState<DownloadFormat>('markdown')
  const [open, setOpen] = useState<'format' | 'content' | null>(null)
  const [busy, setBusy] = useState(false)
  const disabled = count === 0 || busy
  const strings = t(locale)
  const scope = settings.agentOnly ? strings.repliesOnly : strings.fullConversation
  const content = createElement(Menu, {
    open: open === 'content',
    className: 'dsh-share-content-menu',
    side: 'top',
    portal: true,
    selectedId: settings.agentOnly ? 'agent' : 'full',
    selectedIds: settings.hideProcess ? ['hide-process'] : [],
    items: [
      { type: 'label', id: 'scope', text: strings.exportContent },
      { id: 'full', label: strings.fullConversation },
      { id: 'agent', label: strings.agentOnly },
      { type: 'separator', id: 'divider' },
      { id: 'hide-process', label: strings.hideProcess },
    ],
    onClose: () => setOpen(null),
    onSelect: id => {
      if (id === 'hide-process') onContentChange({ hideProcess: !settings.hideProcess })
      else if (id === 'agent' || id === 'full') onContentChange({ agentOnly: id === 'agent' })
      setOpen(null)
    },
    anchor: createElement('button', {
      type: 'button',
      disabled: busy,
      'data-dsh-share-content-trigger': '',
      'aria-label': `${strings.exportContent}: ${strings.selectedCount(count)} · ${scope}${settings.hideProcess ? ' · ' + strings.hideProcess : ''}`,
      'aria-haspopup': 'menu',
      'aria-expanded': open === 'content',
      onClick: () => setOpen(value => value === 'content' ? null : 'content'),
    },
    createElement('span', { 'data-dsh-share-selection-count': '' }, strings.selectedCount(count)),
    locale === 'en' && createElement('span', { 'data-dsh-share-count-short': '' }, count),
    createElement('span', null, '· ', scope),
    createElement(IconChevronDownOutlineRegular, { size: 14 })),
  })
  const cancel = createElement('button', {
    type: 'button',
    'data-dsh-share-selection-cancel': '',
    'aria-keyshortcuts': 'Escape',
    onClick: onCancel,
  }, strings.cancelSelection)
  const label = format === 'html' ? strings.downloadHtml : strings.downloadMarkdown
  useEffect(() => { if (disabled) setOpen(null) }, [disabled])
  const download = createElement('button', {
    type: 'button',
    disabled,
    'data-dsh-share-selection-download': '',
    'aria-label': label,
    onClick: async () => {
      if (disabled) return
      setBusy(true)
      try {
        await onDownload(format)
      } finally {
        setBusy(false)
      }
    },
  }, createElement(IconDownloadOutlineRegular, { size: 16 }))
  const menu = createElement(Menu, {
    open: open === 'format' && !disabled,
    side: 'top',
    align: 'end',
    portal: true,
    selectedId: format,
    items: [{ id: 'markdown', label: 'Markdown' }, { id: 'html', label: 'HTML' }],
    onClose: () => setOpen(null),
    onSelect: id => {
      if (disabled || (id !== 'markdown' && id !== 'html')) return
      setFormat(id)
      setOpen(null)
    },
    anchor: createElement('button', {
      type: 'button',
      disabled,
      'data-dsh-share-format-trigger': '',
      'aria-label': `${strings.downloadFormat}: ${format === 'html' ? 'HTML' : 'Markdown'}`,
      'aria-haspopup': 'menu',
      'aria-expanded': open === 'format' && !disabled,
      onClick: () => setOpen(value => value === 'format' ? null : 'format'),
    }, format === 'html' ? 'HTML' : 'Markdown', createElement(IconChevronDownOutlineRegular, { size: 14 })),
  })
  return createElement(Fragment, null,
    content,
    createElement(Tooltip, { label: strings.cancelSelection, shortcutKeys: ['Esc'], side: 'top', portal: true, children: cancel }),
    createElement('div', { 'data-dsh-share-download-group': '' },
      menu,
      createElement(Tooltip, { label, side: 'top', portal: true, children: download }),
    ),
  )
}

/** 在独立节点挂载宿主React菜单，仅在输入变化时更新，避免观察器回环。 */
export function mountDownloadFormat(
  element: HTMLElement,
  onContentChange: FormatProps['onContentChange'],
  onCancel: FormatProps['onCancel'],
  onDownload: FormatProps['onDownload'],
) {
  const root = createRoot(element)
  let previous = ''
  return {
    update(locale: ShareLocale, count: number, settings: ContentOptions) {
      const key = `${locale}:${count}:${settings.agentOnly}:${settings.hideProcess}`
      if (key === previous) return
      previous = key
      root.render(createElement(FormatMenu, { locale, count, settings, onContentChange, onCancel, onDownload }))
    },
    dispose() { root.unmount() },
  }
}
