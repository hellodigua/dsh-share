const IMAGE_TYPE = /^image\/(png|jpeg|gif|webp|avif)$/i
const MAX_IMAGE_BYTES = 8 * 1024 * 1024
const MAX_TOTAL_BYTES = 32 * 1024 * 1024
const MAX_IMAGES = 100
const MAX_EMBED_MS = 30000
const MAX_FETCH_MS = 10000

/** 在导出预算内读取图片数据，同一地址的图片只请求一次。 */
export class ShareImageEmbedder {
  missingImages = 0
  private totalBytes = 0
  private imageCount = 0
  private readonly deadline = Date.now() + MAX_EMBED_MS
  private readonly cache = new Map<string, { data: string, size: number }>()

  async embed(source: Element): Promise<string | undefined> {
    try {
      const raw = source.getAttribute('src') ?? ''
      const url = new URL(raw, source.ownerDocument.baseURI)
      if (!raw || !['http:', 'https:', 'blob:', 'data:', 'dsh-app:'].includes(url.protocol)) {
        throw new Error('Unsupported image')
      }
      if (url.username || url.password || ++this.imageCount > MAX_IMAGES) {
        throw new Error('Image budget exceeded')
      }
      let cached = this.cache.get(url.href)
      if (!cached) {
        const remaining = this.deadline - Date.now()
        if (remaining <= 0) throw new Error('Image deadline exceeded')
        const response = await fetch(url.href, {
          // Same-origin images may need the session cookie; cross-origin
          // images still never receive credentials in this mode.
          credentials: 'same-origin',
          referrerPolicy: 'no-referrer',
          redirect: 'error',
          signal: AbortSignal.timeout(Math.min(MAX_FETCH_MS, remaining)),
        })
        const type = response.headers.get('content-type')?.split(';')[0] ?? ''
        if (!response.ok || !IMAGE_TYPE.test(type) || !response.body) throw new Error('Unsupported image')
        const reader = response.body.getReader()
        const chunks: Uint8Array<ArrayBuffer>[] = []
        let size = 0
        try {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            size += value.byteLength
            if (size > MAX_IMAGE_BYTES || this.totalBytes + size > MAX_TOTAL_BYTES) {
              throw new Error('Image budget exceeded')
            }
            chunks.push(new Uint8Array(value))
          }
        } finally {
          await reader.cancel()
        }
        const blob = new Blob(chunks, { type })
        const data = await new Promise<string>((resolve, reject) => {
          const fileReader = new FileReader()
          fileReader.onload = () => resolve(String(fileReader.result))
          fileReader.onerror = () => reject(new Error('Image encoding failed'))
          fileReader.readAsDataURL(blob)
        })
        cached = { data, size }
        this.cache.set(url.href, cached)
      }
      if (this.totalBytes + cached.size > MAX_TOTAL_BYTES) throw new Error('Image budget exceeded')
      this.totalBytes += cached.size
      return cached.data
    } catch {
      this.missingImages++
      return undefined
    }
  }
}

export function missingImagePlaceholder(locale: 'zh' | 'en'): string {
  return locale === 'zh' ? '[图片未能内嵌]' : '[Image could not be embedded]'
}
