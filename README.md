# dsh-share

简体中文 | [English](./README.en.md)

DSH 对话分享插件，分享单轮或多轮对话，可导出为图片或 Markdown。

和 DeepSeek 网页端一致的多选交互，操作体验完全一致。

![dsh-share 多轮问答选择](./assets/readme/share-selection.webp)

生成图片前可调整宽度、字号和过程显示，完成后可下载或复制图片。

![dsh-share 生成图片](./assets/readme/share-dialog.webp)

## 功能

- 从右上角进入问答选择模式，默认全选
- 每轮的分享按钮也会进入选择模式，并只预选当前问答
- 点击“已选 X 组 · 完整问答”可切换为“仅 Agent 回复”，从 PNG、Markdown 和 HTML 中排除用户提问、追问及其附件。“不展示过程”可独立勾选。两项设置与图片预览同步，并在本地记住。
- 按 `Esc` 或点击“取消”退出选择模式。菜单或图片预览打开时，按 `Esc` 只关闭当前菜单或预览，保留已选对话。
- 问题和回答两侧都有联动勾选框，也可直接点击内容整组选择，支持不连续选择
- 勾选框会在长内容滚动时吸附在页面上，到当前问题或回答末尾再移出
- 可复制图片、下载 PNG 或 Markdown
- 下载文件使用 `dsh-对话标题` 命名；多张图片添加 `-01`、`-02` 等页码。标题中的非法字符会被清理，过长标题截短，无标题时使用日期时间。
- 选择模式下从格式菜单选择 Markdown 或 HTML，再点击右侧的下载图标。悬停在图标上可确认下载格式。“生成分享图片”独立保留。HTML 采用轻量会话布局、用户气泡及官方 Markdown 核心排版规则，保留可用的主题配色快照；文字、代码和表格可离线阅读，图片及表情尽量内嵌，无法内嵌的资源显示占位提示。不包含宿主脚本、交互控件或内部标识；SVG 等非栅格图片不内嵌。
- 下载的 Markdown 在大小限制内内嵌会话中的 `blob:` / `dsh-app:` 图片附件，读取失败或超限时显示占位提示；选择后才加载完成的图片也会进入导出。宿主加载失败的图片附件显示静态失败提示，不会带入重试按钮。
- 保留 Markdown、代码块、表格、图片和工具调用摘要
- 可调整图片宽度和字号，长图支持滚动预览
- 按完整问答顺序分页：当前页不足 4096 CSS 像素时继续加入下一整组，达到或超过目标后再换页。支持翻页预览、复制和下载当前页；“下载全部”一次保存包含所有分页 PNG 的 ZIP，包内图片按页码命名，图片总大小上限为 512 MiB。末尾仅含一组且低于 1024 CSS 像素的短页并入前页，总共只选一组时保留单页。页面允许超过目标高度，不裁切内容
- 默认以 2 倍比例导出；图片过大或生成失败时，会尝试降低到 1 倍或 0.5 倍以保留完整内容。仍无法生成时明确提示失败，可减小字号、减少内容或导出 Markdown
- 同一轮中的补充提问、回复和过程按原顺序导出，选择和分页时仍算一组
- 勾选“不展示过程”后，每次提问只保留下一次提问前的最后一条回复正文。只有推理或工具调用时，不显示空白回复

性能测试：日常聊天仅保留分享按钮等轻量开销；选择处理和图片生成只在使用分享功能时启动，并针对多轮对话做了优化。

## 快速安装

使用 DSH CLI 把插件加入 Web Profile，然后重启 `dsh web`：

```sh
dsh plugin --profile web add dsh-share
```

## 其他安装方式

安装指定的 GitHub 版本：

```sh
dsh plugin --profile web add github:hellodigua/dsh-share#vX.Y.Z
```

安装本地源码：

```sh
dsh plugin --profile web add /absolute/path/to/dsh-share
```

修改源码后，先运行 `corepack pnpm build`，再使用 `dsh plugin --profile web add --force /absolute/path/to/dsh-share` 刷新插件。

## 开发

项目不依赖本机 DSH checkout 即可安装依赖、运行测试和构建：

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

也可以用一条命令执行完整检查：

```sh
corepack pnpm verify
```

`lib/` 是 DSH 直接加载的交付物，需要和源码一起提交。修改 `src/` 后，请重新构建并确认 `lib/` 已同步更新。

发布前使用 `corepack pnpm release:check` 校验 npm 包边界，GitHub → npm 的自动化约定见 [RELEASING.md](https://github.com/hellodigua/dsh-share/blob/main/RELEASING.md)。

## 兼容性

插件声明的 DSH 版本范围为 `>=0.3.0-rc.1 <1.0.0-0`，涵盖从 0.3.0-rc.1 起的 0.x 版本（含预发布版）。开发基线为 `@deepseek-ai/dsh 0.3.0-rc.1`，客户端使用 DSH 提供的 React 19。

分享入口使用官方 `conversation.chat.assistant-actions` 和 `conversation.session.header.utilities` 插槽，不扫描或修改按钮栏 DOM。多选模式通过 `data-chat-flow-kind` 等稳定的 `data-*` 属性添加选择框，不依赖 CSS Module 生成的类名；DSH 调整对话结构后可能需要同步适配。

## 已知限制

- 复制图片需要浏览器授予剪贴板权限，权限不足时仍可下载图片。
- 无法读取的远程资源会以透明占位跳过。
- 只能选择页面已经加载的完整问答；需要更早内容时，请先向上滚动加载。

## License

项目使用 [MIT](LICENSE) 许可证。浏览器 bundle 内联依赖的许可证见 [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md)。

## 友情链接

已加入 [dshfind.com](https://dshfind.com) DSH 插件超市。
