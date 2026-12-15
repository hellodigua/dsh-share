import TurndownService from 'turndown'
import { gfm } from 'turndown-plugin-gfm'
import type { ShareMessage } from './content.ts'
import { cloneShareMessages } from './card.ts'
import { missingImagePlaceholder, ShareImageEmbedder } from './image-embed.ts'
import type { ShareSettings } from './settings.ts'

function createConverter(): TurndownService {
  const converter = new TurndownService({
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '*',
    headingStyle: 'atx',
    strongDelimiter: '**',
  })
  converter.use(gfm)
  converter.addRule('dsh-tool-summary', {
    filter: node => node.hasAttribute('data-dsh-share-tool-summary'),
    replacement: (_content, node) => {
      // 图片保留原生摘要行的 DOM；Markdown 单独为相邻字段补上可读分隔符。
      const parts = [...node.children]
        .map(child => child.textContent?.replace(/\s+/g, ' ').trim() ?? '')
        .filter(Boolean)
      const summary = parts.length > 0
        ? parts.join(' · ')
        : node.textContent?.replace(/\s+/g, ' ').trim() ?? ''
      const body = summary.replace(/^/gm, '> ')
      return body ? `\n\n${body}\n\n` : ''
    },
  })
  converter.addRule('dsh-reasoning', {
    filter: node => node.getAttribute('data-variant') === 'think',
    replacement: content => {
      const body = content.trim().replace(/^/gm, '> ')
      return body ? `\n\n${body}\n\n` : ''
    },
  })
  converter.addRule('dsh-image-placeholder', {
    filter: node => node.hasAttribute('data-dsh-share-image-placeholder'),
    replacement: (_content, node) => node.textContent ?? '',
  })
  return converter
}

/** 按会话顺序将可见消息副本转换为 GFM Markdown。 */
function renderMarkdown(snapshots: readonly ShareMessage[], locale: 'zh' | 'en'): string {
  const converter = createConverter()
  const parts = [locale === 'zh' ? '# 对话分享' : '# Shared conversation']

  for (const message of snapshots) {
    if (message.omittedBefore > 0) {
      parts.push(locale === 'zh'
        ? `> 中间省略 ${message.omittedBefore} 组对话`
        : `> ${message.omittedBefore} conversation ${message.omittedBefore === 1 ? 'group was' : 'groups were'} omitted`)
    }

    const content = message.elements
      .map(element => converter.turndown(element).trim())
      .filter(Boolean)
      .join('\n\n')
    parts.push(`${message.role === 'user'
      ? locale === 'zh' ? '## 用户' : '## User'
      : '## DeepSeek'}\n\n${content}`)
    parts.push('---')
  }

  if (parts.at(-1) === '---') parts.pop()
  return `${parts.join('\n\n')}\n`
}

/** 同步生成 Markdown，保留图片原地址，不读取附件。 */
export function createShareMarkdown(
  messages: readonly ShareMessage[],
  locale: 'zh' | 'en',
  settings: ShareSettings,
): string {
  return renderMarkdown(cloneShareMessages(messages, locale, settings.hideProcess), locale)
}

/** 下载时先在消息副本里内嵌临时图片，再生成 Markdown 并报告缺图数量。 */
export async function createShareMarkdownDownload(
  messages: readonly ShareMessage[],
  locale: 'zh' | 'en',
  settings: ShareSettings,
): Promise<{ markdown: string, missingImages: number }> {
  const imageEmbedder = new ShareImageEmbedder()
  const snapshots = cloneShareMessages(messages, locale, settings.hideProcess)
  for (const message of snapshots) {
    for (const element of message.elements) {
      for (const image of element.querySelectorAll('img')) {
        try {
          const protocol = new URL(image.getAttribute('src') ?? '', image.ownerDocument.baseURI).protocol
          if (protocol !== 'blob:' && protocol !== 'dsh-app:') continue
        } catch {
          continue
        }
        const data = await imageEmbedder.embed(image)
        if (data === undefined) {
          const placeholder = element.ownerDocument.createElement('span')
          placeholder.dataset.dshShareImagePlaceholder = ''
          placeholder.textContent = missingImagePlaceholder(locale)
          image.replaceWith(placeholder)
        } else {
          image.setAttribute('src', data)
        }
      }
    }
  }

  return {
    markdown: renderMarkdown(snapshots, locale),
    missingImages: imageEmbedder.missingImages,
  }
}
