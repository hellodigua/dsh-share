// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { mountDownloadFormat } from '../src/client/download-format.ts'

afterEach(() => { document.body.innerHTML = '' })

it('选择格式不触发下载，更新语言保留选择，禁用及卸载清理菜单', async () => {
  const element = document.createElement('span')
  document.body.append(element)
  const pending = Promise.withResolvers<void>()
  const download = vi.fn(() => pending.promise)
  const handle = mountDownloadFormat(element, vi.fn(), vi.fn(), download)
  const options = { hideProcess: false }
  try {
    handle.update('zh', 1, options)
    await vi.waitFor(() => expect(element.querySelector('button')).not.toBeNull())
    const trigger = () => element.querySelector<HTMLButtonElement>('[data-dsh-share-format-trigger]')!
    const button = element.querySelector<HTMLButtonElement>('[data-dsh-share-selection-download]')!
    expect([...element.querySelectorAll('[data-dsh-share-download-group] button')]).toEqual([trigger(), button])
    expect(button.ariaLabel).toBe('下载 Markdown')
    expect(button.dataset.tooltip).toBe(button.ariaLabel)
    expect(trigger().textContent).toBe('Markdown')
    trigger().click()
    await vi.waitFor(() => expect(element.querySelector('[role="menu"]')).not.toBeNull())
    const formats = element.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')
    formats[1]!.click()
    await vi.waitFor(() => expect(trigger().textContent).toBe('HTML'))
    expect(download).not.toHaveBeenCalled()
    expect(button.ariaLabel).toBe('下载 HTML')
    expect(button.dataset.tooltip).toBe(button.ariaLabel)
    handle.update('en', 1, options)
    await vi.waitFor(() => expect(trigger().ariaLabel).toBe('Download format: HTML'))
    expect(button.ariaLabel).toBe('Download HTML')
    expect(button.dataset.tooltip).toBe(button.ariaLabel)
    button.click()
    await vi.waitFor(() => expect(button.disabled).toBe(true))
    expect(trigger().disabled).toBe(true)
    button.click()
    expect(download).toHaveBeenCalledExactlyOnceWith('html')
    pending.resolve()
    await vi.waitFor(() => expect(button.disabled).toBe(false))
    expect(trigger().disabled).toBe(false)
    trigger().click()
    await vi.waitFor(() => expect(element.querySelector('[role="menu"]')).not.toBeNull())
    handle.update('en', 0, options)
    await vi.waitFor(() => expect(trigger().disabled).toBe(true))
    expect(button.disabled).toBe(true)
    expect(element.querySelector('[role="menu"]')).toBeNull()
    expect(trigger().getAttribute('aria-expanded')).toBe('false')
    handle.update('en', 1, options)
    await vi.waitFor(() => expect(trigger().disabled).toBe(false))
    expect(trigger().textContent).toBe('HTML')
    trigger().click()
    await vi.waitFor(() => expect(element.querySelector('[role="menu"]')).not.toBeNull())
  } finally {
    handle.dispose()
  }
  expect(element.children).toHaveLength(0)
})
