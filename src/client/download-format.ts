import { createElement, Fragment, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { IconChevronDownOutlineRegular, IconDownloadOutlineRegular, Menu, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives/client'
import { t, type ShareLocale } from './i18n.ts'

export type DownloadFormat = 'markdown' | 'html'

interface FormatProps {
  locale: ShareLocale
  disabled: boolean
  onCancel(): void
  onDownload(format: DownloadFormat): Promise<void>
}

/** 下载按钮和宿主菜单共享当前格式，提示和导出目标保持一致。 */
function FormatMenu({ locale, disabled: empty, onCancel, onDownload }: FormatProps) {
  const [format, setFormat] = useState<DownloadFormat>('markdown')
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const disabled = empty || busy
  const strings = t(locale)
  const cancel = createElement('button', {
    type: 'button',
    'data-dsh-share-selection-cancel': '',
    'aria-keyshortcuts': 'Escape',
    onClick: onCancel,
  }, strings.cancelSelection)
  const label = format === 'html' ? strings.downloadHtml : strings.downloadMarkdown
  useEffect(() => { if (disabled) setOpen(false) }, [disabled])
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
    open: open && !disabled,
    side: 'top',
    align: 'end',
    portal: true,
    selectedId: format,
    items: [{ id: 'markdown', label: 'Markdown' }, { id: 'html', label: 'HTML' }],
    onClose: () => setOpen(false),
    onSelect: id => {
      if (disabled || (id !== 'markdown' && id !== 'html')) return
      setFormat(id)
      setOpen(false)
    },
    anchor: createElement('button', {
      type: 'button',
      disabled,
      'data-dsh-share-format-trigger': '',
      'aria-label': `${strings.downloadFormat}: ${format === 'html' ? 'HTML' : 'Markdown'}`,
      'aria-haspopup': 'menu',
      'aria-expanded': open && !disabled,
      onClick: () => setOpen(value => !value),
    }, format === 'html' ? 'HTML' : 'Markdown', createElement(IconChevronDownOutlineRegular, { size: 14 })),
  })
  return createElement(Fragment, null,
    createElement(Tooltip, { label: strings.cancelSelection, shortcutKeys: ['Esc'], side: 'top', portal: true, children: cancel }),
    createElement('div', { 'data-dsh-share-download-group': '' },
      menu,
      createElement(Tooltip, { label, side: 'top', portal: true, children: download }),
    ),
  )
}

/** 在独立节点挂载宿主React菜单，仅在输入变化时更新，避免观察器回环。 */
export function mountDownloadFormat(element: HTMLElement, onCancel: FormatProps['onCancel'], onDownload: FormatProps['onDownload']) {
  const root = createRoot(element)
  let previous = ''
  return {
    update(locale: ShareLocale, disabled: boolean) {
      const key = `${locale}:${disabled}`
      if (key === previous) return
      previous = key
      root.render(createElement(FormatMenu, { locale, disabled, onCancel, onDownload }))
    },
    dispose() { root.unmount() },
  }
}
