# dsh-share

[简体中文](./README.md) | English

Share DSH Q&As or selected conversation groups as PNG or Markdown.

Multi-select Q&As with the same interaction and experience as the DeepSeek web app.

![dsh-share multi-turn Q&A selection](./assets/readme/share-selection.en.webp)

Adjust the image width, font size, and process visibility before downloading or copying the result.

![dsh-share image generation](./assets/readme/share-dialog.en.webp)

## Features

- Enters Q&A selection from the top-right action, with all groups selected by default
- The share action below any turn opens the same selection mode with only that Q&A preselected
- Click “X selected · Full Q&A” and choose “Agent replies only” to exclude user prompts, follow-ups, and their attachments from PNG, Markdown, and HTML. “Hide process” is independent. Both settings stay in sync with the image preview and are saved locally.
- Press `Esc` or click Cancel to exit selection mode. If a menu or the image preview is open, `Esc` closes it and keeps your selection.
- Shows linked checkboxes beside both the question and answer, lets you click content to select a group, and supports non-contiguous selection
- Keeps a checkbox visible while scrolling through long content, then lets it leave at that question or answer's boundary
- Supports image copy, PNG download, and Markdown download
- Downloads use `dsh-conversation title`, with `-01`, `-02`, etc. for multiple images. Invalid filename characters are sanitized, long titles are shortened, and a timestamp is used when no title is available.
- In selection mode, choose Markdown or HTML from the format menu, then click the download icon on its right. Hover over the icon to confirm the format. Create image remains a separate action. HTML uses a lightweight conversation layout, user bubbles, and core official Markdown styling, preserving available theme color snapshots. Text, code, and tables work offline; images and emoji are embedded where possible, with placeholders for unavailable images. Host scripts, interactive controls, and internal identifiers are excluded. Non-raster images such as SVG are not embedded.
- Downloaded Markdown embeds session-bound `blob:` / `dsh-app:` image attachments within size limits, shows placeholders when an attachment cannot be read or exceeds a limit, and includes images that finish loading after selection. Attachments that fail to load in the host become static failure notices without retry controls.
- Packs complete Q&A groups in order into PNGs: while the current page is below 4096 CSS pixels, it accepts the next complete group; a new page starts once the target is reached or exceeded. Supports per-page preview, copy, and download. “Download all” saves one ZIP containing every numbered PNG, with a 512 MiB limit on total image size. A final page containing just one group and measuring less than 1024 CSS pixels is merged into the previous page. Selecting only one group keeps a single page. Pages may exceed the target height without cropping content.
- Exports at 2× resolution by default, trying 1× or 0.5× for oversized images or failed renders while keeping the full content. If generation still fails, an error suggests reducing the font size or content, or exporting Markdown.
- Preserves Markdown, code blocks, tables, images, and tool call summaries
- Supports adjustable image widths and font sizes, with a scrollable preview for long images
- Exports follow-up prompts, replies, and intermediate steps in their original order. Each turn stays together for selection and pagination.
- Hiding intermediate steps keeps only the last reply after each prompt and before the next one. Reasoning and tool calls alone leave no empty reply.

Performance testing: Everyday chat keeps only the lightweight share actions. Selection processing and image generation start only when sharing, with optimizations for multi-turn conversations.

## Quick installation

Add the plugin to the Web Profile with the DSH CLI, then restart `dsh web`:

```sh
dsh plugin --profile web add dsh-share
```

## Other installation methods

Install a specific GitHub version:

```sh
dsh plugin --profile web add github:hellodigua/dsh-share#vX.Y.Z
```

Install from a local checkout:

```sh
dsh plugin --profile web add /absolute/path/to/dsh-share
```

After changing the source, run `corepack pnpm build`, then refresh the plugin with `dsh plugin --profile web add --force /absolute/path/to/dsh-share`.

## Development

You can install dependencies, run tests, and build the project without a local DSH checkout:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
```

Run the full check with one command:

```sh
corepack pnpm verify
```

DSH loads the files in `lib/` directly, so they must be committed with the source. After changing `src/`, rebuild and make sure `lib/` is up to date.

Run `corepack pnpm release:check` before a release. See [RELEASING.md](https://github.com/hellodigua/dsh-share/blob/main/RELEASING.md) for the GitHub-to-npm automation contract.

## Compatibility

The plugin declares a DSH version range of `>=0.3.0-rc.1 <1.0.0-0`, covering 0.x releases and prereleases starting with 0.3.0-rc.1. The development baseline is `@deepseek-ai/dsh 0.3.0-rc.1`. The client uses React 19 provided by DSH.

Share actions use the official `conversation.chat.assistant-actions` and `conversation.session.header.utilities` slots, and do not scan or modify the action bar DOM. Selection mode adds checkboxes through `data-chat-flow-kind` and other stable `data-*` attributes, and does not depend on CSS Module class names; changes to the conversation structure may require a plugin update.

## Known limitations

- Copying an image requires clipboard permission. You can still download it if permission is unavailable.
- Unreadable remote resources are replaced with transparent placeholders.
- Only fully loaded Q&As can be selected. Scroll upward first to load older content.

## License

Licensed under the [MIT License](LICENSE). Licenses for dependencies bundled into the browser build are listed in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

## Links

Available on the [dshfind.com](https://dshfind.com) DSH plugin marketplace.
