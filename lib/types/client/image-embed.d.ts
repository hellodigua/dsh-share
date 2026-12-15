/** 在导出预算内读取图片数据，同一地址的图片只请求一次。 */
export declare class ShareImageEmbedder {
    missingImages: number;
    private totalBytes;
    private imageCount;
    private readonly deadline;
    private readonly cache;
    embed(source: Element): Promise<string | undefined>;
}
export declare function missingImagePlaceholder(locale: 'zh' | 'en'): string;
//# sourceMappingURL=image-embed.d.ts.map