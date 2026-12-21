import { cloneElement, createElement, Fragment, type ReactElement, type ReactNode } from 'react'

export const modalSelector = '[role="dialog"][aria-modal="true"], [data-menu-popup], [role="menu"]'

/** 单测模拟宿主输入法保护，完整的组合键生命周期由宿主实现。 */
export function observeComposition() {
  return { guards: (event: KeyboardEvent) => event.isComposing || event.keyCode === 229, dispose() {} }
}

/** 单测用可识别节点代替官方图标，避免依赖 DSH 仓库。 */
export function IconShareOutlineRegular({ size = 16 }: { size?: number }): ReactElement {
  return createElement('svg', { 'data-official-share-icon': '', height: size, width: size })
}

export function IconCheckOutline16({ size = 16 }: { size?: number }): ReactElement {
  return createElement('svg', { 'data-official-check-icon': '', height: size, width: size })
}

/** 标记宿主下载图标，便于区分下载和展开操作。 */
export function IconDownloadOutlineRegular({ size = 16 }: { size?: number }): ReactElement {
  return createElement('svg', { 'data-official-download-icon': '', height: size, width: size })
}

/** 暴露传给宿主的提示内容，实际悬停交互由官方组件负责。 */
export function Tooltip({ children, label }: { children: ReactElement<{ 'data-tooltip'?: string }>, label: string }): ReactElement {
  return cloneElement(children, { 'data-tooltip': label })
}

export const IconChevronDownOutlineRegular = IconShareOutlineRegular

/** 测试格式选择的数据契约；宿主菜单的定位和键盘行为由真实组件验收。 */
export function Menu({ anchor, open, items, onSelect, selectedId, selectedIds }: {
  anchor: ReactNode
  open: boolean
  items: ({ id: string, label: ReactNode } | { id: string, type: 'separator' | 'label' })[]
  selectedId?: string
  selectedIds?: string[]
  onSelect(id: string): void
}) {
  return createElement(Fragment, null, anchor, open ? createElement('div', { role: 'menu' },
    items.map(item => 'type' in item ? null : createElement('button', {
      key: item.id, role: 'menuitem', onClick: () => onSelect(item.id),
      'aria-checked': selectedId === item.id || !!selectedIds?.includes(item.id),
    }, item.label)),
  ) : null)
}
