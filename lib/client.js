window.__ModuleLoader__.load({
	id: "dsh-share",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let _deepseek_ai_dsh_client_ui_primitives_client = require("@deepseek-ai/dsh-client-ui-primitives/client");
		let react = require("react");
		let react_dom_client = require("react-dom/client");
		//#region src/client/i18n.ts
		function normalizeShareLocale(locale) {
			return locale.toLowerCase().startsWith("zh") ? "zh" : "en";
		}
		function getDocumentLocale(document) {
			return normalizeShareLocale(document.documentElement.lang);
		}
		function t(locale) {
			if (locale === "zh") return {
				title: "分享当前问答",
				selectedTitle: () => "生成图片",
				share: "将当前问答分享为图片",
				shareTooltip: "分享",
				shareConversation: "分享对话",
				cancelSelection: "取消",
				createSelection: "生成分享图片",
				createSelectionCompact: "生成图片",
				selectAll: "全选",
				selectedCount: (count) => `已选 ${count} 组`,
				exportContent: "导出内容",
				fullConversation: "完整问答",
				agentOnly: "仅 Agent 回复",
				repliesOnly: "仅回复",
				noReplies: "没有可导出的回复，请调整导出内容或选择其他对话。",
				selectTurn: "选择这组对话",
				unselectTurn: "取消选择这组对话",
				loading: "正在生成图片…",
				copy: "复制图片",
				copyPage: "复制当前页",
				downloadPage: "下载当前页",
				downloadAll: "下载全部",
				downloadAllHint: "包含多张图片，将下载为zip",
				zipCreating: "正在打包全部图片…",
				zipFailed: "打包失败或内容过大，请重试或下载当前页。",
				previousPage: "上一页",
				nextPage: "下一页",
				pageNumber: (current, total) => `第 ${current} / ${total} 张`,
				download: "下载图片",
				downloadMarkdown: "下载 Markdown",
				downloadHtml: "下载 HTML",
				downloadFile: "下载",
				downloadFormat: "下载格式",
				htmlExporting: "正在生成 HTML…",
				htmlExportFailed: "HTML 生成失败，请重试。",
				htmlMissingImages: "部分图片无法内嵌，已在 HTML 中标记。",
				markdownExporting: "正在生成 Markdown…",
				markdownExportFailed: "Markdown 生成失败，请重试。",
				markdownMissingImages: "部分图片无法内嵌，已在 Markdown 中标记。",
				downloadMarkdownCompact: "下载MD",
				copied: "图片已复制",
				copyUnsupported: "当前浏览器不支持复制图片，请下载 PNG。",
				copyFailed: "复制失败，请下载 PNG。",
				renderFailed: "无法完整生成图片，请减小字号、减少内容或导出 Markdown。",
				updating: "正在更新预览…",
				updateFailed: "无法完整生成新图片，仍显示上次预览。请减小字号或减少内容。",
				close: "关闭",
				width: "宽度",
				fontSize: "字号",
				directSingleTurn: "分享直接生成图片",
				hideProcess: "不展示过程",
				phone: "手机",
				tablet: "平板",
				desktop: "电脑",
				normal: "标准",
				large: "大",
				xlarge: "超大"
			};
			return {
				title: "Share this Q&A",
				selectedTitle: () => "Generate image",
				share: "Share this Q&A as an image",
				shareTooltip: "Share",
				shareConversation: "Share conversation",
				cancelSelection: "Cancel",
				createSelection: "Create image",
				createSelectionCompact: "Image",
				selectAll: "Select all",
				selectedCount: (count) => `${count} selected`,
				exportContent: "Export content",
				fullConversation: "Full Q&A",
				agentOnly: "Agent replies only",
				repliesOnly: "Replies only",
				noReplies: "No replies to export. Change the export options or select another conversation.",
				selectTurn: "Select this conversation group",
				unselectTurn: "Unselect this conversation group",
				loading: "Generating image…",
				copy: "Copy image",
				copyPage: "Copy current page",
				downloadPage: "Download current page",
				downloadAll: "Download all",
				downloadAllHint: "Contains multiple images; downloads as a ZIP.",
				zipCreating: "Packaging all images…",
				zipFailed: "Could not package the images, or the export is too large. Retry or download the current page.",
				previousPage: "Previous",
				nextPage: "Next",
				pageNumber: (current, total) => `${current} / ${total}`,
				download: "Download image",
				downloadMarkdown: "Download Markdown",
				downloadHtml: "Download HTML",
				downloadFile: "Download",
				downloadFormat: "Download format",
				htmlExporting: "Generating HTML…",
				htmlExportFailed: "Could not generate HTML. Please try again.",
				htmlMissingImages: "Some images could not be embedded and are marked in the HTML.",
				markdownExporting: "Generating Markdown…",
				markdownExportFailed: "Could not generate Markdown. Please try again.",
				markdownMissingImages: "Some images could not be embedded and are marked in the Markdown.",
				downloadMarkdownCompact: "Markdown",
				copied: "Image copied",
				copyUnsupported: "Image clipboard is unavailable. Please download the PNG.",
				copyFailed: "Could not copy the image. Please download the PNG.",
				renderFailed: "Could not generate the complete image. Reduce the font size or content, or export Markdown.",
				updating: "Updating preview…",
				updateFailed: "Could not generate the complete image. The previous preview is still shown. Reduce the font size or content.",
				close: "Close",
				width: "Width",
				fontSize: "Size",
				directSingleTurn: "Generate image on click",
				hideProcess: "Hide process",
				phone: "Phone",
				tablet: "Tablet",
				desktop: "Desktop",
				normal: "Normal",
				large: "Large",
				xlarge: "Extra Large"
			};
		}
		//#endregion
		//#region src/client/background.ts
		/** 无主题或亮色时的不透明分享图底色，对应卡片 `var()` 兜底 `#f7f8fa`。 */
		const SHARE_LIGHT_BACKGROUND = "rgb(247, 248, 250)";
		/** 官方暗色 `--dsw-alias-bg-base` 的实色，避免皮肤把 token 设成 transparent。 */
		const SHARE_DARK_BACKGROUND = "rgb(21, 21, 23)";
		function shareFallbackBackground(document) {
			return document.body.hasAttribute("data-ds-dark-theme") ? SHARE_DARK_BACKGROUND : SHARE_LIGHT_BACKGROUND;
		}
		function clampByte(value) {
			return Math.min(255, Math.max(0, Math.round(value)));
		}
		function parseAlpha(raw) {
			if (raw.endsWith("%")) return Math.min(1, Math.max(0, Number(raw.slice(0, -1)) / 100));
			const value = Number(raw);
			if (!Number.isFinite(value)) return 1;
			return Math.min(1, Math.max(0, value));
		}
		function parseCssColor(color) {
			const value = color.trim().toLowerCase();
			if (!value || value === "transparent" || value === "none") return {
				r: 0,
				g: 0,
				b: 0,
				a: 0
			};
			const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
			if (hex) {
				const digits = hex[1].length === 3 ? hex[1].split("").map((digit) => digit + digit).join("") : hex[1];
				return {
					r: Number.parseInt(digits.slice(0, 2), 16),
					g: Number.parseInt(digits.slice(2, 4), 16),
					b: Number.parseInt(digits.slice(4, 6), 16),
					a: 1
				};
			}
			const comma = value.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+%?))?\s*\)$/);
			if (comma) return {
				r: Number(comma[1]),
				g: Number(comma[2]),
				b: Number(comma[3]),
				a: comma[4] === void 0 ? 1 : parseAlpha(comma[4])
			};
			const space = value.match(/^rgba?\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/);
			if (space) return {
				r: Number(space[1]),
				g: Number(space[2]),
				b: Number(space[3]),
				a: space[4] === void 0 ? 1 : parseAlpha(space[4])
			};
			return null;
		}
		/** 把计算色压成不透明实色。透明走主题兜底；半透明叠在兜底之上。无法解析的颜色原样返回。 */
		function flattenOpaqueBackground(color, fallback) {
			const parsed = parseCssColor(color);
			if (!parsed) {
				const normalized = color.trim().toLowerCase();
				return !normalized || normalized === "transparent" ? fallback : color;
			}
			if (parsed.a <= 0) return fallback;
			if (parsed.a >= 1) return `rgb(${clampByte(parsed.r)}, ${clampByte(parsed.g)}, ${clampByte(parsed.b)})`;
			const base = parseCssColor(fallback) ?? parseCssColor("rgb(247, 248, 250)");
			const alpha = parsed.a;
			return `rgb(${clampByte(parsed.r * alpha + base.r * (1 - alpha))}, ${clampByte(parsed.g * alpha + base.g * (1 - alpha))}, ${clampByte(parsed.b * alpha + base.b * (1 - alpha))})`;
		}
		function shareExportBackground(element) {
			return flattenOpaqueBackground(element.ownerDocument.defaultView?.getComputedStyle(element).backgroundColor ?? "", shareFallbackBackground(element.ownerDocument));
		}
		//#endregion
		//#region src/client/export-theme.ts
		const themes = /* @__PURE__ */ new WeakMap();
		const htmlThemes = /* @__PURE__ */ new WeakMap();
		const HTML_TOKENS = /^(?:--dsw-alias-(?:bg-base|label-(?:primary|secondary|caption)|border-l[12]|link|markdown-(?:inline-code|code-block|code-block-banner))|--dsw-specific-bubble|--dsw-radius-(?:sm|lg|xl)|--dsw-font-(?:family|markdown-(?:base|h[123]|code-block))|--ds-font-family-code|--dsh-content-font-(?:size|delta))$/;
		/** 仅保存HTML实际消费的主题值，不复制宿主样式表或资源地址。 */
		function readHtmlTheme(source) {
			const saved = htmlThemes.get(source);
			if (saved) return saved;
			if (!source.isConnected) return [];
			const style = source.ownerDocument.defaultView?.getComputedStyle(source);
			if (!style) return [];
			return Array.from(style).filter((name) => HTML_TOKENS.test(name)).map((name) => [name, style.getPropertyValue(name).trim()]).filter(([, value]) => value && !/[{};<>\\]|url\s*\(|expression\s*\(/i.test(value));
		}
		/** HTML使用首个完整主题快照，脱离宿主后仍保持配色。 */
		function applyHtmlExportTheme(target, sources) {
			for (const source of sources) {
				const values = readHtmlTheme(source);
				if (!values.some(([name]) => name === "--dsw-alias-bg-base") || !values.some(([name]) => name === "--dsw-alias-label-primary")) continue;
				for (const [name, value] of values) target.style.setProperty(name, value);
				return;
			}
		}
		const COLOR_TOKEN = /^--dsw-alias-(?:bg-|label-|border-|line-|markdown-|link(?:-|$)|state-)/;
		/** 在节点仍连接到宿主时保存配色，不捕获尺寸、字号或布局样式。 */
		function readTheme(element) {
			const saved = themes.get(element);
			if (saved) return saved;
			if (!element.isConnected) return void 0;
			const style = element.ownerDocument.defaultView?.getComputedStyle(element);
			if (!style) return void 0;
			const foreground = style.getPropertyValue("--dsw-alias-label-primary").trim();
			const background = style.getPropertyValue("--dsw-alias-bg-base").trim();
			if (!foreground || !background) return void 0;
			return {
				colors: Array.from(style).filter((name) => COLOR_TOKEN.test(name)).map((name) => [name, style.getPropertyValue(name).trim()]),
				background: flattenOpaqueBackground(background, style.colorScheme === "dark" || element.closest("[data-ds-dark-theme]") ? SHARE_DARK_BACKGROUND : shareFallbackBackground(element.ownerDocument))
			};
		}
		function saveExportTheme(source, snapshot) {
			htmlThemes.set(snapshot, readHtmlTheme(source));
			const theme = readTheme(source);
			if (theme) themes.set(snapshot, theme);
		}
		/** 整张导出卡片统一使用首个可用快照的配色，先设置主题再固化底色。 */
		function applyExportTheme(card, sources) {
			for (const source of sources) {
				const theme = readTheme(source);
				if (!theme) continue;
				for (const [name, value] of theme.colors) card.style.setProperty(name, value);
				card.style.backgroundColor = theme.background;
				return;
			}
		}
		//#endregion
		//#region src/client/settings.ts
		const WIDTH_PRESETS = {
			phone: 375,
			tablet: 768,
			desktop: 1024
		};
		const FONT_SIZE_PRESETS = {
			normal: 16,
			large: 18,
			xlarge: 20
		};
		const DEFAULT_SHARE_SETTINGS = {
			width: "tablet",
			fontSize: "normal",
			hideProcess: false,
			agentOnly: false
		};
		const WIDTH_STORAGE_KEY = "dsh-share.width";
		const FONT_SIZE_STORAGE_KEY = "dsh-share.font-size";
		const HIDE_PROCESS_STORAGE_KEY = "dsh-share.hide-process";
		const AGENT_ONLY_STORAGE_KEY = "dsh-share.agent-only";
		const DIRECT_SINGLE_TURN_STORAGE_KEY = "dsh-share.direct-single-turn";
		const WIDTH_VALUES = /* @__PURE__ */ new Set([
			"phone",
			"tablet",
			"desktop"
		]);
		const FONT_SIZE_VALUES = /* @__PURE__ */ new Set([
			"normal",
			"large",
			"xlarge"
		]);
		/** 读取失败时回到默认值，避免隐私模式下 localStorage 异常阻断分享功能。 */
		function loadShareSettings(storage) {
			if (!storage) return { ...DEFAULT_SHARE_SETTINGS };
			try {
				const width = storage.getItem(WIDTH_STORAGE_KEY);
				const fontSize = storage.getItem(FONT_SIZE_STORAGE_KEY);
				const hideProcess = storage.getItem(HIDE_PROCESS_STORAGE_KEY);
				return {
					width: width !== null && WIDTH_VALUES.has(width) ? width : DEFAULT_SHARE_SETTINGS.width,
					fontSize: fontSize !== null && FONT_SIZE_VALUES.has(fontSize) ? fontSize : DEFAULT_SHARE_SETTINGS.fontSize,
					hideProcess: hideProcess === "true",
					agentOnly: storage.getItem(AGENT_ONLY_STORAGE_KEY) === "true"
				};
			} catch {
				return { ...DEFAULT_SHARE_SETTINGS };
			}
		}
		function saveShareSettings(storage, settings) {
			if (!storage) return;
			try {
				storage.setItem(WIDTH_STORAGE_KEY, settings.width);
				storage.setItem(FONT_SIZE_STORAGE_KEY, settings.fontSize);
				storage.setItem(HIDE_PROCESS_STORAGE_KEY, String(settings.hideProcess));
				storage.setItem(AGENT_ONLY_STORAGE_KEY, String(settings.agentOnly === true));
			} catch {}
		}
		function loadDirectSingleTurn(storage) {
			if (!storage) return false;
			try {
				return storage.getItem(DIRECT_SINGLE_TURN_STORAGE_KEY) === "true";
			} catch {
				return false;
			}
		}
		function saveDirectSingleTurn(storage, enabled) {
			if (!storage) return;
			try {
				storage.setItem(DIRECT_SINGLE_TURN_STORAGE_KEY, String(enabled));
			} catch {}
		}
		//#endregion
		//#region src/client/card.ts
		function applyStyles(element, styles) {
			Object.assign(element.style, styles);
		}
		function normalizeText(text) {
			return text?.replace(/\s+/g, " ").trim() ?? "";
		}
		/** 把摘要行里的交互控件转为静态元素，同时保留当前运行时的 class 和图标。 */
		function makeToolSummaryStatic(row) {
			for (const button of row.querySelectorAll("button")) {
				const replacement = row.ownerDocument.createElement("span");
				for (const attribute of button.attributes) if (attribute.name === "class" || attribute.name === "style" || attribute.name.startsWith("data-")) replacement.setAttribute(attribute.name, attribute.value);
				replacement.append(...button.childNodes);
				button.replaceWith(replacement);
			}
			for (const control of row.querySelectorAll("input, textarea, select, [role=\"tooltip\"]")) control.remove();
			for (const element of [row, ...row.querySelectorAll("*")]) {
				element.removeAttribute("aria-expanded");
				element.removeAttribute("data-expandable");
				element.removeAttribute("role");
				element.removeAttribute("tabindex");
			}
		}
		/** 只把内容仅为图片的预览按钮视为可保留的图片容器，避免留下复制等操作按钮。 */
		function isImagePreviewButton(button) {
			if (button.hasAttribute("data-dsh-share-button") || !button.querySelector("img")) return false;
			if (normalizeText(button.textContent)) return false;
			return !button.querySelector("svg, video, canvas, iframe, object, embed, input, textarea, select, [role=\"tooltip\"]");
		}
		const IMAGE_PREVIEW_VARIANTS = /* @__PURE__ */ new Set([
			"single",
			"tile",
			"thumbnail"
		]);
		const IMAGE_LOAD_FAILED_LABEL = /(?:加载失败|加载失敗|failed to load|load(?:ing)? failed|could not (?:be )?load|no se pudo cargar|n'a pas pu être chargée|konnte nicht geladen|не удалось загрузить|não foi carregada|読み込めませんでした)/i;
		/** 宿主加载失败时会把图片预览换成重试按钮，按 DSH 的图片变体和错误标记识别它。 */
		function isImageLoadFailureButton(button) {
			if (button.hasAttribute("data-dsh-share-button") || button.querySelector("img")) return false;
			if (!IMAGE_PREVIEW_VARIANTS.has(button.dataset.variant ?? "")) return false;
			if ([...button.classList].some((name) => /error/i.test(name))) return true;
			const label = `${button.textContent ?? ""} ${button.getAttribute("aria-label") ?? ""} ${button.getAttribute("title") ?? ""}`;
			return IMAGE_LOAD_FAILED_LABEL.test(label);
		}
		/** 图片预览只去掉按钮的交互语义，保留宿主运行时 class 和数据属性所提供的布局。 */
		function makeImagePreviewStatic(button) {
			const replacement = button.ownerDocument.createElement("span");
			for (const attribute of button.attributes) if (attribute.name === "class" || attribute.name === "style" || attribute.name.startsWith("data-")) replacement.setAttribute(attribute.name, attribute.value);
			applyStyles(replacement, { boxSizing: "border-box" });
			replacement.append(...button.childNodes);
			button.replaceWith(replacement);
		}
		function makeImageLoadFailureStatic(button, locale) {
			const replacement = button.ownerDocument.createElement("span");
			for (const attribute of button.attributes) if (attribute.name === "class" || attribute.name === "style" || attribute.name.startsWith("data-")) replacement.setAttribute(attribute.name, attribute.value);
			replacement.dataset.dshShareImageFailure = "";
			replacement.textContent = locale === "zh" ? "加载失败" : "Load failed";
			applyStyles(replacement, { boxSizing: "border-box" });
			button.replaceWith(replacement);
		}
		/**
		* 工具卡片内部可能包含展开面板和终端输出；这里只克隆原生折叠摘要行。
		* 摘要的运行时 class、图标和内容结构会被保留，不依赖写死的 CSS Module 类名。
		*/
		function cloneToolCallSummary(source, locale) {
			const clone = source.ownerDocument.createElement("div");
			clone.dataset.dshShareMessage = "";
			clone.dataset.dshShareToolCall = "";
			const summaryRows = source.querySelectorAll("[data-disclosure-row], [data-sample=\"bash\"]");
			for (const summary of summaryRows) {
				if (!normalizeText(summary.textContent)) continue;
				const row = summary.cloneNode(true);
				row.dataset.dshShareToolSummary = "";
				makeToolSummaryStatic(row);
				clone.append(row);
			}
			if (clone.childElementCount === 0) {
				const fallback = source.ownerDocument.createElement("div");
				fallback.dataset.dshShareToolSummary = "";
				fallback.textContent = locale === "zh" ? "工具调用" : "Tool call";
				clone.append(fallback);
			}
			applyStyles(clone, {
				boxSizing: "border-box",
				margin: "0",
				maxWidth: "none",
				width: "100%"
			});
			return clone;
		}
		function cloneShareMessage(source, locale, hideReasoning = false) {
			if (source.dataset.chatFlowKind === "tool-call") return cloneToolCallSummary(source, locale);
			const clone = source.cloneNode(true);
			clone.dataset.dshShareMessage = "";
			if (source.dataset.turnProcessMember === "true" && clone.getAttribute("hidden") === "until-found") clone.removeAttribute("hidden");
			clone.removeAttribute("data-turn-process-member");
			clone.removeAttribute("data-turn-process-hidden");
			clone.removeAttribute("data-turn-process-answer");
			if (hideReasoning) {
				for (const reasoning of clone.querySelectorAll("[data-turn-process-inline]")) reasoning.remove();
				for (const reasoning of clone.querySelectorAll("[data-variant=\"think\"]")) reasoning.remove();
			} else for (const reasoning of clone.querySelectorAll("[data-turn-process-inline]")) {
				if (reasoning.getAttribute("hidden") === "until-found") reasoning.removeAttribute("hidden");
				reasoning.removeAttribute("data-turn-process-inline");
			}
			for (const hoverRoot of clone.querySelectorAll("[data-time-hover-root]")) {
				const last = hoverRoot.lastElementChild;
				if (last?.querySelector("button")) last.remove();
			}
			for (const button of clone.querySelectorAll("button")) if (isImagePreviewButton(button)) makeImagePreviewStatic(button);
			else if (isImageLoadFailureButton(button)) makeImageLoadFailureStatic(button, locale);
			for (const element of clone.querySelectorAll("button, input, textarea, select, [data-dsh-share-button], [role=\"tooltip\"]")) element.remove();
			clone.removeAttribute("data-chat-anchor-key");
			clone.removeAttribute("data-chat-flow-key");
			clone.removeAttribute("data-chat-flow-kind");
			applyStyles(clone, {
				boxSizing: "border-box",
				margin: "0",
				maxWidth: "none",
				width: "100%"
			});
			return clone;
		}
		/** 已选内容经筛选后没有可导出的 Agent 回复。 */
		var NoRepliesError = class extends Error {};
		/** 按同一规则为 PNG、Markdown 和 HTML 生成可见消息副本。 */
		function cloneShareMessages(messages, locale, { hideProcess, agentOnly }) {
			const visible = [];
			let omittedBefore = 0;
			for (const message of messages) {
				omittedBefore += message.omittedBefore;
				if (agentOnly && message.role === "user") continue;
				if (!hideProcess || message.role === "user") {
					visible.push({
						...message,
						omittedBefore,
						elements: message.elements.map((element) => cloneShareMessage(element, locale))
					});
					omittedBefore = 0;
					continue;
				}
				for (let index = message.elements.length - 1; index >= 0; index--) {
					const step = message.elements[index];
					if (step.dataset.chatFlowKind !== "assistant-step" || step.dataset.chatGroupPart === "reasoning") continue;
					const answer = cloneShareMessage(step, locale, true);
					if (!answer.textContent?.trim() && !answer.querySelector("img")) continue;
					visible.push({
						...message,
						omittedBefore,
						elements: [answer]
					});
					omittedBefore = 0;
					break;
				}
			}
			if (agentOnly && !visible.length) throw new NoRepliesError();
			return visible;
		}
		function createBrandWordmark(document) {
			const container = document.createElement("div");
			container.dataset.dshShareWordmark = "";
			applyStyles(container, {
				alignItems: "center",
				color: "var(--dsw-alias-label-primary, #111827)",
				display: "inline-flex",
				height: "18px",
				justifyContent: "center"
			});
			const source = [...document.querySelectorAll("svg")].find((svg) => svg.getAttribute("viewBox") === "0 0 182 24");
			if (source) {
				const invertedColor = document.defaultView?.getComputedStyle(source).getPropertyValue("--dsw-alias-label-primary-inverted").trim();
				container.style.setProperty("--dsw-alias-label-primary-inverted", invertedColor || "#fff");
				const wordmark = source.cloneNode(true);
				wordmark.removeAttribute("class");
				wordmark.setAttribute("width", "137");
				wordmark.setAttribute("height", "18");
				wordmark.setAttribute("aria-hidden", "true");
				wordmark.style.display = "block";
				container.append(wordmark);
				return container;
			}
			container.innerHTML = `
    <svg aria-hidden="true" fill="none" height="13" viewBox="0 0 23.16 17.04" width="18">
      <path d="M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z" fill="currentColor"/>
    </svg>
    <span style="font-size:14px;font-weight:650;letter-spacing:-.02em">deepseek</span>
    <span data-dsh-share-badge style="background:#111827;border-radius:2px;color:#fff;font-size:8px;font-weight:700;letter-spacing:.08em;padding:1px 4px">HARNESS</span>`;
			applyStyles(container, { gap: "6px" });
			return container;
		}
		function createShareCard(document, messages, locale, settings = DEFAULT_SHARE_SETTINGS) {
			const host = document.createElement("div");
			host.dataset.dshShareCardHost = "";
			applyStyles(host, {
				left: "-100000px",
				position: "fixed",
				top: "0",
				zIndex: "-1"
			});
			const card = document.createElement("article");
			card.dataset.dshShareCard = "";
			card.style.setProperty("--dsh-share-font-size", `${FONT_SIZE_PRESETS[settings.fontSize]}px`);
			applyStyles(card, {
				background: "var(--dsw-alias-bg-base, #f7f8fa)",
				boxSizing: "border-box",
				color: "var(--dsw-alias-label-primary, #111827)",
				fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif",
				overflowWrap: "anywhere",
				padding: "28px 24px 24px",
				width: `${WIDTH_PRESETS[settings.width]}px`,
				wordBreak: "break-word"
			});
			const visible = cloneShareMessages(messages, locale, settings);
			for (const [index, message] of visible.entries()) {
				if (message.omittedBefore > 0) {
					const omission = document.createElement("div");
					omission.dataset.dshShareOmission = "";
					omission.textContent = "···";
					applyStyles(omission, {
						color: "var(--dsw-alias-label-tertiary, #9ca3af)",
						fontSize: "18px",
						letterSpacing: "8px",
						margin: "30px 0",
						textAlign: "center"
					});
					card.append(omission);
				}
				const messageSection = document.createElement("section");
				messageSection.dataset.dshShareMessageGroup = message.role;
				messageSection.dataset.dshShareTurn = String(message.turn);
				if (index > 0 && message.omittedBefore === 0) {
					const previous = visible[index - 1];
					applyStyles(messageSection, {
						borderTop: previous?.turn === message.turn ? "0" : "1px solid var(--dsw-alias-line-border, rgba(127, 127, 127, 0.16))",
						marginTop: "30px",
						paddingTop: previous?.turn === message.turn ? "0" : "30px"
					});
				}
				messageSection.append(...message.elements);
				card.append(messageSection);
			}
			const footer = document.createElement("footer");
			footer.append(createBrandWordmark(document));
			applyStyles(footer, {
				alignItems: "center",
				borderTop: "1px solid var(--dsw-alias-line-border, rgba(127, 127, 127, 0.2))",
				display: "flex",
				justifyContent: "center",
				marginTop: "30px",
				paddingTop: "14px"
			});
			card.append(footer);
			applyExportTheme(card, messages.flatMap((message) => message.elements));
			host.append(card);
			document.body.append(host);
			card.style.backgroundColor = shareExportBackground(card);
			return {
				element: card,
				dispose: () => host.remove()
			};
		}
		//#endregion
		//#region src/client/content.ts
		/** 始终按会话顺序输出；一轮问答拆成连续的用户与回答消息供渲染器使用。 */
		function selectedTurnsToShareMessages(selected) {
			const ordered = [...selected].sort((left, right) => left.turn - right.turn);
			let nextOrder = 0;
			return ordered.flatMap((item, index) => {
				const previous = ordered[index - 1];
				nextOrder = Math.max(item.turn * 2, nextOrder);
				const messages = turnToShareMessages(item.content, item.turn, nextOrder);
				nextOrder += messages.length;
				messages[0].omittedBefore = previous === void 0 ? 0 : Math.max(0, item.turn - previous.turn - 1);
				return messages;
			});
		}
		/** 同轮的提问、插话与回答按原顺序渲染，共用选择与分页的轮次。 */
		function turnToShareMessages(content, turn, firstOrder = turn * 2) {
			return content.blocks.map((block, index) => ({
				...block,
				omittedBefore: 0,
				order: firstOrder + index,
				turn
			}));
		}
		//#endregion
		//#region src/client/dom.ts
		const TURN_TAIL_SELECTOR = "[data-turn-tail]";
		const TURN_FLOW_SELECTOR = "[data-chat-flow-kind=\"turn-tail\"]";
		/** 导出以片段顺序为准，选择锚点与公开的分类列表复用同一批节点。 */
		function turnContent(blocks, tail) {
			return {
				blocks,
				prompts: blocks.flatMap((block) => block.role === "user" ? block.elements : []),
				answers: blocks.flatMap((block) => block.role === "assistant" ? block.elements : []),
				tail
			};
		}
		/** 立即克隆消息节点，后续滚动卸载原 DOM 也不会影响导出。 */
		function snapshotElements(elements) {
			return elements.map((element) => {
				const snapshot = element.cloneNode(true);
				for (const owned of snapshot.querySelectorAll("[data-dsh-share-select-region], [data-dsh-share-selection-footer]")) owned.remove();
				for (const node of [snapshot, ...snapshot.querySelectorAll("*")]) {
					delete node.dataset.dshShareSelectAnchor;
					delete node.dataset.dshShareSelectContent;
					delete node.dataset.dshShareSelectRangeRoot;
					delete node.dataset.dshShareSelectTurnId;
				}
				saveExportTheme(element, snapshot);
				return snapshot;
			});
		}
		/**
		* 在用户勾选一轮时立即保存消息节点，避免后续滚动加载或视图切换影响导出内容。
		* tail 保留原节点引用，只用于判断会话顺序；真正渲染的问答均使用脱离页面的副本。
		*/
		function snapshotTurnContent(content) {
			return turnContent(content.blocks.map((block) => ({
				role: block.role,
				elements: snapshotElements(block.elements)
			})), content.tail);
		}
		/**
		* 这里集中保存当前 DSH 页面结构的假设，方便上游 DOM 调整后只改一个地方。
		* 从 turn-tail 回溯到本轮 user，并展开过程分组中的消息座位，保留原始顺序。
		*/
		function findTurnContent(tail) {
			const flowTail = tail.closest(TURN_FLOW_SELECTOR);
			if (!flowTail) return void 0;
			const blocks = [];
			let answers = [];
			let sibling = flowTail.previousElementSibling;
			while (sibling instanceof HTMLElement) {
				const kind = sibling.dataset.chatFlowKind;
				if (kind === "assistant-step" || kind === "tool-call") answers.unshift(sibling);
				else if (sibling.hasAttribute("data-step-process")) {
					const members = sibling.querySelectorAll("[data-step-process-content] > [data-chat-flow-kind]");
					answers.unshift(...[...members].filter((member) => member.dataset.chatFlowKind === "assistant-step" || member.dataset.chatFlowKind === "tool-call"));
				} else if (kind === "steering" || kind === "user") {
					if (answers.length) blocks.push({
						role: "assistant",
						elements: answers
					});
					blocks.push({
						role: "user",
						elements: [sibling]
					});
					if (kind === "user") {
						const content = turnContent(blocks.reverse(), tail);
						return content.answers.length ? content : void 0;
					}
					answers = [];
				} else if (kind === "turn-tail") break;
				sibling = sibling.previousElementSibling;
			}
		}
		/** 从官方 assistant-actions 插槽渲染的按钮定位并收集当前轮内容。 */
		function findTurnContentFromAction(action) {
			const tail = action.closest(TURN_TAIL_SELECTOR);
			return tail ? findTurnContent(tail) : void 0;
		}
		/** 收集当前会话页面中已经渲染并完成的轮次，按 DSH 原始 turn 排序。 */
		function findRenderedTurns(root) {
			return [...root.querySelectorAll(TURN_TAIL_SELECTOR)].map((tail) => {
				const turn = Number(tail.dataset.turnTail);
				if (!Number.isFinite(turn)) return void 0;
				const content = findTurnContent(tail);
				return content ? {
					content,
					turn
				} : void 0;
			}).filter((item) => item !== void 0).sort((left, right) => left.turn - right.turn);
		}
		//#endregion
		//#region node_modules/turndown/lib/turndown.cjs.js
		var require_turndown_cjs = /* @__PURE__ */ __commonJSMin(((exports, module) => {
			function extend(destination) {
				for (var i = 1; i < arguments.length; i++) {
					var source = arguments[i];
					for (var key in source) if (Object.prototype.hasOwnProperty.call(source, key)) destination[key] = source[key];
				}
				return destination;
			}
			function repeat(character, count) {
				return Array(count + 1).join(character);
			}
			function trimLeadingNewlines(string) {
				return string.replace(/^\n*/, "");
			}
			function trimTrailingNewlines(string) {
				var indexEnd = string.length;
				while (indexEnd > 0 && string[indexEnd - 1] === "\n") indexEnd--;
				return string.substring(0, indexEnd);
			}
			function trimNewlines(string) {
				return trimTrailingNewlines(trimLeadingNewlines(string));
			}
			var blockElements = [
				"ADDRESS",
				"ARTICLE",
				"ASIDE",
				"AUDIO",
				"BLOCKQUOTE",
				"BODY",
				"CANVAS",
				"CENTER",
				"DD",
				"DIR",
				"DIV",
				"DL",
				"DT",
				"FIELDSET",
				"FIGCAPTION",
				"FIGURE",
				"FOOTER",
				"FORM",
				"FRAMESET",
				"H1",
				"H2",
				"H3",
				"H4",
				"H5",
				"H6",
				"HEADER",
				"HGROUP",
				"HR",
				"HTML",
				"ISINDEX",
				"LI",
				"MAIN",
				"MENU",
				"NAV",
				"NOFRAMES",
				"NOSCRIPT",
				"OL",
				"OUTPUT",
				"P",
				"PRE",
				"SECTION",
				"TABLE",
				"TBODY",
				"TD",
				"TFOOT",
				"TH",
				"THEAD",
				"TR",
				"UL"
			];
			function isBlock(node) {
				return is(node, blockElements);
			}
			var voidElements = [
				"AREA",
				"BASE",
				"BR",
				"COL",
				"COMMAND",
				"EMBED",
				"HR",
				"IMG",
				"INPUT",
				"KEYGEN",
				"LINK",
				"META",
				"PARAM",
				"SOURCE",
				"TRACK",
				"WBR"
			];
			function isVoid(node) {
				return is(node, voidElements);
			}
			function hasVoid(node) {
				return has(node, voidElements);
			}
			var meaningfulWhenBlankElements = [
				"A",
				"TABLE",
				"THEAD",
				"TBODY",
				"TFOOT",
				"TH",
				"TD",
				"IFRAME",
				"SCRIPT",
				"AUDIO",
				"VIDEO"
			];
			function isMeaningfulWhenBlank(node) {
				return is(node, meaningfulWhenBlankElements);
			}
			function hasMeaningfulWhenBlank(node) {
				return has(node, meaningfulWhenBlankElements);
			}
			function is(node, tagNames) {
				return tagNames.indexOf(node.nodeName) >= 0;
			}
			function has(node, tagNames) {
				return node.getElementsByTagName && tagNames.some(function(tagName) {
					return node.getElementsByTagName(tagName).length;
				});
			}
			var markdownEscapes = [
				[/\\/g, "\\\\"],
				[/\*/g, "\\*"],
				[/^-/g, "\\-"],
				[/^\+ /g, "\\+ "],
				[/^(=+)/g, "\\$1"],
				[/^(#{1,6}) /g, "\\$1 "],
				[/`/g, "\\`"],
				[/^~~~/g, "\\~~~"],
				[/\[/g, "\\["],
				[/\]/g, "\\]"],
				[/^>/g, "\\>"],
				[/_/g, "\\_"],
				[/^(\d+)\. /g, "$1\\. "]
			];
			function escapeMarkdown(string) {
				return markdownEscapes.reduce(function(accumulator, escape) {
					return accumulator.replace(escape[0], escape[1]);
				}, string);
			}
			var rules = {};
			rules.paragraph = {
				filter: "p",
				replacement: function(content) {
					return "\n\n" + content + "\n\n";
				}
			};
			rules.lineBreak = {
				filter: "br",
				replacement: function(content, node, options) {
					return options.br + "\n";
				}
			};
			rules.heading = {
				filter: [
					"h1",
					"h2",
					"h3",
					"h4",
					"h5",
					"h6"
				],
				replacement: function(content, node, options) {
					var hLevel = Number(node.nodeName.charAt(1));
					if (options.headingStyle === "setext" && hLevel < 3) {
						var underline = repeat(hLevel === 1 ? "=" : "-", content.length);
						return "\n\n" + content + "\n" + underline + "\n\n";
					} else return "\n\n" + repeat("#", hLevel) + " " + content + "\n\n";
				}
			};
			rules.blockquote = {
				filter: "blockquote",
				replacement: function(content) {
					content = trimNewlines(content).replace(/^/gm, "> ");
					return "\n\n" + content + "\n\n";
				}
			};
			rules.list = {
				filter: ["ul", "ol"],
				replacement: function(content, node) {
					var parent = node.parentNode;
					if (parent.nodeName === "LI" && parent.lastElementChild === node) return "\n" + content;
					else return "\n\n" + content + "\n\n";
				}
			};
			rules.listItem = {
				filter: "li",
				replacement: function(content, node, options) {
					var prefix = options.bulletListMarker + "   ";
					var parent = node.parentNode;
					if (parent.nodeName === "OL") {
						var start = parent.getAttribute("start");
						var index = Array.prototype.indexOf.call(parent.children, node);
						prefix = (start ? Number(start) + index : index + 1) + ".  ";
					}
					var isParagraph = /\n$/.test(content);
					content = trimNewlines(content) + (isParagraph ? "\n" : "");
					content = content.replace(/\n/gm, "\n" + " ".repeat(prefix.length));
					return prefix + content + (node.nextSibling ? "\n" : "");
				}
			};
			rules.indentedCodeBlock = {
				filter: function(node, options) {
					return options.codeBlockStyle === "indented" && node.nodeName === "PRE" && node.firstChild && node.firstChild.nodeName === "CODE";
				},
				replacement: function(content, node, options) {
					return "\n\n    " + node.firstChild.textContent.replace(/\n/g, "\n    ") + "\n\n";
				}
			};
			rules.fencedCodeBlock = {
				filter: function(node, options) {
					return options.codeBlockStyle === "fenced" && node.nodeName === "PRE" && node.firstChild && node.firstChild.nodeName === "CODE";
				},
				replacement: function(content, node, options) {
					var language = ((node.firstChild.getAttribute("class") || "").match(/language-(\S+)/) || [null, ""])[1];
					var code = node.firstChild.textContent;
					var fenceChar = options.fence.charAt(0);
					var fenceSize = 3;
					var fenceInCodeRegex = new RegExp("^" + fenceChar + "{3,}", "gm");
					var match;
					while (match = fenceInCodeRegex.exec(code)) if (match[0].length >= fenceSize) fenceSize = match[0].length + 1;
					var fence = repeat(fenceChar, fenceSize);
					return "\n\n" + fence + language + "\n" + code.replace(/\n$/, "") + "\n" + fence + "\n\n";
				}
			};
			rules.horizontalRule = {
				filter: "hr",
				replacement: function(content, node, options) {
					return "\n\n" + options.hr + "\n\n";
				}
			};
			rules.inlineLink = {
				filter: function(node, options) {
					return options.linkStyle === "inlined" && node.nodeName === "A" && node.getAttribute("href");
				},
				replacement: function(content, node) {
					var href = escapeLinkDestination(node.getAttribute("href"));
					var title = escapeLinkTitle(cleanAttribute(node.getAttribute("title")));
					var titlePart = title ? " \"" + title + "\"" : "";
					return "[" + content + "](" + href + titlePart + ")";
				}
			};
			rules.referenceLink = {
				filter: function(node, options) {
					return options.linkStyle === "referenced" && node.nodeName === "A" && node.getAttribute("href");
				},
				replacement: function(content, node, options) {
					var href = escapeLinkDestination(node.getAttribute("href"));
					var title = cleanAttribute(node.getAttribute("title"));
					if (title) title = " \"" + escapeLinkTitle(title) + "\"";
					var replacement;
					var reference;
					switch (options.linkReferenceStyle) {
						case "collapsed":
							replacement = "[" + content + "][]";
							reference = "[" + content + "]: " + href + title;
							break;
						case "shortcut":
							replacement = "[" + content + "]";
							reference = "[" + content + "]: " + href + title;
							break;
						default:
							var id = this.references.length + 1;
							replacement = "[" + content + "][" + id + "]";
							reference = "[" + id + "]: " + href + title;
					}
					this.references.push(reference);
					return replacement;
				},
				references: [],
				append: function(options) {
					var references = "";
					if (this.references.length) {
						references = "\n\n" + this.references.join("\n") + "\n\n";
						this.references = [];
					}
					return references;
				}
			};
			rules.emphasis = {
				filter: ["em", "i"],
				replacement: function(content, node, options) {
					if (!content.trim()) return "";
					return options.emDelimiter + content + options.emDelimiter;
				}
			};
			rules.strong = {
				filter: ["strong", "b"],
				replacement: function(content, node, options) {
					if (!content.trim()) return "";
					return options.strongDelimiter + content + options.strongDelimiter;
				}
			};
			rules.code = {
				filter: function(node) {
					var hasSiblings = node.previousSibling || node.nextSibling;
					var isCodeBlock = node.parentNode.nodeName === "PRE" && !hasSiblings;
					return node.nodeName === "CODE" && !isCodeBlock;
				},
				replacement: function(content) {
					if (!content) return "";
					content = content.replace(/\r?\n|\r/g, " ");
					var extraSpace = /^`|^ .*?[^ ].* $|`$/.test(content) ? " " : "";
					var delimiter = "`";
					var matches = content.match(/`+/gm) || [];
					while (matches.indexOf(delimiter) !== -1) delimiter = delimiter + "`";
					return delimiter + extraSpace + content + extraSpace + delimiter;
				}
			};
			rules.image = {
				filter: "img",
				replacement: function(content, node) {
					var alt = escapeMarkdown(cleanAttribute(node.getAttribute("alt")));
					var src = escapeLinkDestination(node.getAttribute("src") || "");
					var title = cleanAttribute(node.getAttribute("title"));
					var titlePart = title ? " \"" + escapeLinkTitle(title) + "\"" : "";
					return src ? "![" + alt + "](" + src + titlePart + ")" : "";
				}
			};
			function cleanAttribute(attribute) {
				return attribute ? attribute.replace(/(\n+\s*)+/g, "\n") : "";
			}
			function escapeLinkDestination(destination) {
				var escaped = destination.replace(/([<>()])/g, "\\$1");
				return escaped.indexOf(" ") >= 0 ? "<" + escaped + ">" : escaped;
			}
			function escapeLinkTitle(title) {
				return title.replace(/"/g, "\\\"");
			}
			/**
			* Manages a collection of rules used to convert HTML to Markdown
			*/
			function Rules(options) {
				this.options = options;
				this._keep = [];
				this._remove = [];
				this.blankRule = { replacement: options.blankReplacement };
				this.keepReplacement = options.keepReplacement;
				this.defaultRule = { replacement: options.defaultReplacement };
				this.array = [];
				for (var key in options.rules) this.array.push(options.rules[key]);
			}
			Rules.prototype = {
				add: function(key, rule) {
					this.array.unshift(rule);
				},
				keep: function(filter) {
					this._keep.unshift({
						filter,
						replacement: this.keepReplacement
					});
				},
				remove: function(filter) {
					this._remove.unshift({
						filter,
						replacement: function() {
							return "";
						}
					});
				},
				forNode: function(node) {
					if (node.isBlank) return this.blankRule;
					var rule;
					if (rule = findRule(this.array, node, this.options)) return rule;
					if (rule = findRule(this._keep, node, this.options)) return rule;
					if (rule = findRule(this._remove, node, this.options)) return rule;
					return this.defaultRule;
				},
				forEach: function(fn) {
					for (var i = 0; i < this.array.length; i++) fn(this.array[i], i);
				}
			};
			function findRule(rules, node, options) {
				for (var i = 0; i < rules.length; i++) {
					var rule = rules[i];
					if (filterValue(rule, node, options)) return rule;
				}
			}
			function filterValue(rule, node, options) {
				var filter = rule.filter;
				if (typeof filter === "string") {
					if (filter === node.nodeName.toLowerCase()) return true;
				} else if (Array.isArray(filter)) {
					if (filter.indexOf(node.nodeName.toLowerCase()) > -1) return true;
				} else if (typeof filter === "function") {
					if (filter.call(rule, node, options)) return true;
				} else throw new TypeError("`filter` needs to be a string, array, or function");
			}
			/**
			* The collapseWhitespace function is adapted from collapse-whitespace
			* by Luc Thevenard.
			*
			* The MIT License (MIT)
			*
			* Copyright (c) 2014 Luc Thevenard <lucthevenard@gmail.com>
			*
			* Permission is hereby granted, free of charge, to any person obtaining a copy
			* of this software and associated documentation files (the "Software"), to deal
			* in the Software without restriction, including without limitation the rights
			* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
			* copies of the Software, and to permit persons to whom the Software is
			* furnished to do so, subject to the following conditions:
			*
			* The above copyright notice and this permission notice shall be included in
			* all copies or substantial portions of the Software.
			*
			* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
			* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
			* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
			* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
			* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
			* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
			* THE SOFTWARE.
			*/
			/**
			* collapseWhitespace(options) removes extraneous whitespace from an the given element.
			*
			* @param {Object} options
			*/
			function collapseWhitespace(options) {
				var element = options.element;
				var isBlock = options.isBlock;
				var isVoid = options.isVoid;
				var isPre = options.isPre || function(node) {
					return node.nodeName === "PRE";
				};
				if (!element.firstChild || isPre(element)) return;
				var prevText = null;
				var keepLeadingWs = false;
				var prev = null;
				var node = next(prev, element, isPre);
				while (node !== element) {
					if (node.nodeType === 3 || node.nodeType === 4) {
						var text = node.data.replace(/[ \r\n\t]+/g, " ");
						if ((!prevText || / $/.test(prevText.data)) && !keepLeadingWs && text[0] === " ") text = text.substr(1);
						if (!text) {
							node = remove(node);
							continue;
						}
						node.data = text;
						prevText = node;
					} else if (node.nodeType === 1) {
						if (isBlock(node) || node.nodeName === "BR") {
							if (prevText) prevText.data = prevText.data.replace(/ $/, "");
							prevText = null;
							keepLeadingWs = false;
						} else if (isVoid(node) || isPre(node)) {
							prevText = null;
							keepLeadingWs = true;
						} else if (prevText) keepLeadingWs = false;
					} else {
						node = remove(node);
						continue;
					}
					var nextNode = next(prev, node, isPre);
					prev = node;
					node = nextNode;
				}
				if (prevText) {
					prevText.data = prevText.data.replace(/ $/, "");
					if (!prevText.data) remove(prevText);
				}
			}
			/**
			* remove(node) removes the given node from the DOM and returns the
			* next node in the sequence.
			*
			* @param {Node} node
			* @return {Node} node
			*/
			function remove(node) {
				var next = node.nextSibling || node.parentNode;
				node.parentNode.removeChild(node);
				return next;
			}
			/**
			* next(prev, current, isPre) returns the next node in the sequence, given the
			* current and previous nodes.
			*
			* @param {Node} prev
			* @param {Node} current
			* @param {Function} isPre
			* @return {Node}
			*/
			function next(prev, current, isPre) {
				if (prev && prev.parentNode === current || isPre(current)) return current.nextSibling || current.parentNode;
				return current.firstChild || current.nextSibling || current.parentNode;
			}
			var root = typeof window !== "undefined" ? window : {};
			function canParseHTMLNatively() {
				var Parser = root.DOMParser;
				var canParse = false;
				try {
					if (new Parser().parseFromString("", "text/html")) canParse = true;
				} catch (e) {}
				return canParse;
			}
			function createHTMLParser() {
				var Parser = function() {};
				var domino = require("@mixmark-io/domino");
				Parser.prototype.parseFromString = function(string) {
					return domino.createDocument(string);
				};
				return Parser;
			}
			var HTMLParser = canParseHTMLNatively() ? root.DOMParser : createHTMLParser();
			function RootNode(input, options) {
				var root;
				if (typeof input === "string") root = htmlParser().parseFromString("<x-turndown id=\"turndown-root\">" + input + "</x-turndown>", "text/html").getElementById("turndown-root");
				else root = input.cloneNode(true);
				collapseWhitespace({
					element: root,
					isBlock,
					isVoid,
					isPre: options.preformattedCode ? isPreOrCode : null
				});
				return root;
			}
			var _htmlParser;
			function htmlParser() {
				_htmlParser = _htmlParser || new HTMLParser();
				return _htmlParser;
			}
			function isPreOrCode(node) {
				return node.nodeName === "PRE" || node.nodeName === "CODE";
			}
			function Node(node, options) {
				node.isBlock = isBlock(node);
				node.isCode = node.nodeName === "CODE" || node.parentNode.isCode;
				node.isBlank = isBlank(node);
				node.flankingWhitespace = flankingWhitespace(node, options);
				return node;
			}
			function isBlank(node) {
				return !isVoid(node) && !isMeaningfulWhenBlank(node) && /^\s*$/i.test(node.textContent) && !hasVoid(node) && !hasMeaningfulWhenBlank(node);
			}
			function flankingWhitespace(node, options) {
				if (node.isBlock || options.preformattedCode && node.isCode) return {
					leading: "",
					trailing: ""
				};
				var edges = edgeWhitespace(node.textContent);
				if (edges.leadingAscii && isFlankedByWhitespace("left", node, options)) edges.leading = edges.leadingNonAscii;
				if (edges.trailingAscii && isFlankedByWhitespace("right", node, options)) edges.trailing = edges.trailingNonAscii;
				return {
					leading: edges.leading,
					trailing: edges.trailing
				};
			}
			function edgeWhitespace(string) {
				var m = string.match(/^(([ \t\r\n]*)(\s*))(?:(?=\S)[\s\S]*\S)?((\s*?)([ \t\r\n]*))$/);
				return {
					leading: m[1],
					leadingAscii: m[2],
					leadingNonAscii: m[3],
					trailing: m[4],
					trailingNonAscii: m[5],
					trailingAscii: m[6]
				};
			}
			function isFlankedByWhitespace(side, node, options) {
				var sibling;
				var regExp;
				var isFlanked;
				if (side === "left") {
					sibling = node.previousSibling;
					regExp = / $/;
				} else {
					sibling = node.nextSibling;
					regExp = /^ /;
				}
				if (sibling) {
					if (sibling.nodeType === 3) isFlanked = regExp.test(sibling.nodeValue);
					else if (options.preformattedCode && sibling.nodeName === "CODE") isFlanked = false;
					else if (sibling.nodeType === 1 && !isBlock(sibling)) isFlanked = regExp.test(sibling.textContent);
				}
				return isFlanked;
			}
			var reduce = Array.prototype.reduce;
			function TurndownService(options) {
				if (!(this instanceof TurndownService)) return new TurndownService(options);
				var defaults = {
					rules,
					headingStyle: "setext",
					hr: "* * *",
					bulletListMarker: "*",
					codeBlockStyle: "indented",
					fence: "```",
					emDelimiter: "_",
					strongDelimiter: "**",
					linkStyle: "inlined",
					linkReferenceStyle: "full",
					br: "  ",
					preformattedCode: false,
					blankReplacement: function(content, node) {
						return node.isBlock ? "\n\n" : "";
					},
					keepReplacement: function(content, node) {
						return node.isBlock ? "\n\n" + node.outerHTML + "\n\n" : node.outerHTML;
					},
					defaultReplacement: function(content, node) {
						return node.isBlock ? "\n\n" + content + "\n\n" : content;
					}
				};
				this.options = extend({}, defaults, options);
				this.rules = new Rules(this.options);
			}
			TurndownService.prototype = {
				/**
				* The entry point for converting a string or DOM node to Markdown
				* @public
				* @param {String|HTMLElement} input The string or DOM node to convert
				* @returns A Markdown representation of the input
				* @type String
				*/
				turndown: function(input) {
					if (!canConvert(input)) throw new TypeError(input + " is not a string, or an element/document/fragment node.");
					if (input === "") return "";
					var output = process.call(this, new RootNode(input, this.options));
					return postProcess.call(this, output);
				},
				/**
				* Add one or more plugins
				* @public
				* @param {Function|Array} plugin The plugin or array of plugins to add
				* @returns The Turndown instance for chaining
				* @type Object
				*/
				use: function(plugin) {
					if (Array.isArray(plugin)) for (var i = 0; i < plugin.length; i++) this.use(plugin[i]);
					else if (typeof plugin === "function") plugin(this);
					else throw new TypeError("plugin must be a Function or an Array of Functions");
					return this;
				},
				/**
				* Adds a rule
				* @public
				* @param {String} key The unique key of the rule
				* @param {Object} rule The rule
				* @returns The Turndown instance for chaining
				* @type Object
				*/
				addRule: function(key, rule) {
					this.rules.add(key, rule);
					return this;
				},
				/**
				* Keep a node (as HTML) that matches the filter
				* @public
				* @param {String|Array|Function} filter The unique key of the rule
				* @returns The Turndown instance for chaining
				* @type Object
				*/
				keep: function(filter) {
					this.rules.keep(filter);
					return this;
				},
				/**
				* Remove a node that matches the filter
				* @public
				* @param {String|Array|Function} filter The unique key of the rule
				* @returns The Turndown instance for chaining
				* @type Object
				*/
				remove: function(filter) {
					this.rules.remove(filter);
					return this;
				},
				/**
				* Escapes Markdown syntax
				* @public
				* @param {String} string The string to escape
				* @returns A string with Markdown syntax escaped
				* @type String
				*/
				escape: function(string) {
					return escapeMarkdown(string);
				}
			};
			/**
			* Reduces a DOM node down to its Markdown string equivalent
			* @private
			* @param {HTMLElement} parentNode The node to convert
			* @returns A Markdown representation of the node
			* @type String
			*/
			function process(parentNode) {
				var self = this;
				return reduce.call(parentNode.childNodes, function(output, node) {
					node = new Node(node, self.options);
					var replacement = "";
					if (node.nodeType === 3) replacement = node.isCode ? node.nodeValue : self.escape(node.nodeValue);
					else if (node.nodeType === 1) replacement = replacementForNode.call(self, node);
					return join(output, replacement);
				}, "");
			}
			/**
			* Appends strings as each rule requires and trims the output
			* @private
			* @param {String} output The conversion output
			* @returns A trimmed version of the ouput
			* @type String
			*/
			function postProcess(output) {
				var self = this;
				this.rules.forEach(function(rule) {
					if (typeof rule.append === "function") output = join(output, rule.append(self.options));
				});
				return output.replace(/^[\t\r\n]+/, "").replace(/[\t\r\n\s]+$/, "");
			}
			/**
			* Converts an element node to its Markdown equivalent
			* @private
			* @param {HTMLElement} node The node to convert
			* @returns A Markdown representation of the node
			* @type String
			*/
			function replacementForNode(node) {
				var rule = this.rules.forNode(node);
				var content = process.call(this, node);
				var whitespace = node.flankingWhitespace;
				if (whitespace.leading || whitespace.trailing) content = content.trim();
				return whitespace.leading + rule.replacement(content, node, this.options) + whitespace.trailing;
			}
			/**
			* Joins replacement to the current output with appropriate number of new lines
			* @private
			* @param {String} output The current conversion output
			* @param {String} replacement The string to append to the output
			* @returns Joined output
			* @type String
			*/
			function join(output, replacement) {
				var s1 = trimTrailingNewlines(output);
				var s2 = trimLeadingNewlines(replacement);
				var nls = Math.max(output.length - s1.length, replacement.length - s2.length);
				return s1 + "\n\n".substring(0, nls) + s2;
			}
			/**
			* Determines whether an input can be converted
			* @private
			* @param {String|HTMLElement} input Describe this parameter
			* @returns Describe what it returns
			* @type String|Object|Array|Boolean|Number
			*/
			function canConvert(input) {
				return input != null && (typeof input === "string" || input.nodeType && (input.nodeType === 1 || input.nodeType === 9 || input.nodeType === 11));
			}
			module.exports = TurndownService;
		}));
		//#endregion
		//#region node_modules/turndown-plugin-gfm/lib/turndown-plugin-gfm.cjs.js
		var require_turndown_plugin_gfm_cjs = /* @__PURE__ */ __commonJSMin(((exports) => {
			Object.defineProperty(exports, "__esModule", { value: true });
			var highlightRegExp = /highlight-(?:text|source)-([a-z0-9]+)/;
			function highlightedCodeBlock(turndownService) {
				turndownService.addRule("highlightedCodeBlock", {
					filter: function(node) {
						var firstChild = node.firstChild;
						return node.nodeName === "DIV" && highlightRegExp.test(node.className) && firstChild && firstChild.nodeName === "PRE";
					},
					replacement: function(content, node, options) {
						var language = ((node.className || "").match(highlightRegExp) || [null, ""])[1];
						return "\n\n" + options.fence + language + "\n" + node.firstChild.textContent + "\n" + options.fence + "\n\n";
					}
				});
			}
			function strikethrough(turndownService) {
				turndownService.addRule("strikethrough", {
					filter: [
						"del",
						"s",
						"strike"
					],
					replacement: function(content) {
						return "~" + content + "~";
					}
				});
			}
			var indexOf = Array.prototype.indexOf;
			var every = Array.prototype.every;
			var rules = {};
			rules.tableCell = {
				filter: ["th", "td"],
				replacement: function(content, node) {
					return cell(content, node);
				}
			};
			rules.tableRow = {
				filter: "tr",
				replacement: function(content, node) {
					var borderCells = "";
					var alignMap = {
						left: ":--",
						right: "--:",
						center: ":-:"
					};
					if (isHeadingRow(node)) for (var i = 0; i < node.childNodes.length; i++) {
						var border = "---";
						var align = (node.childNodes[i].getAttribute("align") || "").toLowerCase();
						if (align) border = alignMap[align] || border;
						borderCells += cell(border, node.childNodes[i]);
					}
					return "\n" + content + (borderCells ? "\n" + borderCells : "");
				}
			};
			rules.table = {
				filter: function(node) {
					return node.nodeName === "TABLE" && isHeadingRow(node.rows[0]);
				},
				replacement: function(content) {
					content = content.replace("\n\n", "\n");
					return "\n\n" + content + "\n\n";
				}
			};
			rules.tableSection = {
				filter: [
					"thead",
					"tbody",
					"tfoot"
				],
				replacement: function(content) {
					return content;
				}
			};
			function isHeadingRow(tr) {
				var parentNode = tr.parentNode;
				return parentNode.nodeName === "THEAD" || parentNode.firstChild === tr && (parentNode.nodeName === "TABLE" || isFirstTbody(parentNode)) && every.call(tr.childNodes, function(n) {
					return n.nodeName === "TH";
				});
			}
			function isFirstTbody(element) {
				var previousSibling = element.previousSibling;
				return element.nodeName === "TBODY" && (!previousSibling || previousSibling.nodeName === "THEAD" && /^\s*$/i.test(previousSibling.textContent));
			}
			function cell(content, node) {
				var index = indexOf.call(node.parentNode.childNodes, node);
				var prefix = " ";
				if (index === 0) prefix = "| ";
				return prefix + content + " |";
			}
			function tables(turndownService) {
				turndownService.keep(function(node) {
					return node.nodeName === "TABLE" && !isHeadingRow(node.rows[0]);
				});
				for (var key in rules) turndownService.addRule(key, rules[key]);
			}
			function taskListItems(turndownService) {
				turndownService.addRule("taskListItems", {
					filter: function(node) {
						return node.type === "checkbox" && node.parentNode.nodeName === "LI";
					},
					replacement: function(content, node) {
						return (node.checked ? "[x]" : "[ ]") + " ";
					}
				});
			}
			function gfm(turndownService) {
				turndownService.use([
					highlightedCodeBlock,
					strikethrough,
					tables,
					taskListItems
				]);
			}
			exports.gfm = gfm;
		}));
		//#endregion
		//#region src/client/image-embed.ts
		var import_turndown_cjs = /* @__PURE__ */ __toESM(require_turndown_cjs(), 1);
		var import_turndown_plugin_gfm_cjs = require_turndown_plugin_gfm_cjs();
		const IMAGE_TYPE = /^image\/(png|jpeg|gif|webp|avif)$/i;
		const MAX_IMAGE_BYTES = 8388608;
		const MAX_TOTAL_BYTES = 33554432;
		const MAX_IMAGES = 100;
		const MAX_EMBED_MS = 3e4;
		const MAX_FETCH_MS = 1e4;
		/** 在导出预算内读取图片数据，同一地址的图片只请求一次。 */
		var ShareImageEmbedder = class {
			missingImages = 0;
			totalBytes = 0;
			imageCount = 0;
			deadline = Date.now() + MAX_EMBED_MS;
			cache = /* @__PURE__ */ new Map();
			async embed(source) {
				try {
					const raw = source.getAttribute("src") ?? "";
					const url = new URL(raw, source.ownerDocument.baseURI);
					if (!raw || ![
						"http:",
						"https:",
						"blob:",
						"data:",
						"dsh-app:"
					].includes(url.protocol)) throw new Error("Unsupported image");
					if (url.username || url.password || ++this.imageCount > MAX_IMAGES) throw new Error("Image budget exceeded");
					let cached = this.cache.get(url.href);
					if (!cached) {
						const remaining = this.deadline - Date.now();
						if (remaining <= 0) throw new Error("Image deadline exceeded");
						const response = await fetch(url.href, {
							credentials: "same-origin",
							referrerPolicy: "no-referrer",
							redirect: "error",
							signal: AbortSignal.timeout(Math.min(MAX_FETCH_MS, remaining))
						});
						const type = response.headers.get("content-type")?.split(";")[0] ?? "";
						if (!response.ok || !IMAGE_TYPE.test(type) || !response.body) throw new Error("Unsupported image");
						const reader = response.body.getReader();
						const chunks = [];
						let size = 0;
						try {
							while (true) {
								const { done, value } = await reader.read();
								if (done) break;
								size += value.byteLength;
								if (size > MAX_IMAGE_BYTES || this.totalBytes + size > MAX_TOTAL_BYTES) throw new Error("Image budget exceeded");
								chunks.push(new Uint8Array(value));
							}
						} finally {
							await reader.cancel();
						}
						const blob = new Blob(chunks, { type });
						cached = {
							data: await new Promise((resolve, reject) => {
								const fileReader = new FileReader();
								fileReader.onload = () => resolve(String(fileReader.result));
								fileReader.onerror = () => reject(/* @__PURE__ */ new Error("Image encoding failed"));
								fileReader.readAsDataURL(blob);
							}),
							size
						};
						this.cache.set(url.href, cached);
					}
					if (this.totalBytes + cached.size > MAX_TOTAL_BYTES) throw new Error("Image budget exceeded");
					this.totalBytes += cached.size;
					return cached.data;
				} catch {
					this.missingImages++;
					return;
				}
			}
		};
		function missingImagePlaceholder(locale) {
			return locale === "zh" ? "[图片未能内嵌]" : "[Image could not be embedded]";
		}
		//#endregion
		//#region src/client/markdown.ts
		function createConverter() {
			const converter = new import_turndown_cjs.default({
				bulletListMarker: "-",
				codeBlockStyle: "fenced",
				emDelimiter: "*",
				headingStyle: "atx",
				strongDelimiter: "**"
			});
			converter.use(import_turndown_plugin_gfm_cjs.gfm);
			converter.addRule("dsh-tool-summary", {
				filter: (node) => node.hasAttribute("data-dsh-share-tool-summary"),
				replacement: (_content, node) => {
					const parts = [...node.children].map((child) => child.textContent?.replace(/\s+/g, " ").trim() ?? "").filter(Boolean);
					const body = (parts.length > 0 ? parts.join(" · ") : node.textContent?.replace(/\s+/g, " ").trim() ?? "").replace(/^/gm, "> ");
					return body ? `\n\n${body}\n\n` : "";
				}
			});
			converter.addRule("dsh-reasoning", {
				filter: (node) => node.getAttribute("data-variant") === "think",
				replacement: (content) => {
					const body = content.trim().replace(/^/gm, "> ");
					return body ? `\n\n${body}\n\n` : "";
				}
			});
			converter.addRule("dsh-image-placeholder", {
				filter: (node) => node.hasAttribute("data-dsh-share-image-placeholder"),
				replacement: (_content, node) => node.textContent ?? ""
			});
			return converter;
		}
		/** 按会话顺序将可见消息副本转换为 GFM Markdown。 */
		function renderMarkdown(snapshots, locale) {
			const converter = createConverter();
			const parts = [locale === "zh" ? "# 对话分享" : "# Shared conversation"];
			for (const message of snapshots) {
				if (message.omittedBefore > 0) parts.push(locale === "zh" ? `> 中间省略 ${message.omittedBefore} 组对话` : `> ${message.omittedBefore} conversation ${message.omittedBefore === 1 ? "group was" : "groups were"} omitted`);
				const content = message.elements.map((element) => converter.turndown(element).trim()).filter(Boolean).join("\n\n");
				parts.push(`${message.role === "user" ? locale === "zh" ? "## 用户" : "## User" : "## DeepSeek"}\n\n${content}`);
				parts.push("---");
			}
			if (parts.at(-1) === "---") parts.pop();
			return `${parts.join("\n\n")}\n`;
		}
		/** 同步生成 Markdown，保留图片原地址，不读取附件。 */
		function createShareMarkdown(messages, locale, settings) {
			return renderMarkdown(cloneShareMessages(messages, locale, settings), locale);
		}
		/** 下载时先在消息副本里内嵌临时图片，再生成 Markdown 并报告缺图数量。 */
		async function createShareMarkdownDownload(messages, locale, settings) {
			const imageEmbedder = new ShareImageEmbedder();
			const snapshots = cloneShareMessages(messages, locale, settings);
			for (const message of snapshots) for (const element of message.elements) for (const image of element.querySelectorAll("img")) {
				try {
					const protocol = new URL(image.getAttribute("src") ?? "", image.ownerDocument.baseURI).protocol;
					if (protocol !== "blob:" && protocol !== "dsh-app:") continue;
				} catch {
					continue;
				}
				const data = await imageEmbedder.embed(image);
				if (data === void 0) {
					const placeholder = element.ownerDocument.createElement("span");
					placeholder.dataset.dshShareImagePlaceholder = "";
					placeholder.textContent = missingImagePlaceholder(locale);
					image.replaceWith(placeholder);
				} else image.setAttribute("src", data);
			}
			return {
				markdown: renderMarkdown(snapshots, locale),
				missingImages: imageEmbedder.missingImages
			};
		}
		//#endregion
		//#region src/client/html-style.ts
		/** 独立文档只保留会话布局及官方Markdown的核心排版规则。 */
		const HTML_STYLE = `
:root{color-scheme:light;--dsw-alias-bg-base:#fff;--dsw-alias-label-primary:#1f2329;--dsw-alias-label-secondary:#666;--dsw-alias-label-caption:#aaa;--dsw-alias-border-l1:#ddd;--dsw-alias-border-l2:#eee;--dsw-alias-link:#4d6bfe;--dsw-specific-bubble:#f3f4f6;--dsw-alias-markdown-inline-code:#f5f5f5;--dsw-alias-markdown-code-block:#f8f8fa;--dsw-alias-markdown-code-block-banner:#f1f1f4;--dsw-radius-sm:4px;--dsw-radius-lg:12px;--dsw-radius-xl:20px;--dsw-font-family:system-ui,sans-serif;--ds-font-family-code:ui-monospace,monospace}
*{box-sizing:border-box}body{margin:0;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:var(--dsw-font-markdown-base,16px/1.6 var(--dsw-font-family))}
main{max-width:800px;margin:0 auto;padding:32px 24px}section{margin:0 0 32px;min-width:0;overflow-wrap:anywhere}.user{display:flex;justify-content:flex-end}.user>.content{width:fit-content;max-width:100%;padding:10px 16px;border-radius:var(--dsw-radius-xl);background:var(--dsw-specific-bubble);font-size:var(--dsh-content-font-size,14px);line-height:calc(22px + var(--dsh-content-font-delta,0px));white-space:pre-wrap}.assistant>.content{min-width:0}.content>div+div{margin-top:16px}
.content :where(h1,h2,h3){margin:32px 0 16px}.content h1{font:var(--dsw-font-markdown-h1,600 28px/1.4 var(--dsw-font-family))}.content h2{font:var(--dsw-font-markdown-h2,600 24px/1.4 var(--dsw-font-family))}.content h3{font:var(--dsw-font-markdown-h3,600 20px/1.4 var(--dsw-font-family))}.content :where(h4,h5,h6){margin:16px 0;font-weight:600}.content strong{font-weight:600}.content p{margin:16px 0}.content p:first-child{margin-top:0}.content p:last-child{margin-bottom:0}.content :where(ul,ol){margin:16px 0;padding-left:18px}.content li+li{margin-top:6px}.content li>p{margin:8px 0}.content li::marker{color:var(--dsw-alias-label-secondary)}.content blockquote{border-left:2px solid var(--dsw-alias-label-caption);margin:16px 0 0;padding-left:14px}.content hr{border:0;height:1px;margin:32px 0;background:var(--dsw-alias-border-l2)}
a{color:var(--dsw-alias-link);font-weight:500;text-decoration:none}a:hover{text-decoration:underline}pre{margin:16px 0;padding:14px 16px;background:var(--dsw-alias-markdown-code-block);border-radius:var(--dsw-radius-lg);overflow:auto;white-space:pre;font:var(--dsw-font-markdown-code-block,14px/1.6 var(--ds-font-family-code))}code{font-family:var(--ds-font-family-code)}:not(pre)>code{font-size:.875em;background:var(--dsw-alias-markdown-inline-code);border:.5px solid var(--dsw-alias-border-l1);border-radius:var(--dsw-radius-sm);padding:0 5px}.code-banner{background:var(--dsw-alias-markdown-code-block-banner);padding:9px 14px;font-size:11px;border-radius:var(--dsw-radius-lg) var(--dsw-radius-lg) 0 0}.code-block{margin:16px 0;background:var(--dsw-alias-markdown-code-block);border-radius:var(--dsw-radius-lg);overflow:hidden}.code-block pre{margin:0;border-radius:0}
.table-scroll{max-width:100%;overflow:auto}table{border-collapse:collapse;width:100%;margin:16px 0}th,td{text-align:start;padding:10px 12px;border-bottom:.5px solid var(--dsw-alias-border-l2);white-space:pre-wrap;min-width:100px}th{font-weight:600}th:first-child,td:first-child{padding-left:0}th:last-child,td:last-child{padding-right:0}img{max-width:100%;height:auto}img.emoji{height:1.5em;width:auto;vertical-align:middle}.notice,.reasoning{color:var(--dsw-alias-label-secondary);font-size:.9em}.notice{margin:24px 0;text-align:center}.reasoning{border-left:2px solid var(--dsw-alias-border-l2);padding-left:14px}
@media(max-width:600px){main{padding:24px 16px}}@media print{main{max-width:none}pre{white-space:pre-wrap;overflow-wrap:anywhere}}
`;
		//#endregion
		//#region src/client/html.ts
		const TAGS = new Set("div p span br hr h1 h2 h3 h4 h5 h6 strong b em i u s del blockquote pre code ul ol li table thead tbody tfoot tr th td caption a sub sup details summary".split(" "));
		const DROP = new Set("script style link meta base iframe object embed form input button textarea select template svg canvas audio video source".split(" "));
		/** 只保留普通外部链接，排除宿主地址和携带认证参数的链接。 */
		function publicLink(value) {
			try {
				const url = new URL(value);
				if (!/^https?:$/.test(url.protocol) || url.username || url.password) return;
				if (/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[|0\.)/i.test(url.hostname) || !url.hostname.includes(".") || /\.(local|internal)$/i.test(url.hostname)) return;
				if ([...url.searchParams.keys()].some((key) => /token|secret|auth|key|signature|credential/i.test(key))) return;
				return url.href;
			} catch {
				return;
			}
		}
		/** 生成无脚本的独立阅读文档；只复制允许的标签和属性。 */
		async function createShareHtml(document, messages, locale, settings) {
			const output = document.implementation.createHTMLDocument(locale === "zh" ? "对话分享" : "Shared conversation");
			output.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
			const charset = output.createElement("meta");
			charset.setAttribute("charset", "utf-8");
			const csp = output.createElement("meta");
			csp.httpEquiv = "Content-Security-Policy";
			csp.content = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'";
			const viewport = output.createElement("meta");
			viewport.name = "viewport";
			viewport.content = "width=device-width, initial-scale=1";
			const style = output.createElement("style");
			style.textContent = HTML_STYLE;
			output.head.prepend(charset, csp, viewport, style);
			const main = output.createElement("main");
			main.ariaLabel = output.title;
			applyHtmlExportTheme(output.body, messages.flatMap((message) => message.elements));
			output.body.append(main);
			const snapshots = cloneShareMessages(messages, locale, settings);
			const imageEmbedder = new ShareImageEmbedder();
			/** 限时限量读取栅格图片，不携带跨站认证信息或保留资源地址。 */
			async function embedImage(source) {
				const image = output.createElement("img");
				image.alt = source.getAttribute("alt") ?? "";
				const data = await imageEmbedder.embed(source);
				if (data === void 0) {
					const placeholder = output.createElement("span");
					placeholder.className = "notice";
					placeholder.textContent = missingImagePlaceholder(locale);
					return placeholder;
				}
				image.src = data;
				const height = Number.parseFloat(source.getAttribute("height") ?? source.style?.height ?? "");
				if (height > 0 && height <= 64 || source.getAttribute("src")?.includes("/api/dsh-emoji/assets/")) image.className = "emoji";
				return image;
			}
			/** 从不复制宿主属性、内联样式或可执行节点。 */
			async function sanitize(node) {
				if (node.nodeType === 3) return output.createTextNode(node.textContent ?? "");
				if (node.nodeType !== 1) return output.createDocumentFragment();
				const source = node;
				const tag = source.localName.toLowerCase();
				if (DROP.has(tag)) return output.createDocumentFragment();
				if (tag === "img") return embedImage(source);
				const result = TAGS.has(tag) ? output.createElement(tag) : output.createDocumentFragment();
				if (result.nodeType === 1) {
					const element = result;
					if (source.hasAttribute("data-code-block-banner")) element.className = "code-banner";
					else if (source.classList.contains("md-code-block")) element.className = "code-block";
					else if (source.getAttribute("data-variant") === "think") element.className = "reasoning";
					else if (source.hasAttribute("data-dsh-share-image-failure")) element.className = "notice";
					if (tag === "span" && source.closest("pre")) {
						const color = source.style.color;
						if (/^(?:#[\da-f]{3,8}|rgba?\([\d\s.,%]+\)|[a-z]+)$/i.test(color)) element.style.color = color;
					}
				}
				if (tag === "a" && result.nodeType === 1) {
					const href = publicLink(source.getAttribute("href") ?? "");
					if (href) result.setAttribute("href", href);
				}
				if (["td", "th"].includes(tag)) for (const attribute of ["colspan", "rowspan"]) {
					const value = source.getAttribute(attribute);
					if (value && /^\d{1,3}$/.test(value)) result.setAttribute(attribute, value);
				}
				for (const child of source.childNodes) result.appendChild(await sanitize(child));
				if (tag === "table") {
					const wrapper = output.createElement("div");
					wrapper.className = "table-scroll";
					wrapper.append(result);
					return wrapper;
				}
				return result;
			}
			for (const message of snapshots) {
				if (message.omittedBefore > 0) {
					const omission = output.createElement("p");
					omission.className = "notice";
					omission.textContent = locale === "zh" ? `中间省略 ${message.omittedBefore} 组对话` : `${message.omittedBefore} conversation groups omitted`;
					main.append(omission);
				}
				const section = output.createElement("section");
				section.className = message.role;
				section.ariaLabel = message.role === "user" ? locale === "zh" ? "用户" : "User" : "DeepSeek";
				const content = output.createElement("div");
				content.className = "content";
				for (const element of message.elements) content.append(await sanitize(element));
				section.append(content);
				main.append(section);
			}
			return {
				html: `<!doctype html>\n${output.documentElement.outerHTML}`,
				missingImages: imageEmbedder.missingImages
			};
		}
		//#endregion
		//#region src/client/download-format.ts
		/** 下载按钮和宿主菜单共享当前格式，提示和导出目标保持一致。 */
		function FormatMenu({ locale, count, settings, onContentChange, onCancel, onDownload }) {
			const [format, setFormat] = (0, react.useState)("markdown");
			const [open, setOpen] = (0, react.useState)(null);
			const [busy, setBusy] = (0, react.useState)(false);
			const disabled = count === 0 || busy;
			const strings = t(locale);
			const scope = settings.agentOnly ? strings.repliesOnly : strings.fullConversation;
			const content = (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.Menu, {
				open: open === "content",
				className: "dsh-share-content-menu",
				side: "top",
				portal: true,
				selectedId: settings.agentOnly ? "agent" : "full",
				selectedIds: settings.hideProcess ? ["hide-process"] : [],
				items: [
					{
						type: "label",
						id: "scope",
						text: strings.exportContent
					},
					{
						id: "full",
						label: strings.fullConversation
					},
					{
						id: "agent",
						label: strings.agentOnly
					},
					{
						type: "separator",
						id: "divider"
					},
					{
						id: "hide-process",
						label: strings.hideProcess
					}
				],
				onClose: () => setOpen(null),
				onSelect: (id) => {
					if (id === "hide-process") onContentChange({ hideProcess: !settings.hideProcess });
					else if (id === "agent" || id === "full") onContentChange({ agentOnly: id === "agent" });
					setOpen(null);
				},
				anchor: (0, react.createElement)("button", {
					type: "button",
					disabled: busy,
					"data-dsh-share-content-trigger": "",
					"aria-label": `${strings.exportContent}: ${strings.selectedCount(count)} · ${scope}${settings.hideProcess ? " · " + strings.hideProcess : ""}`,
					"aria-haspopup": "menu",
					"aria-expanded": open === "content",
					onClick: () => setOpen((value) => value === "content" ? null : "content")
				}, (0, react.createElement)("span", { "data-dsh-share-selection-count": "" }, strings.selectedCount(count)), locale === "en" && (0, react.createElement)("span", { "data-dsh-share-count-short": "" }, count), (0, react.createElement)("span", null, "· ", scope), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronDownOutlineRegular, { size: 14 }))
			});
			const cancel = (0, react.createElement)("button", {
				type: "button",
				"data-dsh-share-selection-cancel": "",
				"aria-keyshortcuts": "Escape",
				onClick: onCancel
			}, strings.cancelSelection);
			const label = format === "html" ? strings.downloadHtml : strings.downloadMarkdown;
			(0, react.useEffect)(() => {
				if (disabled) setOpen(null);
			}, [disabled]);
			const download = (0, react.createElement)("button", {
				type: "button",
				disabled,
				"data-dsh-share-selection-download": "",
				"aria-label": label,
				onClick: async () => {
					if (disabled) return;
					setBusy(true);
					try {
						await onDownload(format);
					} finally {
						setBusy(false);
					}
				}
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.IconDownloadOutlineRegular, { size: 16 }));
			const menu = (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.Menu, {
				open: open === "format" && !disabled,
				side: "top",
				align: "end",
				portal: true,
				selectedId: format,
				items: [{
					id: "markdown",
					label: "Markdown"
				}, {
					id: "html",
					label: "HTML"
				}],
				onClose: () => setOpen(null),
				onSelect: (id) => {
					if (disabled || id !== "markdown" && id !== "html") return;
					setFormat(id);
					setOpen(null);
				},
				anchor: (0, react.createElement)("button", {
					type: "button",
					disabled,
					"data-dsh-share-format-trigger": "",
					"aria-label": `${strings.downloadFormat}: ${format === "html" ? "HTML" : "Markdown"}`,
					"aria-haspopup": "menu",
					"aria-expanded": open === "format" && !disabled,
					onClick: () => setOpen((value) => value === "format" ? null : "format")
				}, format === "html" ? "HTML" : "Markdown", (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.IconChevronDownOutlineRegular, { size: 14 }))
			});
			return (0, react.createElement)(react.Fragment, null, content, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
				label: strings.cancelSelection,
				shortcutKeys: ["Esc"],
				side: "top",
				portal: true,
				children: cancel
			}), (0, react.createElement)("div", { "data-dsh-share-download-group": "" }, menu, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
				label,
				side: "top",
				portal: true,
				children: download
			})));
		}
		/** 在独立节点挂载宿主React菜单，仅在输入变化时更新，避免观察器回环。 */
		function mountDownloadFormat(element, onContentChange, onCancel, onDownload) {
			const root = (0, react_dom_client.createRoot)(element);
			let previous = "";
			return {
				update(locale, count, settings) {
					const key = `${locale}:${count}:${settings.agentOnly}:${settings.hideProcess}`;
					if (key === previous) return;
					previous = key;
					root.render((0, react.createElement)(FormatMenu, {
						locale,
						count,
						settings,
						onContentChange,
						onCancel,
						onDownload
					}));
				},
				dispose() {
					root.unmount();
				}
			};
		}
		//#endregion
		//#region node_modules/html-to-image/lib/util.js
		var require_util = /* @__PURE__ */ __commonJSMin(((exports) => {
			var __awaiter = exports && exports.__awaiter || function(thisArg, _arguments, P, generator) {
				function adopt(value) {
					return value instanceof P ? value : new P(function(resolve) {
						resolve(value);
					});
				}
				return new (P || (P = Promise))(function(resolve, reject) {
					function fulfilled(value) {
						try {
							step(generator.next(value));
						} catch (e) {
							reject(e);
						}
					}
					function rejected(value) {
						try {
							step(generator["throw"](value));
						} catch (e) {
							reject(e);
						}
					}
					function step(result) {
						result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
					}
					step((generator = generator.apply(thisArg, _arguments || [])).next());
				});
			};
			var __generator = exports && exports.__generator || function(thisArg, body) {
				var _ = {
					label: 0,
					sent: function() {
						if (t[0] & 1) throw t[1];
						return t[1];
					},
					trys: [],
					ops: []
				}, f, y, t, g;
				return g = {
					next: verb(0),
					"throw": verb(1),
					"return": verb(2)
				}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
					return this;
				}), g;
				function verb(n) {
					return function(v) {
						return step([n, v]);
					};
				}
				function step(op) {
					if (f) throw new TypeError("Generator is already executing.");
					while (g && (g = 0, op[0] && (_ = 0)), _) try {
						if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
						if (y = 0, t) op = [op[0] & 2, t.value];
						switch (op[0]) {
							case 0:
							case 1:
								t = op;
								break;
							case 4:
								_.label++;
								return {
									value: op[1],
									done: false
								};
							case 5:
								_.label++;
								y = op[1];
								op = [0];
								continue;
							case 7:
								op = _.ops.pop();
								_.trys.pop();
								continue;
							default:
								if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
									_ = 0;
									continue;
								}
								if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
									_.label = op[1];
									break;
								}
								if (op[0] === 6 && _.label < t[1]) {
									_.label = t[1];
									t = op;
									break;
								}
								if (t && _.label < t[2]) {
									_.label = t[2];
									_.ops.push(op);
									break;
								}
								if (t[2]) _.ops.pop();
								_.trys.pop();
								continue;
						}
						op = body.call(thisArg, _);
					} catch (e) {
						op = [6, e];
						y = 0;
					} finally {
						f = t = 0;
					}
					if (op[0] & 5) throw op[1];
					return {
						value: op[0] ? op[1] : void 0,
						done: true
					};
				}
			};
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.isInstanceOfElement = exports.nodeToDataURL = exports.svgToDataURL = exports.createImage = exports.canvasToBlob = exports.checkCanvasDimensions = exports.getPixelRatio = exports.getImageSize = exports.getStyleProperties = exports.toArray = exports.delay = exports.uuid = exports.resolveUrl = void 0;
			function resolveUrl(url, baseUrl) {
				if (url.match(/^[a-z]+:\/\//i)) return url;
				if (url.match(/^\/\//)) return window.location.protocol + url;
				if (url.match(/^[a-z]+:/i)) return url;
				var doc = document.implementation.createHTMLDocument();
				var base = doc.createElement("base");
				var a = doc.createElement("a");
				doc.head.appendChild(base);
				doc.body.appendChild(a);
				if (baseUrl) base.href = baseUrl;
				a.href = url;
				return a.href;
			}
			exports.resolveUrl = resolveUrl;
			exports.uuid = (function() {
				var counter = 0;
				var random = function() {
					return "0000".concat((Math.random() * Math.pow(36, 4) << 0).toString(36)).slice(-4);
				};
				return function() {
					counter += 1;
					return "u".concat(random()).concat(counter);
				};
			})();
			function delay(ms) {
				return function(args) {
					return new Promise(function(resolve) {
						setTimeout(function() {
							return resolve(args);
						}, ms);
					});
				};
			}
			exports.delay = delay;
			function toArray(arrayLike) {
				var arr = [];
				for (var i = 0, l = arrayLike.length; i < l; i++) arr.push(arrayLike[i]);
				return arr;
			}
			exports.toArray = toArray;
			var styleProps = null;
			function getStyleProperties(options) {
				if (options === void 0) options = {};
				if (styleProps) return styleProps;
				if (options.includeStyleProperties) {
					styleProps = options.includeStyleProperties;
					return styleProps;
				}
				styleProps = toArray(window.getComputedStyle(document.documentElement));
				return styleProps;
			}
			exports.getStyleProperties = getStyleProperties;
			function px(node, styleProperty) {
				var val = (node.ownerDocument.defaultView || window).getComputedStyle(node).getPropertyValue(styleProperty);
				return val ? parseFloat(val.replace("px", "")) : 0;
			}
			function getNodeWidth(node) {
				var leftBorder = px(node, "border-left-width");
				var rightBorder = px(node, "border-right-width");
				return node.clientWidth + leftBorder + rightBorder;
			}
			function getNodeHeight(node) {
				var topBorder = px(node, "border-top-width");
				var bottomBorder = px(node, "border-bottom-width");
				return node.clientHeight + topBorder + bottomBorder;
			}
			function getImageSize(targetNode, options) {
				if (options === void 0) options = {};
				return {
					width: options.width || getNodeWidth(targetNode),
					height: options.height || getNodeHeight(targetNode)
				};
			}
			exports.getImageSize = getImageSize;
			function getPixelRatio() {
				var ratio;
				var FINAL_PROCESS;
				try {
					FINAL_PROCESS = process;
				} catch (e) {}
				var val = FINAL_PROCESS && FINAL_PROCESS.env ? FINAL_PROCESS.env.devicePixelRatio : null;
				if (val) {
					ratio = parseInt(val, 10);
					if (Number.isNaN(ratio)) ratio = 1;
				}
				return ratio || window.devicePixelRatio || 1;
			}
			exports.getPixelRatio = getPixelRatio;
			var canvasDimensionLimit = 16384;
			function checkCanvasDimensions(canvas) {
				if (canvas.width > canvasDimensionLimit || canvas.height > canvasDimensionLimit) {
					if (canvas.width > canvasDimensionLimit && canvas.height > canvasDimensionLimit) {
						if (canvas.width > canvas.height) {
							canvas.height *= canvasDimensionLimit / canvas.width;
							canvas.width = canvasDimensionLimit;
						} else {
							canvas.width *= canvasDimensionLimit / canvas.height;
							canvas.height = canvasDimensionLimit;
						}
					} else if (canvas.width > canvasDimensionLimit) {
						canvas.height *= canvasDimensionLimit / canvas.width;
						canvas.width = canvasDimensionLimit;
					} else {
						canvas.width *= canvasDimensionLimit / canvas.height;
						canvas.height = canvasDimensionLimit;
					}
				}
			}
			exports.checkCanvasDimensions = checkCanvasDimensions;
			function canvasToBlob(canvas, options) {
				if (options === void 0) options = {};
				if (canvas.toBlob) return new Promise(function(resolve) {
					canvas.toBlob(resolve, options.type ? options.type : "image/png", options.quality ? options.quality : 1);
				});
				return new Promise(function(resolve) {
					var binaryString = window.atob(canvas.toDataURL(options.type ? options.type : void 0, options.quality ? options.quality : void 0).split(",")[1]);
					var len = binaryString.length;
					var binaryArray = new Uint8Array(len);
					for (var i = 0; i < len; i += 1) binaryArray[i] = binaryString.charCodeAt(i);
					resolve(new Blob([binaryArray], { type: options.type ? options.type : "image/png" }));
				});
			}
			exports.canvasToBlob = canvasToBlob;
			function createImage(url) {
				return new Promise(function(resolve, reject) {
					var img = new Image();
					img.onload = function() {
						img.decode().then(function() {
							requestAnimationFrame(function() {
								return resolve(img);
							});
						});
					};
					img.onerror = reject;
					img.crossOrigin = "anonymous";
					img.decoding = "async";
					img.src = url;
				});
			}
			exports.createImage = createImage;
			function svgToDataURL(svg) {
				return __awaiter(this, void 0, void 0, function() {
					return __generator(this, function(_a) {
						return [2, Promise.resolve().then(function() {
							return new XMLSerializer().serializeToString(svg);
						}).then(encodeURIComponent).then(function(html) {
							return "data:image/svg+xml;charset=utf-8,".concat(html);
						})];
					});
				});
			}
			exports.svgToDataURL = svgToDataURL;
			function nodeToDataURL(node, width, height) {
				return __awaiter(this, void 0, void 0, function() {
					var xmlns, svg, foreignObject;
					return __generator(this, function(_a) {
						xmlns = "http://www.w3.org/2000/svg";
						svg = document.createElementNS(xmlns, "svg");
						foreignObject = document.createElementNS(xmlns, "foreignObject");
						svg.setAttribute("width", "".concat(width));
						svg.setAttribute("height", "".concat(height));
						svg.setAttribute("viewBox", "0 0 ".concat(width, " ").concat(height));
						foreignObject.setAttribute("width", "100%");
						foreignObject.setAttribute("height", "100%");
						foreignObject.setAttribute("x", "0");
						foreignObject.setAttribute("y", "0");
						foreignObject.setAttribute("externalResourcesRequired", "true");
						svg.appendChild(foreignObject);
						foreignObject.appendChild(node);
						return [2, svgToDataURL(svg)];
					});
				});
			}
			exports.nodeToDataURL = nodeToDataURL;
			var isInstanceOfElement = function(node, instance) {
				if (node instanceof instance) return true;
				var nodePrototype = Object.getPrototypeOf(node);
				if (nodePrototype === null) return false;
				return nodePrototype.constructor.name === instance.name || (0, exports.isInstanceOfElement)(nodePrototype, instance);
			};
			exports.isInstanceOfElement = isInstanceOfElement;
		}));
		//#endregion
		//#region node_modules/html-to-image/lib/clone-pseudos.js
		var require_clone_pseudos = /* @__PURE__ */ __commonJSMin(((exports) => {
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.clonePseudoElements = void 0;
			var util_1 = require_util();
			function formatCSSText(style) {
				var content = style.getPropertyValue("content");
				return "".concat(style.cssText, " content: '").concat(content.replace(/'|"/g, ""), "';");
			}
			function formatCSSProperties(style, options) {
				return (0, util_1.getStyleProperties)(options).map(function(name) {
					var value = style.getPropertyValue(name);
					var priority = style.getPropertyPriority(name);
					return "".concat(name, ": ").concat(value).concat(priority ? " !important" : "", ";");
				}).join(" ");
			}
			function getPseudoElementStyle(className, pseudo, style, options) {
				var selector = ".".concat(className, ":").concat(pseudo);
				var cssText = style.cssText ? formatCSSText(style) : formatCSSProperties(style, options);
				return document.createTextNode("".concat(selector, "{").concat(cssText, "}"));
			}
			function clonePseudoElement(nativeNode, clonedNode, pseudo, options) {
				var style = window.getComputedStyle(nativeNode, pseudo);
				var content = style.getPropertyValue("content");
				if (content === "" || content === "none") return;
				var className = (0, util_1.uuid)();
				try {
					clonedNode.className = "".concat(clonedNode.className, " ").concat(className);
				} catch (err) {
					return;
				}
				var styleElement = document.createElement("style");
				styleElement.appendChild(getPseudoElementStyle(className, pseudo, style, options));
				clonedNode.appendChild(styleElement);
			}
			function clonePseudoElements(nativeNode, clonedNode, options) {
				clonePseudoElement(nativeNode, clonedNode, ":before", options);
				clonePseudoElement(nativeNode, clonedNode, ":after", options);
			}
			exports.clonePseudoElements = clonePseudoElements;
		}));
		//#endregion
		//#region node_modules/html-to-image/lib/mimes.js
		var require_mimes = /* @__PURE__ */ __commonJSMin(((exports) => {
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.getMimeType = void 0;
			var WOFF = "application/font-woff";
			var JPEG = "image/jpeg";
			var mimes = {
				woff: WOFF,
				woff2: WOFF,
				ttf: "application/font-truetype",
				eot: "application/vnd.ms-fontobject",
				png: "image/png",
				jpg: JPEG,
				jpeg: JPEG,
				gif: "image/gif",
				tiff: "image/tiff",
				svg: "image/svg+xml",
				webp: "image/webp"
			};
			function getExtension(url) {
				var match = /\.([^./]*?)$/g.exec(url);
				return match ? match[1] : "";
			}
			function getMimeType(url) {
				return mimes[getExtension(url).toLowerCase()] || "";
			}
			exports.getMimeType = getMimeType;
		}));
		//#endregion
		//#region node_modules/html-to-image/lib/dataurl.js
		var require_dataurl = /* @__PURE__ */ __commonJSMin(((exports) => {
			var __awaiter = exports && exports.__awaiter || function(thisArg, _arguments, P, generator) {
				function adopt(value) {
					return value instanceof P ? value : new P(function(resolve) {
						resolve(value);
					});
				}
				return new (P || (P = Promise))(function(resolve, reject) {
					function fulfilled(value) {
						try {
							step(generator.next(value));
						} catch (e) {
							reject(e);
						}
					}
					function rejected(value) {
						try {
							step(generator["throw"](value));
						} catch (e) {
							reject(e);
						}
					}
					function step(result) {
						result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
					}
					step((generator = generator.apply(thisArg, _arguments || [])).next());
				});
			};
			var __generator = exports && exports.__generator || function(thisArg, body) {
				var _ = {
					label: 0,
					sent: function() {
						if (t[0] & 1) throw t[1];
						return t[1];
					},
					trys: [],
					ops: []
				}, f, y, t, g;
				return g = {
					next: verb(0),
					"throw": verb(1),
					"return": verb(2)
				}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
					return this;
				}), g;
				function verb(n) {
					return function(v) {
						return step([n, v]);
					};
				}
				function step(op) {
					if (f) throw new TypeError("Generator is already executing.");
					while (g && (g = 0, op[0] && (_ = 0)), _) try {
						if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
						if (y = 0, t) op = [op[0] & 2, t.value];
						switch (op[0]) {
							case 0:
							case 1:
								t = op;
								break;
							case 4:
								_.label++;
								return {
									value: op[1],
									done: false
								};
							case 5:
								_.label++;
								y = op[1];
								op = [0];
								continue;
							case 7:
								op = _.ops.pop();
								_.trys.pop();
								continue;
							default:
								if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
									_ = 0;
									continue;
								}
								if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
									_.label = op[1];
									break;
								}
								if (op[0] === 6 && _.label < t[1]) {
									_.label = t[1];
									t = op;
									break;
								}
								if (t && _.label < t[2]) {
									_.label = t[2];
									_.ops.push(op);
									break;
								}
								if (t[2]) _.ops.pop();
								_.trys.pop();
								continue;
						}
						op = body.call(thisArg, _);
					} catch (e) {
						op = [6, e];
						y = 0;
					} finally {
						f = t = 0;
					}
					if (op[0] & 5) throw op[1];
					return {
						value: op[0] ? op[1] : void 0,
						done: true
					};
				}
			};
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.resourceToDataURL = exports.fetchAsDataURL = exports.makeDataUrl = exports.isDataUrl = void 0;
			function getContentFromDataUrl(dataURL) {
				return dataURL.split(/,/)[1];
			}
			function isDataUrl(url) {
				return url.search(/^(data:)/) !== -1;
			}
			exports.isDataUrl = isDataUrl;
			function makeDataUrl(content, mimeType) {
				return "data:".concat(mimeType, ";base64,").concat(content);
			}
			exports.makeDataUrl = makeDataUrl;
			function fetchAsDataURL(url, init, process) {
				return __awaiter(this, void 0, void 0, function() {
					var res, blob;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0: return [4, fetch(url, init)];
							case 1:
								res = _a.sent();
								if (res.status === 404) throw new Error("Resource \"".concat(res.url, "\" not found"));
								return [4, res.blob()];
							case 2:
								blob = _a.sent();
								return [2, new Promise(function(resolve, reject) {
									var reader = new FileReader();
									reader.onerror = reject;
									reader.onloadend = function() {
										try {
											resolve(process({
												res,
												result: reader.result
											}));
										} catch (error) {
											reject(error);
										}
									};
									reader.readAsDataURL(blob);
								})];
						}
					});
				});
			}
			exports.fetchAsDataURL = fetchAsDataURL;
			var cache = {};
			function getCacheKey(url, contentType, includeQueryParams) {
				var key = url.replace(/\?.*/, "");
				if (includeQueryParams) key = url;
				if (/ttf|otf|eot|woff2?/i.test(key)) key = key.replace(/.*\//, "");
				return contentType ? "[".concat(contentType, "]").concat(key) : key;
			}
			function resourceToDataURL(resourceUrl, contentType, options) {
				return __awaiter(this, void 0, void 0, function() {
					var cacheKey, dataURL, content, error_1, msg;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								cacheKey = getCacheKey(resourceUrl, contentType, options.includeQueryParams);
								if (cache[cacheKey] != null) return [2, cache[cacheKey]];
								if (options.cacheBust) resourceUrl += (/\?/.test(resourceUrl) ? "&" : "?") + (/* @__PURE__ */ new Date()).getTime();
								_a.label = 1;
							case 1:
								_a.trys.push([
									1,
									3,
									,
									4
								]);
								return [4, fetchAsDataURL(resourceUrl, options.fetchRequestInit, function(_a) {
									var res = _a.res, result = _a.result;
									if (!contentType) contentType = res.headers.get("Content-Type") || "";
									return getContentFromDataUrl(result);
								})];
							case 2:
								content = _a.sent();
								dataURL = makeDataUrl(content, contentType);
								return [3, 4];
							case 3:
								error_1 = _a.sent();
								dataURL = options.imagePlaceholder || "";
								msg = "Failed to fetch resource: ".concat(resourceUrl);
								if (error_1) msg = typeof error_1 === "string" ? error_1 : error_1.message;
								if (msg) console.warn(msg);
								return [3, 4];
							case 4:
								cache[cacheKey] = dataURL;
								return [2, dataURL];
						}
					});
				});
			}
			exports.resourceToDataURL = resourceToDataURL;
		}));
		//#endregion
		//#region node_modules/html-to-image/lib/clone-node.js
		var require_clone_node = /* @__PURE__ */ __commonJSMin(((exports) => {
			var __awaiter = exports && exports.__awaiter || function(thisArg, _arguments, P, generator) {
				function adopt(value) {
					return value instanceof P ? value : new P(function(resolve) {
						resolve(value);
					});
				}
				return new (P || (P = Promise))(function(resolve, reject) {
					function fulfilled(value) {
						try {
							step(generator.next(value));
						} catch (e) {
							reject(e);
						}
					}
					function rejected(value) {
						try {
							step(generator["throw"](value));
						} catch (e) {
							reject(e);
						}
					}
					function step(result) {
						result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
					}
					step((generator = generator.apply(thisArg, _arguments || [])).next());
				});
			};
			var __generator = exports && exports.__generator || function(thisArg, body) {
				var _ = {
					label: 0,
					sent: function() {
						if (t[0] & 1) throw t[1];
						return t[1];
					},
					trys: [],
					ops: []
				}, f, y, t, g;
				return g = {
					next: verb(0),
					"throw": verb(1),
					"return": verb(2)
				}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
					return this;
				}), g;
				function verb(n) {
					return function(v) {
						return step([n, v]);
					};
				}
				function step(op) {
					if (f) throw new TypeError("Generator is already executing.");
					while (g && (g = 0, op[0] && (_ = 0)), _) try {
						if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
						if (y = 0, t) op = [op[0] & 2, t.value];
						switch (op[0]) {
							case 0:
							case 1:
								t = op;
								break;
							case 4:
								_.label++;
								return {
									value: op[1],
									done: false
								};
							case 5:
								_.label++;
								y = op[1];
								op = [0];
								continue;
							case 7:
								op = _.ops.pop();
								_.trys.pop();
								continue;
							default:
								if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
									_ = 0;
									continue;
								}
								if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
									_.label = op[1];
									break;
								}
								if (op[0] === 6 && _.label < t[1]) {
									_.label = t[1];
									t = op;
									break;
								}
								if (t && _.label < t[2]) {
									_.label = t[2];
									_.ops.push(op);
									break;
								}
								if (t[2]) _.ops.pop();
								_.trys.pop();
								continue;
						}
						op = body.call(thisArg, _);
					} catch (e) {
						op = [6, e];
						y = 0;
					} finally {
						f = t = 0;
					}
					if (op[0] & 5) throw op[1];
					return {
						value: op[0] ? op[1] : void 0,
						done: true
					};
				}
			};
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.cloneNode = void 0;
			var clone_pseudos_1 = require_clone_pseudos();
			var util_1 = require_util();
			var mimes_1 = require_mimes();
			var dataurl_1 = require_dataurl();
			function cloneCanvasElement(canvas) {
				return __awaiter(this, void 0, void 0, function() {
					var dataURL;
					return __generator(this, function(_a) {
						dataURL = canvas.toDataURL();
						if (dataURL === "data:,") return [2, canvas.cloneNode(false)];
						return [2, (0, util_1.createImage)(dataURL)];
					});
				});
			}
			function cloneVideoElement(video, options) {
				return __awaiter(this, void 0, void 0, function() {
					var canvas, ctx, dataURL_1, poster, contentType, dataURL;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								if (video.currentSrc) {
									canvas = document.createElement("canvas");
									ctx = canvas.getContext("2d");
									canvas.width = video.clientWidth;
									canvas.height = video.clientHeight;
									ctx === null || ctx === void 0 || ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
									dataURL_1 = canvas.toDataURL();
									return [2, (0, util_1.createImage)(dataURL_1)];
								}
								poster = video.poster;
								contentType = (0, mimes_1.getMimeType)(poster);
								return [4, (0, dataurl_1.resourceToDataURL)(poster, contentType, options)];
							case 1:
								dataURL = _a.sent();
								return [2, (0, util_1.createImage)(dataURL)];
						}
					});
				});
			}
			function cloneIFrameElement(iframe, options) {
				var _a;
				return __awaiter(this, void 0, void 0, function() {
					return __generator(this, function(_c) {
						switch (_c.label) {
							case 0:
								_c.trys.push([
									0,
									3,
									,
									4
								]);
								if (!((_a = iframe === null || iframe === void 0 ? void 0 : iframe.contentDocument) === null || _a === void 0 ? void 0 : _a.body)) return [3, 2];
								return [4, cloneNode(iframe.contentDocument.body, options, true)];
							case 1: return [2, _c.sent()];
							case 2: return [3, 4];
							case 3:
								_c.sent();
								return [3, 4];
							case 4: return [2, iframe.cloneNode(false)];
						}
					});
				});
			}
			function cloneSingleNode(node, options) {
				return __awaiter(this, void 0, void 0, function() {
					return __generator(this, function(_a) {
						if ((0, util_1.isInstanceOfElement)(node, HTMLCanvasElement)) return [2, cloneCanvasElement(node)];
						if ((0, util_1.isInstanceOfElement)(node, HTMLVideoElement)) return [2, cloneVideoElement(node, options)];
						if ((0, util_1.isInstanceOfElement)(node, HTMLIFrameElement)) return [2, cloneIFrameElement(node, options)];
						return [2, node.cloneNode(isSVGElement(node))];
					});
				});
			}
			var isSlotElement = function(node) {
				return node.tagName != null && node.tagName.toUpperCase() === "SLOT";
			};
			var isSVGElement = function(node) {
				return node.tagName != null && node.tagName.toUpperCase() === "SVG";
			};
			function cloneChildren(nativeNode, clonedNode, options) {
				var _a, _b;
				return __awaiter(this, void 0, void 0, function() {
					var children;
					return __generator(this, function(_c) {
						switch (_c.label) {
							case 0:
								if (isSVGElement(clonedNode)) return [2, clonedNode];
								children = [];
								if (isSlotElement(nativeNode) && nativeNode.assignedNodes) children = (0, util_1.toArray)(nativeNode.assignedNodes());
								else if ((0, util_1.isInstanceOfElement)(nativeNode, HTMLIFrameElement) && ((_a = nativeNode.contentDocument) === null || _a === void 0 ? void 0 : _a.body)) children = (0, util_1.toArray)(nativeNode.contentDocument.body.childNodes);
								else children = (0, util_1.toArray)(((_b = nativeNode.shadowRoot) !== null && _b !== void 0 ? _b : nativeNode).childNodes);
								if (children.length === 0 || (0, util_1.isInstanceOfElement)(nativeNode, HTMLVideoElement)) return [2, clonedNode];
								return [4, children.reduce(function(deferred, child) {
									return deferred.then(function() {
										return cloneNode(child, options);
									}).then(function(clonedChild) {
										if (clonedChild) clonedNode.appendChild(clonedChild);
									});
								}, Promise.resolve())];
							case 1:
								_c.sent();
								return [2, clonedNode];
						}
					});
				});
			}
			function cloneCSSStyle(nativeNode, clonedNode, options) {
				var targetStyle = clonedNode.style;
				if (!targetStyle) return;
				var sourceStyle = window.getComputedStyle(nativeNode);
				if (sourceStyle.cssText) {
					targetStyle.cssText = sourceStyle.cssText;
					targetStyle.transformOrigin = sourceStyle.transformOrigin;
				} else (0, util_1.getStyleProperties)(options).forEach(function(name) {
					var value = sourceStyle.getPropertyValue(name);
					if (name === "font-size" && value.endsWith("px")) {
						var reducedFont = Math.floor(parseFloat(value.substring(0, value.length - 2))) - .1;
						value = "".concat(reducedFont, "px");
					}
					if ((0, util_1.isInstanceOfElement)(nativeNode, HTMLIFrameElement) && name === "display" && value === "inline") value = "block";
					if (name === "d" && clonedNode.getAttribute("d")) value = "path(".concat(clonedNode.getAttribute("d"), ")");
					targetStyle.setProperty(name, value, sourceStyle.getPropertyPriority(name));
				});
			}
			function cloneInputValue(nativeNode, clonedNode) {
				if ((0, util_1.isInstanceOfElement)(nativeNode, HTMLTextAreaElement)) clonedNode.innerHTML = nativeNode.value;
				if ((0, util_1.isInstanceOfElement)(nativeNode, HTMLInputElement)) clonedNode.setAttribute("value", nativeNode.value);
			}
			function cloneSelectValue(nativeNode, clonedNode) {
				if ((0, util_1.isInstanceOfElement)(nativeNode, HTMLSelectElement)) {
					var clonedSelect = clonedNode;
					var selectedOption = Array.from(clonedSelect.children).find(function(child) {
						return nativeNode.value === child.getAttribute("value");
					});
					if (selectedOption) selectedOption.setAttribute("selected", "");
				}
			}
			function decorate(nativeNode, clonedNode, options) {
				if ((0, util_1.isInstanceOfElement)(clonedNode, Element)) {
					cloneCSSStyle(nativeNode, clonedNode, options);
					(0, clone_pseudos_1.clonePseudoElements)(nativeNode, clonedNode, options);
					cloneInputValue(nativeNode, clonedNode);
					cloneSelectValue(nativeNode, clonedNode);
				}
				return clonedNode;
			}
			function ensureSVGSymbols(clone, options) {
				return __awaiter(this, void 0, void 0, function() {
					var uses, processedDefs, i, use, id, exist, definition, _a, _b, nodes, ns, svg, defs, i;
					return __generator(this, function(_c) {
						switch (_c.label) {
							case 0:
								uses = clone.querySelectorAll ? clone.querySelectorAll("use") : [];
								if (uses.length === 0) return [2, clone];
								processedDefs = {};
								i = 0;
								_c.label = 1;
							case 1:
								if (!(i < uses.length)) return [3, 4];
								use = uses[i];
								id = use.getAttribute("xlink:href");
								if (!id) return [3, 3];
								exist = clone.querySelector(id);
								definition = document.querySelector(id);
								if (!(!exist && definition && !processedDefs[id])) return [3, 3];
								_a = processedDefs;
								_b = id;
								return [4, cloneNode(definition, options, true)];
							case 2:
								_a[_b] = _c.sent();
								_c.label = 3;
							case 3:
								i++;
								return [3, 1];
							case 4:
								nodes = Object.values(processedDefs);
								if (nodes.length) {
									ns = "http://www.w3.org/1999/xhtml";
									svg = document.createElementNS(ns, "svg");
									svg.setAttribute("xmlns", ns);
									svg.style.position = "absolute";
									svg.style.width = "0";
									svg.style.height = "0";
									svg.style.overflow = "hidden";
									svg.style.display = "none";
									defs = document.createElementNS(ns, "defs");
									svg.appendChild(defs);
									for (i = 0; i < nodes.length; i++) defs.appendChild(nodes[i]);
									clone.appendChild(svg);
								}
								return [2, clone];
						}
					});
				});
			}
			function cloneNode(node, options, isRoot) {
				return __awaiter(this, void 0, void 0, function() {
					return __generator(this, function(_a) {
						if (!isRoot && options.filter && !options.filter(node)) return [2, null];
						return [2, Promise.resolve(node).then(function(clonedNode) {
							return cloneSingleNode(clonedNode, options);
						}).then(function(clonedNode) {
							return cloneChildren(node, clonedNode, options);
						}).then(function(clonedNode) {
							return decorate(node, clonedNode, options);
						}).then(function(clonedNode) {
							return ensureSVGSymbols(clonedNode, options);
						})];
					});
				});
			}
			exports.cloneNode = cloneNode;
		}));
		//#endregion
		//#region node_modules/html-to-image/lib/embed-resources.js
		var require_embed_resources = /* @__PURE__ */ __commonJSMin(((exports) => {
			var __awaiter = exports && exports.__awaiter || function(thisArg, _arguments, P, generator) {
				function adopt(value) {
					return value instanceof P ? value : new P(function(resolve) {
						resolve(value);
					});
				}
				return new (P || (P = Promise))(function(resolve, reject) {
					function fulfilled(value) {
						try {
							step(generator.next(value));
						} catch (e) {
							reject(e);
						}
					}
					function rejected(value) {
						try {
							step(generator["throw"](value));
						} catch (e) {
							reject(e);
						}
					}
					function step(result) {
						result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
					}
					step((generator = generator.apply(thisArg, _arguments || [])).next());
				});
			};
			var __generator = exports && exports.__generator || function(thisArg, body) {
				var _ = {
					label: 0,
					sent: function() {
						if (t[0] & 1) throw t[1];
						return t[1];
					},
					trys: [],
					ops: []
				}, f, y, t, g;
				return g = {
					next: verb(0),
					"throw": verb(1),
					"return": verb(2)
				}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
					return this;
				}), g;
				function verb(n) {
					return function(v) {
						return step([n, v]);
					};
				}
				function step(op) {
					if (f) throw new TypeError("Generator is already executing.");
					while (g && (g = 0, op[0] && (_ = 0)), _) try {
						if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
						if (y = 0, t) op = [op[0] & 2, t.value];
						switch (op[0]) {
							case 0:
							case 1:
								t = op;
								break;
							case 4:
								_.label++;
								return {
									value: op[1],
									done: false
								};
							case 5:
								_.label++;
								y = op[1];
								op = [0];
								continue;
							case 7:
								op = _.ops.pop();
								_.trys.pop();
								continue;
							default:
								if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
									_ = 0;
									continue;
								}
								if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
									_.label = op[1];
									break;
								}
								if (op[0] === 6 && _.label < t[1]) {
									_.label = t[1];
									t = op;
									break;
								}
								if (t && _.label < t[2]) {
									_.label = t[2];
									_.ops.push(op);
									break;
								}
								if (t[2]) _.ops.pop();
								_.trys.pop();
								continue;
						}
						op = body.call(thisArg, _);
					} catch (e) {
						op = [6, e];
						y = 0;
					} finally {
						f = t = 0;
					}
					if (op[0] & 5) throw op[1];
					return {
						value: op[0] ? op[1] : void 0,
						done: true
					};
				}
			};
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.embedResources = exports.shouldEmbed = exports.embed = exports.parseURLs = void 0;
			var util_1 = require_util();
			var mimes_1 = require_mimes();
			var dataurl_1 = require_dataurl();
			var URL_REGEX = /url\((['"]?)([^'"]+?)\1\)/g;
			var URL_WITH_FORMAT_REGEX = /url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g;
			var FONT_SRC_REGEX = /src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;
			function toRegex(url) {
				var escaped = url.replace(/([.*+?^${}()|\[\]\/\\])/g, "\\$1");
				return new RegExp("(url\\(['\"]?)(".concat(escaped, ")(['\"]?\\))"), "g");
			}
			function parseURLs(cssText) {
				var urls = [];
				cssText.replace(URL_REGEX, function(raw, quotation, url) {
					urls.push(url);
					return raw;
				});
				return urls.filter(function(url) {
					return !(0, dataurl_1.isDataUrl)(url);
				});
			}
			exports.parseURLs = parseURLs;
			function embed(cssText, resourceURL, baseURL, options, getContentFromUrl) {
				return __awaiter(this, void 0, void 0, function() {
					var resolvedURL, contentType, dataURL, content;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								_a.trys.push([
									0,
									5,
									,
									6
								]);
								resolvedURL = baseURL ? (0, util_1.resolveUrl)(resourceURL, baseURL) : resourceURL;
								contentType = (0, mimes_1.getMimeType)(resourceURL);
								dataURL = void 0;
								if (!getContentFromUrl) return [3, 2];
								return [4, getContentFromUrl(resolvedURL)];
							case 1:
								content = _a.sent();
								dataURL = (0, dataurl_1.makeDataUrl)(content, contentType);
								return [3, 4];
							case 2: return [4, (0, dataurl_1.resourceToDataURL)(resolvedURL, contentType, options)];
							case 3:
								dataURL = _a.sent();
								_a.label = 4;
							case 4: return [2, cssText.replace(toRegex(resourceURL), "$1".concat(dataURL, "$3"))];
							case 5:
								_a.sent();
								return [3, 6];
							case 6: return [2, cssText];
						}
					});
				});
			}
			exports.embed = embed;
			function filterPreferredFontFormat(str, _a) {
				var preferredFontFormat = _a.preferredFontFormat;
				return !preferredFontFormat ? str : str.replace(FONT_SRC_REGEX, function(match) {
					while (true) {
						var _a = URL_WITH_FORMAT_REGEX.exec(match) || [], src = _a[0], format = _a[2];
						if (!format) return "";
						if (format === preferredFontFormat) return "src: ".concat(src, ";");
					}
				});
			}
			function shouldEmbed(url) {
				return url.search(URL_REGEX) !== -1;
			}
			exports.shouldEmbed = shouldEmbed;
			function embedResources(cssText, baseUrl, options) {
				return __awaiter(this, void 0, void 0, function() {
					var filteredCSSText, urls;
					return __generator(this, function(_a) {
						if (!shouldEmbed(cssText)) return [2, cssText];
						filteredCSSText = filterPreferredFontFormat(cssText, options);
						urls = parseURLs(filteredCSSText);
						return [2, urls.reduce(function(deferred, url) {
							return deferred.then(function(css) {
								return embed(css, url, baseUrl, options);
							});
						}, Promise.resolve(filteredCSSText))];
					});
				});
			}
			exports.embedResources = embedResources;
		}));
		//#endregion
		//#region node_modules/html-to-image/lib/embed-images.js
		var require_embed_images = /* @__PURE__ */ __commonJSMin(((exports) => {
			var __awaiter = exports && exports.__awaiter || function(thisArg, _arguments, P, generator) {
				function adopt(value) {
					return value instanceof P ? value : new P(function(resolve) {
						resolve(value);
					});
				}
				return new (P || (P = Promise))(function(resolve, reject) {
					function fulfilled(value) {
						try {
							step(generator.next(value));
						} catch (e) {
							reject(e);
						}
					}
					function rejected(value) {
						try {
							step(generator["throw"](value));
						} catch (e) {
							reject(e);
						}
					}
					function step(result) {
						result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
					}
					step((generator = generator.apply(thisArg, _arguments || [])).next());
				});
			};
			var __generator = exports && exports.__generator || function(thisArg, body) {
				var _ = {
					label: 0,
					sent: function() {
						if (t[0] & 1) throw t[1];
						return t[1];
					},
					trys: [],
					ops: []
				}, f, y, t, g;
				return g = {
					next: verb(0),
					"throw": verb(1),
					"return": verb(2)
				}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
					return this;
				}), g;
				function verb(n) {
					return function(v) {
						return step([n, v]);
					};
				}
				function step(op) {
					if (f) throw new TypeError("Generator is already executing.");
					while (g && (g = 0, op[0] && (_ = 0)), _) try {
						if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
						if (y = 0, t) op = [op[0] & 2, t.value];
						switch (op[0]) {
							case 0:
							case 1:
								t = op;
								break;
							case 4:
								_.label++;
								return {
									value: op[1],
									done: false
								};
							case 5:
								_.label++;
								y = op[1];
								op = [0];
								continue;
							case 7:
								op = _.ops.pop();
								_.trys.pop();
								continue;
							default:
								if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
									_ = 0;
									continue;
								}
								if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
									_.label = op[1];
									break;
								}
								if (op[0] === 6 && _.label < t[1]) {
									_.label = t[1];
									t = op;
									break;
								}
								if (t && _.label < t[2]) {
									_.label = t[2];
									_.ops.push(op);
									break;
								}
								if (t[2]) _.ops.pop();
								_.trys.pop();
								continue;
						}
						op = body.call(thisArg, _);
					} catch (e) {
						op = [6, e];
						y = 0;
					} finally {
						f = t = 0;
					}
					if (op[0] & 5) throw op[1];
					return {
						value: op[0] ? op[1] : void 0,
						done: true
					};
				}
			};
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.embedImages = void 0;
			var embed_resources_1 = require_embed_resources();
			var util_1 = require_util();
			var dataurl_1 = require_dataurl();
			var mimes_1 = require_mimes();
			function embedProp(propName, node, options) {
				var _a;
				return __awaiter(this, void 0, void 0, function() {
					var propValue, cssString;
					return __generator(this, function(_b) {
						switch (_b.label) {
							case 0:
								propValue = (_a = node.style) === null || _a === void 0 ? void 0 : _a.getPropertyValue(propName);
								if (!propValue) return [3, 2];
								return [4, (0, embed_resources_1.embedResources)(propValue, null, options)];
							case 1:
								cssString = _b.sent();
								node.style.setProperty(propName, cssString, node.style.getPropertyPriority(propName));
								return [2, true];
							case 2: return [2, false];
						}
					});
				});
			}
			function embedBackground(clonedNode, options) {
				return __awaiter(this, void 0, void 0, function() {
					var _a, _b, _c, _d;
					return __generator(this, function(_e) {
						switch (_e.label) {
							case 0: return [4, embedProp("background", clonedNode, options)];
							case 1:
								_a = _e.sent();
								if (_a) return [3, 3];
								return [4, embedProp("background-image", clonedNode, options)];
							case 2:
								_a = _e.sent();
								_e.label = 3;
							case 3: return [4, embedProp("mask", clonedNode, options)];
							case 4:
								_d = _e.sent();
								if (_d) return [3, 6];
								return [4, embedProp("-webkit-mask", clonedNode, options)];
							case 5:
								_d = _e.sent();
								_e.label = 6;
							case 6:
								_c = _d;
								if (_c) return [3, 8];
								return [4, embedProp("mask-image", clonedNode, options)];
							case 7:
								_c = _e.sent();
								_e.label = 8;
							case 8:
								_b = _c;
								if (_b) return [3, 10];
								return [4, embedProp("-webkit-mask-image", clonedNode, options)];
							case 9:
								_b = _e.sent();
								_e.label = 10;
							case 10: return [2];
						}
					});
				});
			}
			function embedImageNode(clonedNode, options) {
				return __awaiter(this, void 0, void 0, function() {
					var isImageElement, url, dataURL;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								isImageElement = (0, util_1.isInstanceOfElement)(clonedNode, HTMLImageElement);
								if (!(isImageElement && !(0, dataurl_1.isDataUrl)(clonedNode.src)) && !((0, util_1.isInstanceOfElement)(clonedNode, SVGImageElement) && !(0, dataurl_1.isDataUrl)(clonedNode.href.baseVal))) return [2];
								url = isImageElement ? clonedNode.src : clonedNode.href.baseVal;
								return [4, (0, dataurl_1.resourceToDataURL)(url, (0, mimes_1.getMimeType)(url), options)];
							case 1:
								dataURL = _a.sent();
								return [4, new Promise(function(resolve, reject) {
									clonedNode.onload = resolve;
									clonedNode.onerror = options.onImageErrorHandler ? function() {
										var attributes = [];
										for (var _i = 0; _i < arguments.length; _i++) attributes[_i] = arguments[_i];
										try {
											resolve(options.onImageErrorHandler.apply(options, attributes));
										} catch (error) {
											reject(error);
										}
									} : reject;
									var image = clonedNode;
									if (image.decode) image.decode = resolve;
									if (image.loading === "lazy") image.loading = "eager";
									if (isImageElement) {
										clonedNode.srcset = "";
										clonedNode.src = dataURL;
									} else clonedNode.href.baseVal = dataURL;
								})];
							case 2:
								_a.sent();
								return [2];
						}
					});
				});
			}
			function embedChildren(clonedNode, options) {
				return __awaiter(this, void 0, void 0, function() {
					var children, deferreds;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								children = (0, util_1.toArray)(clonedNode.childNodes);
								deferreds = children.map(function(child) {
									return embedImages(child, options);
								});
								return [4, Promise.all(deferreds).then(function() {
									return clonedNode;
								})];
							case 1:
								_a.sent();
								return [2];
						}
					});
				});
			}
			function embedImages(clonedNode, options) {
				return __awaiter(this, void 0, void 0, function() {
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								if (!(0, util_1.isInstanceOfElement)(clonedNode, Element)) return [3, 4];
								return [4, embedBackground(clonedNode, options)];
							case 1:
								_a.sent();
								return [4, embedImageNode(clonedNode, options)];
							case 2:
								_a.sent();
								return [4, embedChildren(clonedNode, options)];
							case 3:
								_a.sent();
								_a.label = 4;
							case 4: return [2];
						}
					});
				});
			}
			exports.embedImages = embedImages;
		}));
		//#endregion
		//#region node_modules/html-to-image/lib/apply-style.js
		var require_apply_style = /* @__PURE__ */ __commonJSMin(((exports) => {
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.applyStyle = void 0;
			function applyStyle(node, options) {
				var style = node.style;
				if (options.backgroundColor) style.backgroundColor = options.backgroundColor;
				if (options.width) style.width = "".concat(options.width, "px");
				if (options.height) style.height = "".concat(options.height, "px");
				var manual = options.style;
				if (manual != null) Object.keys(manual).forEach(function(key) {
					style[key] = manual[key];
				});
				return node;
			}
			exports.applyStyle = applyStyle;
		}));
		//#endregion
		//#region node_modules/html-to-image/lib/embed-webfonts.js
		var require_embed_webfonts = /* @__PURE__ */ __commonJSMin(((exports) => {
			var __awaiter = exports && exports.__awaiter || function(thisArg, _arguments, P, generator) {
				function adopt(value) {
					return value instanceof P ? value : new P(function(resolve) {
						resolve(value);
					});
				}
				return new (P || (P = Promise))(function(resolve, reject) {
					function fulfilled(value) {
						try {
							step(generator.next(value));
						} catch (e) {
							reject(e);
						}
					}
					function rejected(value) {
						try {
							step(generator["throw"](value));
						} catch (e) {
							reject(e);
						}
					}
					function step(result) {
						result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
					}
					step((generator = generator.apply(thisArg, _arguments || [])).next());
				});
			};
			var __generator = exports && exports.__generator || function(thisArg, body) {
				var _ = {
					label: 0,
					sent: function() {
						if (t[0] & 1) throw t[1];
						return t[1];
					},
					trys: [],
					ops: []
				}, f, y, t, g;
				return g = {
					next: verb(0),
					"throw": verb(1),
					"return": verb(2)
				}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
					return this;
				}), g;
				function verb(n) {
					return function(v) {
						return step([n, v]);
					};
				}
				function step(op) {
					if (f) throw new TypeError("Generator is already executing.");
					while (g && (g = 0, op[0] && (_ = 0)), _) try {
						if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
						if (y = 0, t) op = [op[0] & 2, t.value];
						switch (op[0]) {
							case 0:
							case 1:
								t = op;
								break;
							case 4:
								_.label++;
								return {
									value: op[1],
									done: false
								};
							case 5:
								_.label++;
								y = op[1];
								op = [0];
								continue;
							case 7:
								op = _.ops.pop();
								_.trys.pop();
								continue;
							default:
								if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
									_ = 0;
									continue;
								}
								if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
									_.label = op[1];
									break;
								}
								if (op[0] === 6 && _.label < t[1]) {
									_.label = t[1];
									t = op;
									break;
								}
								if (t && _.label < t[2]) {
									_.label = t[2];
									_.ops.push(op);
									break;
								}
								if (t[2]) _.ops.pop();
								_.trys.pop();
								continue;
						}
						op = body.call(thisArg, _);
					} catch (e) {
						op = [6, e];
						y = 0;
					} finally {
						f = t = 0;
					}
					if (op[0] & 5) throw op[1];
					return {
						value: op[0] ? op[1] : void 0,
						done: true
					};
				}
			};
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.embedWebFonts = exports.getWebFontCSS = void 0;
			var util_1 = require_util();
			var dataurl_1 = require_dataurl();
			var embed_resources_1 = require_embed_resources();
			var cssFetchCache = {};
			function fetchCSS(url) {
				return __awaiter(this, void 0, void 0, function() {
					var cache, res, cssText;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								cache = cssFetchCache[url];
								if (cache != null) return [2, cache];
								return [4, fetch(url)];
							case 1:
								res = _a.sent();
								return [4, res.text()];
							case 2:
								cssText = _a.sent();
								cache = {
									url,
									cssText
								};
								cssFetchCache[url] = cache;
								return [2, cache];
						}
					});
				});
			}
			function embedFonts(data, options) {
				return __awaiter(this, void 0, void 0, function() {
					var cssText, regexUrl, fontLocs, loadFonts;
					var _this = this;
					return __generator(this, function(_a) {
						cssText = data.cssText;
						regexUrl = /url\(["']?([^"')]+)["']?\)/g;
						fontLocs = cssText.match(/url\([^)]+\)/g) || [];
						loadFonts = fontLocs.map(function(loc) {
							return __awaiter(_this, void 0, void 0, function() {
								var url;
								return __generator(this, function(_a) {
									url = loc.replace(regexUrl, "$1");
									if (!url.startsWith("https://")) url = new URL(url, data.url).href;
									return [2, (0, dataurl_1.fetchAsDataURL)(url, options.fetchRequestInit, function(_a) {
										var result = _a.result;
										cssText = cssText.replace(loc, "url(".concat(result, ")"));
										return [loc, result];
									})];
								});
							});
						});
						return [2, Promise.all(loadFonts).then(function() {
							return cssText;
						})];
					});
				});
			}
			function parseCSS(source) {
				if (source == null) return [];
				var result = [];
				var cssText = source.replace(/(\/\*[\s\S]*?\*\/)/gi, "");
				var keyframesRegex = /* @__PURE__ */ new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})", "gi");
				while (true) {
					var matches = keyframesRegex.exec(cssText);
					if (matches === null) break;
					result.push(matches[0]);
				}
				cssText = cssText.replace(keyframesRegex, "");
				var importRegex = /@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi;
				var unifiedRegex = /* @__PURE__ */ new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})", "gi");
				while (true) {
					var matches = importRegex.exec(cssText);
					if (matches === null) {
						matches = unifiedRegex.exec(cssText);
						if (matches === null) break;
						else importRegex.lastIndex = unifiedRegex.lastIndex;
					} else unifiedRegex.lastIndex = importRegex.lastIndex;
					result.push(matches[0]);
				}
				return result;
			}
			function getCSSRules(styleSheets, options) {
				return __awaiter(this, void 0, void 0, function() {
					var ret, deferreds;
					return __generator(this, function(_a) {
						ret = [];
						deferreds = [];
						styleSheets.forEach(function(sheet) {
							if ("cssRules" in sheet) try {
								(0, util_1.toArray)(sheet.cssRules || []).forEach(function(item, index) {
									if (item.type === CSSRule.IMPORT_RULE) {
										var importIndex_1 = index + 1;
										var url = item.href;
										var deferred = fetchCSS(url).then(function(metadata) {
											return embedFonts(metadata, options);
										}).then(function(cssText) {
											return parseCSS(cssText).forEach(function(rule) {
												try {
													sheet.insertRule(rule, rule.startsWith("@import") ? importIndex_1 += 1 : sheet.cssRules.length);
												} catch (error) {
													console.error("Error inserting rule from remote css", {
														rule,
														error
													});
												}
											});
										}).catch(function(e) {
											console.error("Error loading remote css", e.toString());
										});
										deferreds.push(deferred);
									}
								});
							} catch (e) {
								var inline_1 = styleSheets.find(function(a) {
									return a.href == null;
								}) || document.styleSheets[0];
								if (sheet.href != null) deferreds.push(fetchCSS(sheet.href).then(function(metadata) {
									return embedFonts(metadata, options);
								}).then(function(cssText) {
									return parseCSS(cssText).forEach(function(rule) {
										inline_1.insertRule(rule, inline_1.cssRules.length);
									});
								}).catch(function(err) {
									console.error("Error loading remote stylesheet", err);
								}));
								console.error("Error inlining remote css file", e);
							}
						});
						return [2, Promise.all(deferreds).then(function() {
							styleSheets.forEach(function(sheet) {
								if ("cssRules" in sheet) try {
									(0, util_1.toArray)(sheet.cssRules || []).forEach(function(item) {
										ret.push(item);
									});
								} catch (e) {
									console.error("Error while reading CSS rules from ".concat(sheet.href), e);
								}
							});
							return ret;
						})];
					});
				});
			}
			function getWebFontRules(cssRules) {
				return cssRules.filter(function(rule) {
					return rule.type === CSSRule.FONT_FACE_RULE;
				}).filter(function(rule) {
					return (0, embed_resources_1.shouldEmbed)(rule.style.getPropertyValue("src"));
				});
			}
			function parseWebFontRules(node, options) {
				return __awaiter(this, void 0, void 0, function() {
					var styleSheets, cssRules;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								if (node.ownerDocument == null) throw new Error("Provided element is not within a Document");
								styleSheets = (0, util_1.toArray)(node.ownerDocument.styleSheets);
								return [4, getCSSRules(styleSheets, options)];
							case 1:
								cssRules = _a.sent();
								return [2, getWebFontRules(cssRules)];
						}
					});
				});
			}
			function normalizeFontFamily(font) {
				return font.trim().replace(/["']/g, "");
			}
			function getUsedFonts(node) {
				var fonts = /* @__PURE__ */ new Set();
				function traverse(node) {
					(node.style.fontFamily || getComputedStyle(node).fontFamily).split(",").forEach(function(font) {
						fonts.add(normalizeFontFamily(font));
					});
					Array.from(node.children).forEach(function(child) {
						if (child instanceof HTMLElement) traverse(child);
					});
				}
				traverse(node);
				return fonts;
			}
			function getWebFontCSS(node, options) {
				return __awaiter(this, void 0, void 0, function() {
					var rules, usedFonts, cssTexts;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0: return [4, parseWebFontRules(node, options)];
							case 1:
								rules = _a.sent();
								usedFonts = getUsedFonts(node);
								return [4, Promise.all(rules.filter(function(rule) {
									return usedFonts.has(normalizeFontFamily(rule.style.fontFamily));
								}).map(function(rule) {
									var baseUrl = rule.parentStyleSheet ? rule.parentStyleSheet.href : null;
									return (0, embed_resources_1.embedResources)(rule.cssText, baseUrl, options);
								}))];
							case 2:
								cssTexts = _a.sent();
								return [2, cssTexts.join("\n")];
						}
					});
				});
			}
			exports.getWebFontCSS = getWebFontCSS;
			function embedWebFonts(clonedNode, options) {
				return __awaiter(this, void 0, void 0, function() {
					var cssText, _a, _b, styleNode, sytleContent;
					return __generator(this, function(_c) {
						switch (_c.label) {
							case 0:
								if (!(options.fontEmbedCSS != null)) return [3, 1];
								_a = options.fontEmbedCSS;
								return [3, 5];
							case 1:
								if (!options.skipFonts) return [3, 2];
								_b = null;
								return [3, 4];
							case 2: return [4, getWebFontCSS(clonedNode, options)];
							case 3:
								_b = _c.sent();
								_c.label = 4;
							case 4:
								_a = _b;
								_c.label = 5;
							case 5:
								cssText = _a;
								if (cssText) {
									styleNode = document.createElement("style");
									sytleContent = document.createTextNode(cssText);
									styleNode.appendChild(sytleContent);
									if (clonedNode.firstChild) clonedNode.insertBefore(styleNode, clonedNode.firstChild);
									else clonedNode.appendChild(styleNode);
								}
								return [2];
						}
					});
				});
			}
			exports.embedWebFonts = embedWebFonts;
		}));
		//#endregion
		//#region src/client/filename.ts
		var import_lib = (/* @__PURE__ */ __commonJSMin(((exports) => {
			var __awaiter = exports && exports.__awaiter || function(thisArg, _arguments, P, generator) {
				function adopt(value) {
					return value instanceof P ? value : new P(function(resolve) {
						resolve(value);
					});
				}
				return new (P || (P = Promise))(function(resolve, reject) {
					function fulfilled(value) {
						try {
							step(generator.next(value));
						} catch (e) {
							reject(e);
						}
					}
					function rejected(value) {
						try {
							step(generator["throw"](value));
						} catch (e) {
							reject(e);
						}
					}
					function step(result) {
						result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
					}
					step((generator = generator.apply(thisArg, _arguments || [])).next());
				});
			};
			var __generator = exports && exports.__generator || function(thisArg, body) {
				var _ = {
					label: 0,
					sent: function() {
						if (t[0] & 1) throw t[1];
						return t[1];
					},
					trys: [],
					ops: []
				}, f, y, t, g;
				return g = {
					next: verb(0),
					"throw": verb(1),
					"return": verb(2)
				}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
					return this;
				}), g;
				function verb(n) {
					return function(v) {
						return step([n, v]);
					};
				}
				function step(op) {
					if (f) throw new TypeError("Generator is already executing.");
					while (g && (g = 0, op[0] && (_ = 0)), _) try {
						if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
						if (y = 0, t) op = [op[0] & 2, t.value];
						switch (op[0]) {
							case 0:
							case 1:
								t = op;
								break;
							case 4:
								_.label++;
								return {
									value: op[1],
									done: false
								};
							case 5:
								_.label++;
								y = op[1];
								op = [0];
								continue;
							case 7:
								op = _.ops.pop();
								_.trys.pop();
								continue;
							default:
								if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
									_ = 0;
									continue;
								}
								if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
									_.label = op[1];
									break;
								}
								if (op[0] === 6 && _.label < t[1]) {
									_.label = t[1];
									t = op;
									break;
								}
								if (t && _.label < t[2]) {
									_.label = t[2];
									_.ops.push(op);
									break;
								}
								if (t[2]) _.ops.pop();
								_.trys.pop();
								continue;
						}
						op = body.call(thisArg, _);
					} catch (e) {
						op = [6, e];
						y = 0;
					} finally {
						f = t = 0;
					}
					if (op[0] & 5) throw op[1];
					return {
						value: op[0] ? op[1] : void 0,
						done: true
					};
				}
			};
			Object.defineProperty(exports, "__esModule", { value: true });
			exports.getFontEmbedCSS = exports.toBlob = exports.toJpeg = exports.toPng = exports.toPixelData = exports.toCanvas = exports.toSvg = void 0;
			var clone_node_1 = require_clone_node();
			var embed_images_1 = require_embed_images();
			var apply_style_1 = require_apply_style();
			var embed_webfonts_1 = require_embed_webfonts();
			var util_1 = require_util();
			function toSvg(node, options) {
				if (options === void 0) options = {};
				return __awaiter(this, void 0, void 0, function() {
					var _a, width, height, clonedNode, datauri;
					return __generator(this, function(_b) {
						switch (_b.label) {
							case 0:
								_a = (0, util_1.getImageSize)(node, options), width = _a.width, height = _a.height;
								return [4, (0, clone_node_1.cloneNode)(node, options, true)];
							case 1:
								clonedNode = _b.sent();
								return [4, (0, embed_webfonts_1.embedWebFonts)(clonedNode, options)];
							case 2:
								_b.sent();
								return [4, (0, embed_images_1.embedImages)(clonedNode, options)];
							case 3:
								_b.sent();
								(0, apply_style_1.applyStyle)(clonedNode, options);
								return [4, (0, util_1.nodeToDataURL)(clonedNode, width, height)];
							case 4:
								datauri = _b.sent();
								return [2, datauri];
						}
					});
				});
			}
			exports.toSvg = toSvg;
			function toCanvas(node, options) {
				if (options === void 0) options = {};
				return __awaiter(this, void 0, void 0, function() {
					var _a, width, height, svg, img, canvas, context, ratio, canvasWidth, canvasHeight;
					return __generator(this, function(_b) {
						switch (_b.label) {
							case 0:
								_a = (0, util_1.getImageSize)(node, options), width = _a.width, height = _a.height;
								return [4, toSvg(node, options)];
							case 1:
								svg = _b.sent();
								return [4, (0, util_1.createImage)(svg)];
							case 2:
								img = _b.sent();
								canvas = document.createElement("canvas");
								context = canvas.getContext("2d");
								ratio = options.pixelRatio || (0, util_1.getPixelRatio)();
								canvasWidth = options.canvasWidth || width;
								canvasHeight = options.canvasHeight || height;
								canvas.width = canvasWidth * ratio;
								canvas.height = canvasHeight * ratio;
								if (!options.skipAutoScale) (0, util_1.checkCanvasDimensions)(canvas);
								canvas.style.width = "".concat(canvasWidth);
								canvas.style.height = "".concat(canvasHeight);
								if (options.backgroundColor) {
									context.fillStyle = options.backgroundColor;
									context.fillRect(0, 0, canvas.width, canvas.height);
								}
								context.drawImage(img, 0, 0, canvas.width, canvas.height);
								return [2, canvas];
						}
					});
				});
			}
			exports.toCanvas = toCanvas;
			function toPixelData(node, options) {
				if (options === void 0) options = {};
				return __awaiter(this, void 0, void 0, function() {
					var _a, width, height, canvas, ctx;
					return __generator(this, function(_b) {
						switch (_b.label) {
							case 0:
								_a = (0, util_1.getImageSize)(node, options), width = _a.width, height = _a.height;
								return [4, toCanvas(node, options)];
							case 1:
								canvas = _b.sent();
								ctx = canvas.getContext("2d");
								return [2, ctx.getImageData(0, 0, width, height).data];
						}
					});
				});
			}
			exports.toPixelData = toPixelData;
			function toPng(node, options) {
				if (options === void 0) options = {};
				return __awaiter(this, void 0, void 0, function() {
					var canvas;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0: return [4, toCanvas(node, options)];
							case 1:
								canvas = _a.sent();
								return [2, canvas.toDataURL()];
						}
					});
				});
			}
			exports.toPng = toPng;
			function toJpeg(node, options) {
				if (options === void 0) options = {};
				return __awaiter(this, void 0, void 0, function() {
					var canvas;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0: return [4, toCanvas(node, options)];
							case 1:
								canvas = _a.sent();
								return [2, canvas.toDataURL("image/jpeg", options.quality || 1)];
						}
					});
				});
			}
			exports.toJpeg = toJpeg;
			function toBlob(node, options) {
				if (options === void 0) options = {};
				return __awaiter(this, void 0, void 0, function() {
					var canvas, blob;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0: return [4, toCanvas(node, options)];
							case 1:
								canvas = _a.sent();
								return [4, (0, util_1.canvasToBlob)(canvas)];
							case 2:
								blob = _a.sent();
								return [2, blob];
						}
					});
				});
			}
			exports.toBlob = toBlob;
			function getFontEmbedCSS(node, options) {
				if (options === void 0) options = {};
				return __awaiter(this, void 0, void 0, function() {
					return __generator(this, function(_a) {
						return [2, (0, embed_webfonts_1.getWebFontCSS)(node, options)];
					});
				});
			}
			exports.getFontEmbedCSS = getFontEmbedCSS;
		})))();
		/** 清理跨平台文件名，并为缺少标题的会话生成时间兜底。 */
		function createDownloadFilename(extension, title, page, now = /* @__PURE__ */ new Date()) {
			const clean = (title ?? "").normalize("NFC").replace(/[<>:"/\\|?*\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim().replace(/^[. ]+|[. ]+$/g, "");
			let safe = "";
			let bytes = 0;
			for (const character of clean) {
				const size = new TextEncoder().encode(character).length;
				if (bytes + size > 180) break;
				safe += character;
				bytes += size;
			}
			safe = safe.replace(/[. ]+$/g, "");
			const pad = (value) => String(value).padStart(2, "0");
			const fallback = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
			return `dsh-${safe || fallback}${page === void 0 ? "" : `-${pad(page)}`}.${extension}`;
		}
		//#endregion
		//#region src/client/zip.ts
		const CRC_TABLE = Uint32Array.from({ length: 256 }, (_, value) => {
			for (let bit = 0; bit < 8; bit++) value = value >>> 1 ^ (value & 1 ? 3988292384 : 0);
			return value >>> 0;
		});
		/** 分块校验原图，避免同时读取所有分页到内存。 */
		async function crc32(blob, signal) {
			let crc = 4294967295;
			for (let offset = 0; offset < blob.size; offset += 1048576) {
				signal?.throwIfAborted();
				const bytes = new Uint8Array(await blob.slice(offset, offset + 1048576).arrayBuffer());
				for (const byte of bytes) crc = crc >>> 8 ^ CRC_TABLE[(crc ^ byte) & 255];
			}
			signal?.throwIfAborted();
			return (crc ^ 4294967295) >>> 0;
		}
		/** 以 ZIP Store 保存已压缩的 PNG，保留原始字节、UTF-8 文件名和页序。 */
		async function createPagesZip(pages, title, now = /* @__PURE__ */ new Date(), signal) {
			if (!pages.length || pages.length > 1e4 || pages.reduce((sum, page) => sum + page.size, 0) > 536870912) throw new Error("Archive exceeds export budget");
			const local = [];
			const central = [];
			const date = Math.min(2107, Math.max(1980, now.getFullYear())) - 1980 << 9 | now.getMonth() + 1 << 5 | now.getDate();
			const time = now.getHours() << 11 | now.getMinutes() << 5 | now.getSeconds() >> 1;
			let offset = 0;
			let directorySize = 0;
			for (const [index, page] of pages.entries()) {
				const name = new TextEncoder().encode(createDownloadFilename("png", title, index + 1, now));
				const crc = await crc32(page, signal);
				const header = new Uint8Array(30 + name.length);
				const view = new DataView(header.buffer);
				view.setUint32(0, 67324752, true);
				view.setUint16(4, 20, true);
				view.setUint16(6, 2048, true);
				view.setUint16(10, time, true);
				view.setUint16(12, date, true);
				view.setUint32(14, crc, true);
				view.setUint32(18, page.size, true);
				view.setUint32(22, page.size, true);
				view.setUint16(26, name.length, true);
				header.set(name, 30);
				const entry = new Uint8Array(46 + name.length);
				const entryView = new DataView(entry.buffer);
				entryView.setUint32(0, 33639248, true);
				entryView.setUint16(4, 20, true);
				entry.set(header.subarray(4, 30), 6);
				entryView.setUint32(42, offset, true);
				entry.set(name, 46);
				local.push(header, page);
				central.push(entry);
				offset += header.length + page.size;
				directorySize += entry.length;
			}
			signal?.throwIfAborted();
			const end = /* @__PURE__ */ new Uint8Array(22);
			const view = new DataView(end.buffer);
			view.setUint32(0, 101010256, true);
			view.setUint16(8, pages.length, true);
			view.setUint16(10, pages.length, true);
			view.setUint32(12, directorySize, true);
			view.setUint32(16, offset, true);
			return new Blob([
				...local,
				...central,
				end
			], { type: "application/zip" });
		}
		//#endregion
		//#region src/client/pagination.ts
		const PAGE_HEIGHT = 4096;
		const SHORT_PAGE_HEIGHT = 1024;
		/** 只在已知的问答边界分组，省略标记随下一轮一起移动。 */
		function collectTurnGroups(card, footer) {
			const groups = [];
			let previousTurn;
			let pending = [];
			for (const child of Array.from(card.children)) {
				if (child === footer) continue;
				if (child.hasAttribute("data-dsh-share-omission")) {
					pending.push(child);
					continue;
				}
				const turn = child.dataset.dshShareTurn;
				if (turn === void 0 || !child.hasAttribute("data-dsh-share-message-group")) return [];
				if (turn !== previousTurn) groups.push([]);
				groups.at(-1).push(...pending, child);
				pending = [];
				previousTurn = turn;
			}
			return pending.length ? [] : groups;
		}
		/** 新页首组不显示组间分隔线；真正的内容省略标记仍保留。 */
		function resetPageStart(group) {
			const first = group[0];
			if (!first.hasAttribute("data-dsh-share-message-group")) return;
			Object.assign(first.style, {
				borderTop: "0",
				marginTop: "0",
				paddingTop: "0"
			});
		}
		/** 以完整问答顺序分页；孤立短组合并相邻页，超高内容不裁切。 */
		async function createSharePages(element) {
			const copy = element.cloneNode(true);
			copy.style.margin = "0";
			element.after(copy);
			const temporary = [copy];
			const dispose = () => temporary.forEach((page) => page.remove());
			try {
				await Promise.all([element.ownerDocument.fonts?.ready, ...Array.from(copy.querySelectorAll("img"), (image) => {
					image.setAttribute("loading", "eager");
					return image.decode?.().catch(() => {});
				})]);
				const footer = copy.querySelector(":scope > footer");
				if (!copy.hasAttribute("data-dsh-share-card") || !footer || Math.ceil(copy.getBoundingClientRect().height) <= PAGE_HEIGHT) return {
					elements: [copy],
					dispose
				};
				const groups = collectTurnGroups(copy, footer);
				if (groups.length < 2) return {
					elements: [copy],
					dispose
				};
				const starts = new Map(groups.map((group) => [group[0], group[0].getAttribute("style")]));
				const pages = [];
				const newPage = () => {
					const element = copy.cloneNode(false);
					element.append(footer.cloneNode(true));
					temporary.at(-1).after(element);
					temporary.push(element);
					const page = {
						element,
						groups: []
					};
					pages.push(page);
					return page;
				};
				let page = newPage();
				for (const group of groups) {
					if (page.groups.length && page.element.getBoundingClientRect().height >= PAGE_HEIGHT) page = newPage();
					if (!page.groups.length) resetPageStart(group);
					page.element.lastElementChild.before(...group);
					page.groups.push(group);
				}
				for (let index = 0; index < pages.length && pages.length > 1; index++) {
					const current = pages[index];
					if (current.groups.length !== 1 || current.element.getBoundingClientRect().height >= SHORT_PAGE_HEIGHT) continue;
					const targetIndex = Math.min(index, pages.length - 2);
					const target = pages[targetIndex];
					const following = pages[targetIndex + 1];
					const first = following.groups[0][0];
					const style = starts.get(first);
					if (style == null) first.removeAttribute("style");
					else first.setAttribute("style", style);
					target.element.lastElementChild.before(...following.groups.flat());
					target.groups.push(...following.groups);
					following.element.remove();
					pages.splice(targetIndex + 1, 1);
				}
				return {
					elements: pages.map((page) => page.element),
					dispose
				};
			} catch (error) {
				dispose();
				throw error;
			}
		}
		//#endregion
		//#region src/client/preview-dialog.ts
		const TRANSPARENT_IMAGE_PLACEHOLDER = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
		const MAX_IMAGE_SIDE = 32767;
		const MAX_IMAGE_AREA = 33554432;
		const IMAGE_PIXEL_RATIOS = [
			2,
			1,
			.5
		];
		/**
		* Keep per-node inline styles bounded while preserving the visual properties
		* used by the share card. html-to-image otherwise inlines all ~1,000 computed
		* properties on every cloned node.
		*/
		const SHARE_IMAGE_STYLE_PROPERTIES = [
			"display",
			"box-sizing",
			"width",
			"height",
			"max-width",
			"margin",
			"padding",
			"position",
			"inset-block",
			"inset-inline",
			"overflow",
			"object-fit",
			"table-layout",
			"gap",
			"flex-flow",
			"place-content",
			"place-items",
			"border",
			"border-block",
			"border-block-start",
			"border-block-end",
			"border-inline",
			"border-left",
			"border-collapse",
			"border-radius",
			"box-shadow",
			"corner-shape",
			"background-color",
			"color",
			"color-scheme",
			"opacity",
			"fill",
			"stroke",
			"font",
			"font-size",
			"letter-spacing",
			"text-align",
			"vertical-align",
			"white-space",
			"word-break",
			"overflow-wrap",
			"text-overflow",
			"text-autospace",
			"-webkit-font-smoothing",
			"list-style"
		];
		async function renderShareImage(element) {
			const options = {
				backgroundColor: shareExportBackground(element),
				imagePlaceholder: TRANSPARENT_IMAGE_PLACEHOLDER,
				skipFonts: true,
				skipAutoScale: true,
				includeStyleProperties: [...SHARE_IMAGE_STYLE_PROPERTIES]
			};
			const cards = await createSharePages(element);
			const images = [];
			try {
				for (const card of cards.elements) {
					const rect = card.getBoundingClientRect();
					const width = Math.ceil(rect.width);
					const height = Math.ceil(rect.height);
					let blob = null;
					let cause;
					for (const pixelRatio of IMAGE_PIXEL_RATIOS) {
						const imageWidth = Math.floor(width * pixelRatio);
						const imageHeight = Math.floor(height * pixelRatio);
						if (!Number.isFinite(imageWidth) || !Number.isFinite(imageHeight) || imageWidth < 1 || imageHeight < 1 || imageWidth > MAX_IMAGE_SIDE || imageHeight > MAX_IMAGE_SIDE || imageWidth * imageHeight > MAX_IMAGE_AREA) continue;
						try {
							blob = await (0, import_lib.toBlob)(card, {
								...options,
								width,
								height,
								pixelRatio
							});
							if (blob?.size) break;
						} catch (error) {
							cause = error;
						}
					}
					if (!blob?.size) throw new Error("Could not render a complete image within the export budget", { cause });
					images.push(blob);
				}
				return images.length === 1 ? images[0] : images;
			} finally {
				cards.dispose();
			}
		}
		function downloadMarkdownFile(document, markdown, title) {
			if (!markdown) return;
			const objectUrl = URL.createObjectURL(new Blob([markdown], { type: "text/markdown;charset=utf-8" }));
			const anchor = document.createElement("a");
			anchor.href = objectUrl;
			anchor.download = createDownloadFilename("md", title);
			anchor.click();
			document.defaultView?.setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
		}
		/** 下载独立HTML文档，给宿主留出读取Blob的时间。 */
		function downloadHtmlFile(document, html, title) {
			const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = createDownloadFilename("html", title);
			anchor.click();
			document.defaultView?.setTimeout(() => URL.revokeObjectURL(url), 6e4);
		}
		var PreviewDialog = class {
			document;
			options;
			element;
			title;
			image;
			message;
			status;
			copyButton;
			downloadButton;
			downloadAllButton;
			directSingleTurnInput;
			hideProcessInput;
			agentOnlyInput;
			choiceButtons;
			storage;
			currentSettings;
			currentDirectSingleTurn;
			blob;
			objectUrl;
			pages = [];
			pageUrls = [];
			pageIndex = 0;
			archiveJob;
			pager;
			previousPage;
			nextPage;
			pageLabel;
			constructor(document, options) {
				this.document = document;
				this.options = options;
				const strings = t(options.getLocale());
				let storage;
				try {
					storage = document.defaultView?.localStorage;
				} catch {
					storage = void 0;
				}
				this.storage = storage;
				this.currentSettings = loadShareSettings(storage);
				this.currentDirectSingleTurn = loadDirectSingleTurn(storage);
				const dialog = document.createElement("dialog");
				dialog.dataset.dshShareDialog = "";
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
      </div>`;
				this.element = dialog;
				this.title = dialog.querySelector("[data-dsh-share-title]");
				this.image = dialog.querySelector("[data-dsh-share-preview]");
				this.message = dialog.querySelector("[data-dsh-share-message]");
				this.status = dialog.querySelector("[data-dsh-share-status]");
				this.pager = dialog.querySelector("[data-dsh-share-pages]");
				this.previousPage = dialog.querySelector("[data-dsh-share-prev]");
				this.nextPage = dialog.querySelector("[data-dsh-share-next]");
				this.pageLabel = dialog.querySelector("[data-dsh-share-page-label]");
				this.previousPage.addEventListener("click", () => this.selectPage(this.pageIndex - 1));
				this.nextPage.addEventListener("click", () => this.selectPage(this.pageIndex + 1));
				this.copyButton = dialog.querySelector("[data-dsh-share-copy]");
				this.downloadButton = dialog.querySelector("[data-dsh-share-download]");
				this.downloadAllButton = dialog.querySelector("[data-dsh-share-download-all]");
				this.directSingleTurnInput = dialog.querySelector("[data-dsh-share-direct-single-turn]");
				this.hideProcessInput = dialog.querySelector("[data-dsh-share-hide-process]");
				this.agentOnlyInput = dialog.querySelector("[data-dsh-share-agent-only]");
				const widthGroup = dialog.querySelector("[data-dsh-share-width]");
				const fontSizeGroup = dialog.querySelector("[data-dsh-share-font-size]");
				const widthChoices = [
					["phone", strings.phone],
					["tablet", strings.tablet],
					["desktop", strings.desktop]
				];
				const fontSizeChoices = [
					["normal", strings.normal],
					["large", strings.large],
					["xlarge", strings.xlarge]
				];
				for (const [value, label] of widthChoices) widthGroup.append(this.createChoice("width", value, label));
				for (const [value, label] of fontSizeChoices) fontSizeGroup.append(this.createChoice("font-size", value, label));
				this.choiceButtons = Array.from(dialog.querySelectorAll("[data-dsh-share-choice]"));
				const close = dialog.querySelector("[data-dsh-share-close]");
				const widthLabel = dialog.querySelector("[data-dsh-share-width-label]");
				const fontSizeLabel = dialog.querySelector("[data-dsh-share-font-size-label]");
				const directSingleTurnLabel = dialog.querySelector("[data-dsh-share-direct-single-turn-label]");
				const hideProcessLabel = dialog.querySelector("[data-dsh-share-hide-process-label]");
				const agentOnlyLabel = dialog.querySelector("[data-dsh-share-agent-only-label]");
				this.title.textContent = strings.title;
				widthLabel.textContent = strings.width;
				fontSizeLabel.textContent = strings.fontSize;
				directSingleTurnLabel.textContent = strings.directSingleTurn;
				hideProcessLabel.textContent = strings.hideProcess;
				agentOnlyLabel.textContent = strings.agentOnly;
				widthGroup.ariaLabel = strings.width;
				fontSizeGroup.ariaLabel = strings.fontSize;
				close.textContent = "×";
				close.title = strings.close;
				close.ariaLabel = strings.close;
				this.copyButton.textContent = strings.copy;
				this.downloadButton.textContent = strings.download;
				this.downloadAllButton.textContent = strings.downloadAll;
				this.downloadAllButton.title = strings.downloadAllHint;
				close.addEventListener("click", () => this.close());
				dialog.addEventListener("click", (event) => {
					if (event.target === dialog) this.close();
				});
				dialog.addEventListener("close", () => {
					this.clearResult();
					this.options.onDismiss();
				});
				this.copyButton.addEventListener("click", () => void this.copy());
				this.downloadButton.addEventListener("click", () => this.download());
				this.downloadAllButton.addEventListener("click", () => void this.downloadAll());
				this.directSingleTurnInput.addEventListener("change", () => {
					this.currentDirectSingleTurn = this.directSingleTurnInput.checked;
					saveDirectSingleTurn(this.storage, this.currentDirectSingleTurn);
					this.updateControlState();
				});
				this.hideProcessInput.addEventListener("change", () => this.setContentOptions({ hideProcess: this.hideProcessInput.checked }));
				this.agentOnlyInput.addEventListener("change", () => this.setContentOptions({ agentOnly: this.agentOnlyInput.checked }));
				this.updateControlState();
				document.body.append(dialog);
			}
			get settings() {
				return { ...this.currentSettings };
			}
			/** 两处内容开关共用同一设置；切换范围时立即丢弃旧图片，避免误导出。 */
			setContentOptions(options) {
				const next = {
					...this.currentSettings,
					...options
				};
				if (next.hideProcess === this.currentSettings.hideProcess && next.agentOnly === this.currentSettings.agentOnly) return;
				this.clearImageResult();
				this.currentSettings = next;
				saveShareSettings(this.storage, next);
				this.updateControlState();
				this.options.onSettingsChange(this.settings);
			}
			get directSingleTurn() {
				return this.currentDirectSingleTurn;
			}
			/** 弹窗会跨语言切换复用；每次显示前都从 DSH 官方 locale 刷新静态文案。 */
			updateCopy() {
				const strings = t(this.options.getLocale());
				const widthGroup = this.element.querySelector("[data-dsh-share-width]");
				const fontSizeGroup = this.element.querySelector("[data-dsh-share-font-size]");
				const close = this.element.querySelector("[data-dsh-share-close]");
				const labels = {
					phone: strings.phone,
					tablet: strings.tablet,
					desktop: strings.desktop,
					normal: strings.normal,
					large: strings.large,
					xlarge: strings.xlarge
				};
				const widthLabel = this.element.querySelector("[data-dsh-share-width-label]");
				const fontSizeLabel = this.element.querySelector("[data-dsh-share-font-size-label]");
				const directSingleTurnLabel = this.element.querySelector("[data-dsh-share-direct-single-turn-label]");
				const hideProcessLabel = this.element.querySelector("[data-dsh-share-hide-process-label]");
				const agentOnlyLabel = this.element.querySelector("[data-dsh-share-agent-only-label]");
				if (widthLabel) widthLabel.textContent = strings.width;
				if (fontSizeLabel) fontSizeLabel.textContent = strings.fontSize;
				if (directSingleTurnLabel) directSingleTurnLabel.textContent = strings.directSingleTurn;
				if (hideProcessLabel) hideProcessLabel.textContent = strings.hideProcess;
				if (agentOnlyLabel) agentOnlyLabel.textContent = strings.agentOnly;
				if (widthGroup) widthGroup.ariaLabel = strings.width;
				if (fontSizeGroup) fontSizeGroup.ariaLabel = strings.fontSize;
				if (close) {
					close.title = strings.close;
					close.ariaLabel = strings.close;
				}
				for (const button of this.choiceButtons) button.textContent = labels[button.dataset.value ?? ""] ?? button.textContent;
				this.copyButton.textContent = strings.copy;
				this.downloadButton.textContent = strings.download;
				this.downloadAllButton.textContent = strings.downloadAll;
				this.downloadAllButton.title = strings.downloadAllHint;
				if (this.pages.length) this.selectPage(this.pageIndex);
				return strings;
			}
			showLoading(turnCount, preservePreview = false, selectionExport = false) {
				this.cancelArchive();
				const strings = this.updateCopy();
				const canPreserve = preservePreview && this.blob !== void 0 && this.objectUrl !== void 0;
				this.title.textContent = selectionExport ? strings.selectedTitle(turnCount) : strings.title;
				this.element.ariaBusy = "true";
				this.copyButton.disabled = true;
				this.downloadButton.disabled = true;
				this.downloadAllButton.disabled = true;
				if (canPreserve) {
					this.message.hidden = true;
					this.image.hidden = false;
					this.status.textContent = strings.updating;
					this.open();
					return;
				}
				this.clearImageResult();
				this.message.hidden = false;
				this.message.textContent = strings.loading;
				this.image.hidden = true;
				this.status.textContent = "";
				this.open();
			}
			/** 设置连续变化时先保留当前预览，只更新轻量状态；图片稍后统一重算。 */
			showPendingUpdate() {
				this.cancelArchive();
				const strings = this.updateCopy();
				const canPreserve = this.blob !== void 0 && this.objectUrl !== void 0;
				this.element.ariaBusy = "true";
				this.copyButton.disabled = true;
				this.downloadButton.disabled = true;
				this.downloadAllButton.disabled = true;
				if (canPreserve) {
					this.message.hidden = true;
					this.image.hidden = false;
					this.status.textContent = strings.updating;
				} else {
					this.message.hidden = false;
					this.message.textContent = strings.loading;
					this.image.hidden = true;
					this.status.textContent = "";
				}
				this.open();
			}
			/** 先在独立 img 中完成解码，再原位替换当前预览，避免出现空白帧。 */
			async showResult(result, isCurrent = () => true) {
				const pages = Array.isArray(result) ? result : [result];
				if (!pages.length) throw new Error("No image pages");
				const urls = [];
				try {
					for (const blob of pages) {
						const nextObjectUrl = URL.createObjectURL(blob);
						urls.push(nextObjectUrl);
						const preloader = this.document.createElement("img");
						preloader.src = nextObjectUrl;
						if (typeof preloader.decode === "function") await preloader.decode();
						else await this.waitForImage(preloader);
					}
					if (!isCurrent()) {
						urls.forEach((url) => URL.revokeObjectURL(url));
						return false;
					}
				} catch (error) {
					urls.forEach((url) => URL.revokeObjectURL(url));
					throw error;
				}
				this.cancelArchive();
				const previousUrls = this.pageUrls;
				this.pages = pages;
				this.pageUrls = urls;
				this.selectPage(0);
				this.image.style.width = `${WIDTH_PRESETS[this.currentSettings.width]}px`;
				this.image.hidden = false;
				this.message.hidden = true;
				this.status.textContent = "";
				this.element.ariaBusy = "false";
				this.copyButton.disabled = false;
				this.downloadButton.disabled = false;
				this.downloadAllButton.disabled = false;
				await this.nextFrame();
				previousUrls.forEach((url) => URL.revokeObjectURL(url));
				return true;
			}
			selectPage(index) {
				if (index < 0 || index >= this.pages.length) return;
				this.pageIndex = index;
				this.blob = this.pages[index];
				this.objectUrl = this.pageUrls[index];
				this.image.src = this.objectUrl;
				this.status.textContent = "";
				const strings = t(this.options.getLocale());
				this.pager.hidden = this.pages.length <= 1;
				this.downloadAllButton.hidden = this.pages.length <= 1;
				this.previousPage.textContent = strings.previousPage;
				this.nextPage.textContent = strings.nextPage;
				this.previousPage.disabled = index === 0;
				this.nextPage.disabled = index === this.pages.length - 1;
				this.pageLabel.textContent = strings.pageNumber(index + 1, this.pages.length);
				this.copyButton.textContent = this.pages.length > 1 ? strings.copyPage : strings.copy;
				this.downloadButton.textContent = this.pages.length > 1 ? strings.downloadPage : strings.download;
			}
			showError(preservePreview = false, message) {
				const strings = t(this.options.getLocale());
				const canPreserve = preservePreview && this.blob !== void 0 && this.objectUrl !== void 0;
				this.element.ariaBusy = "false";
				if (canPreserve) {
					this.message.hidden = true;
					this.image.hidden = false;
					this.status.textContent = strings.updateFailed;
					this.copyButton.disabled = false;
					this.downloadButton.disabled = false;
					this.downloadAllButton.disabled = false;
					this.open();
					return;
				}
				this.clearImageResult();
				this.message.hidden = false;
				this.message.textContent = message ?? strings.renderFailed;
				this.image.hidden = true;
				this.copyButton.disabled = true;
				this.downloadButton.disabled = true;
				this.downloadAllButton.disabled = true;
				this.open();
			}
			waitForImage(image) {
				return new Promise((resolve, reject) => {
					image.addEventListener("load", () => resolve(), { once: true });
					image.addEventListener("error", () => reject(/* @__PURE__ */ new Error("Failed to decode preview image")), { once: true });
				});
			}
			nextFrame() {
				const requestFrame = this.document.defaultView?.requestAnimationFrame;
				if (!requestFrame) return Promise.resolve();
				return new Promise((resolve) => requestFrame(() => resolve()));
			}
			destroy() {
				this.clearResult();
				this.element.remove();
			}
			open() {
				if (this.element.open) return;
				if (typeof this.element.showModal === "function") this.element.showModal();
				else this.element.setAttribute("open", "");
			}
			close() {
				if (typeof this.element.close === "function") this.element.close();
				else {
					this.element.removeAttribute("open");
					this.clearResult();
					this.options.onDismiss();
				}
			}
			createChoice(kind, value, label) {
				const button = this.document.createElement("button");
				button.type = "button";
				button.className = "dsh-share-dialog__choice";
				button.dataset.dshShareChoice = kind;
				button.dataset.value = value;
				button.textContent = label;
				button.addEventListener("click", () => {
					const next = kind === "width" ? {
						...this.currentSettings,
						width: value
					} : {
						...this.currentSettings,
						fontSize: value
					};
					if (next.width === this.currentSettings.width && next.fontSize === this.currentSettings.fontSize) return;
					this.currentSettings = next;
					saveShareSettings(this.storage, next);
					this.updateControlState();
					this.options.onSettingsChange(this.settings);
				});
				return button;
			}
			updateControlState() {
				for (const button of this.choiceButtons) {
					const selected = button.dataset.dshShareChoice === "width" ? button.dataset.value === this.currentSettings.width : button.dataset.value === this.currentSettings.fontSize;
					button.setAttribute("aria-pressed", String(selected));
				}
				this.directSingleTurnInput.checked = this.currentDirectSingleTurn;
				this.hideProcessInput.checked = this.currentSettings.hideProcess;
				this.agentOnlyInput.checked = !!this.currentSettings.agentOnly;
			}
			clearResult() {
				this.clearImageResult();
			}
			clearImageResult() {
				this.cancelArchive();
				this.blob = void 0;
				this.pageUrls.forEach((url) => URL.revokeObjectURL(url));
				this.pageUrls = [];
				this.pages = [];
				this.pager.hidden = true;
				this.downloadAllButton.hidden = true;
				this.downloadAllButton.disabled = true;
				this.objectUrl = void 0;
				this.image.removeAttribute("src");
				this.status.textContent = "";
				this.element.ariaBusy = "false";
			}
			async copy() {
				if (!this.blob) return;
				const strings = t(this.options.getLocale());
				const clipboard = this.document.defaultView?.navigator.clipboard;
				const ClipboardItemConstructor = this.document.defaultView?.ClipboardItem;
				if (!clipboard?.write || !ClipboardItemConstructor) {
					this.status.textContent = strings.copyUnsupported;
					return;
				}
				try {
					await clipboard.write([new ClipboardItemConstructor({ "image/png": this.blob })]);
					this.status.textContent = strings.copied;
				} catch (error) {
					console.warn("[dsh-share] Failed to copy image", error);
					this.status.textContent = strings.copyFailed;
				}
			}
			download() {
				if (!this.objectUrl) return;
				const anchor = this.document.createElement("a");
				anchor.href = this.objectUrl;
				anchor.download = createDownloadFilename("png", this.options.getConversationTitle?.(), this.pages.length > 1 ? this.pageIndex + 1 : void 0);
				anchor.click();
			}
			cancelArchive() {
				this.archiveJob?.abort();
				this.archiveJob = void 0;
			}
			/** 一次保存全部分页，避免多次自动下载被宿主丢弃。 */
			async downloadAll() {
				if (this.downloadAllButton.disabled || this.pages.length < 2 || this.archiveJob) return;
				const job = new AbortController();
				this.archiveJob = job;
				const pages = [...this.pages];
				const title = this.options.getConversationTitle?.();
				const now = /* @__PURE__ */ new Date();
				this.downloadAllButton.disabled = true;
				this.status.textContent = t(this.options.getLocale()).zipCreating;
				try {
					const blob = await createPagesZip(pages, title, now, job.signal);
					if (job.signal.aborted || !this.element.isConnected) return;
					const url = URL.createObjectURL(blob);
					const anchor = this.document.createElement("a");
					anchor.href = url;
					anchor.download = createDownloadFilename("zip", title, void 0, now);
					try {
						anchor.click();
					} finally {
						this.document.defaultView?.setTimeout(() => URL.revokeObjectURL(url), 6e4);
					}
					this.status.textContent = "";
				} catch {
					if (!job.signal.aborted) this.status.textContent = t(this.options.getLocale()).zipFailed;
				} finally {
					if (this.archiveJob === job) {
						this.archiveJob = void 0;
						this.downloadAllButton.disabled = this.pages.length < 2 || this.element.ariaBusy === "true";
					}
				}
			}
		};
		//#endregion
		//#region src/client/styles.ts
		const STYLE_ID = "dsh-share-style";
		const STYLE_TEXT = `
/* Match the chat surface and keep translucent themes backed by an opaque color. */
[data-dsh-share-selection-footer],
[data-dsh-share-dialog] {
  --dsh-share-panel-base: #fff;
  background-color: var(--dsh-share-panel-base);
  background-image: linear-gradient(
    var(--dsw-alias-bg-base, transparent),
    var(--dsw-alias-bg-base, transparent)
  );
}
body[data-ds-dark-theme] [data-dsh-share-selection-footer],
body[data-ds-dark-theme] [data-dsh-share-dialog] {
  --dsh-share-panel-base: #151517;
}
[data-dsh-share-button] {
  align-items: center;
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  color: var(--dsw-alias-label-tertiary, currentColor);
  cursor: pointer;
  display: inline-flex;
  height: calc(28px + var(--dsh-content-font-delta, 0px));
  justify-content: center;
  margin: 0;
  padding: 6px;
  width: calc(28px + var(--dsh-content-font-delta, 0px));
}
[data-dsh-share-button] svg {
  width: calc(15px + var(--dsh-content-font-delta, 0px));
  height: calc(15px + var(--dsh-content-font-delta, 0px));
}
[data-clock="end"] [data-dsh-share-button] svg {
  width: calc(17px + var(--dsh-content-font-delta, 0px));
  height: calc(17px + var(--dsh-content-font-delta, 0px));
}
/* 官方 slot 固定在分支按钮前；只调整 flex 视觉顺序，不移动 React 管理的 DOM。 */
[data-dsh-share-button] { order: 1; }
div:has([data-dsh-share-button]) > span { order: 2; }
[data-dsh-share-button]:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .12));
  color: var(--dsw-alias-label-secondary, currentColor);
  opacity: 1;
}
[data-dsh-share-button]:disabled { cursor: wait; opacity: .38; }
[data-dsh-share-conversation] {
  align-items: center;
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  color: var(--dsw-alias-label-secondary, currentColor);
  cursor: pointer;
  display: inline-flex;
  height: 34px;
  justify-content: center;
  padding: 0;
  width: 34px;
}
[data-dsh-share-conversation]:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .12)); }

/* DeepSeek 官网式选择模式：一轮问答作为一组，常规操作和输入区让位给底栏。 */
[data-conversation-scroll][data-dsh-share-selection] [data-composer-seat],
[data-conversation-scroll][data-dsh-share-selection] [data-chat-flow-kind="turn-tail"] {
  pointer-events: none !important;
  visibility: hidden !important;
}
[data-conversation-scroll][data-dsh-share-selection]
  [data-chat-flow-kind="user"] [data-time-hover-root] > :last-child:has(button),
[data-conversation-scroll][data-dsh-share-selection]
  [data-chat-flow-kind="steering"] [data-time-hover-root] > :last-child:has(button) {
  pointer-events: none !important;
  visibility: hidden !important;
}
[data-dsh-share-select-anchor],
[data-dsh-share-select-range-root] { position: relative !important; }
[data-conversation-scroll][data-dsh-share-selection] [data-dsh-share-select-content] {
  cursor: pointer !important;
}
[data-conversation-scroll][data-dsh-share-selection]
  [data-dsh-share-select-content] > :not([data-dsh-share-select-region]),
[data-conversation-scroll][data-dsh-share-selection]
  [data-dsh-share-select-content] > :not([data-dsh-share-select-region]) * {
  cursor: pointer !important;
  pointer-events: none !important;
}
[data-dsh-share-select-region="question"] {
  height: 44px;
  margin-bottom: -44px;
  pointer-events: none;
  position: sticky;
  top: 0;
  width: 0;
  z-index: 2;
}
[data-dsh-share-select-region="answer"] {
  left: 0;
  pointer-events: none;
  position: absolute;
  right: 0;
  z-index: 2;
}
[data-dsh-share-select-sticky] {
  height: 44px;
  pointer-events: none;
  position: sticky;
  top: 0;
  width: 0;
}
[data-dsh-share-turn-select] {
  align-items: center;
  appearance: none;
  background: transparent;
  border: 0;
  cursor: pointer;
  display: inline-flex;
  height: 44px;
  justify-content: center;
  left: -42px;
  margin: 0;
  padding: 0;
  pointer-events: auto;
  position: absolute;
  top: 0;
  width: 18px;
  z-index: 2;
}
[data-dsh-share-turn-select-box],
[data-dsh-share-select-all-box] {
  align-items: center;
  border: 1.5px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, .48));
  border-radius: var(--dsw-radius-xs, 4px);
  box-sizing: border-box;
  display: inline-flex;
  height: 18px;
  justify-content: center;
  position: relative;
  width: 18px;
}
[data-dsh-share-turn-select][aria-checked="true"] [data-dsh-share-turn-select-box],
[data-dsh-share-select-all][aria-checked="true"] [data-dsh-share-select-all-box] {
  background: var(--dsw-alias-brand-primary, #4d6bfe);
  border-color: var(--dsw-alias-brand-primary, #4d6bfe);
}
[data-dsh-share-turn-select][aria-checked="true"] [data-dsh-share-turn-select-box]::after,
[data-dsh-share-select-all][aria-checked="true"] [data-dsh-share-select-all-box]::after {
  border-bottom: 1.8px solid #fff;
  border-right: 1.8px solid #fff;
  content: '';
  height: 8px;
  transform: rotate(45deg) translate(-1px, -1px);
  width: 4px;
}
[data-dsh-share-turn-select]:focus-visible [data-dsh-share-turn-select-box],
[data-dsh-share-select-all]:focus-visible [data-dsh-share-select-all-box] {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary, #4d6bfe));
  outline-offset: 2px;
}
[data-dsh-share-selection-footer] {
  align-items: center;
  border-top: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, .18));
  bottom: 0;
  box-sizing: border-box;
  container-type: inline-size;
  display: flex;
  flex: none;
  height: 66px;
  justify-content: center;
  margin-top: -66px;
  position: sticky;
  width: 100%;
  z-index: 9;
}
[data-dsh-share-selection-footer-inner] {
  align-items: center;
  display: flex;
  gap: 8px;
  max-width: 840px;
  width: min(840px, calc(100% - 64px));
}
[data-dsh-share-select-all] {
  align-items: center;
  appearance: none;
  background: transparent;
  border: 0;
  color: var(--dsw-alias-label-primary, currentColor);
  cursor: pointer;
  display: inline-flex;
  flex: none;
  font: inherit;
  font-size: 13px;
  gap: 10px;
  height: 36px;
  padding: 0 2px;
  white-space: nowrap;
}
[data-dsh-share-selection-divider] {
  background: var(--dsw-alias-border-l2, rgba(127, 127, 127, .24));
  height: 18px;
  margin: 0 8px 0 6px;
  width: 1px;
}
.dsh-share-content-menu {
  flex: 1 1 auto;
  min-width: 0;
}
[data-dsh-share-content-trigger] {
  align-items: center;
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  color: var(--dsw-alias-label-primary, currentColor);
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 14px;
  gap: 6px;
  height: 36px;
  line-height: 22px;
  max-width: 100%;
  padding: 0 6px;
  white-space: nowrap;
}
[data-dsh-share-content-trigger]:hover,
[data-dsh-share-content-trigger][aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .12));
}
[data-dsh-share-content-trigger] svg { flex: none; }
[data-dsh-share-count-short] { display: none; }
[data-dsh-share-selection-count] {
  color: var(--dsw-alias-label-secondary, currentColor);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[data-dsh-share-selection-cancel],
[data-dsh-share-selection-download],
[data-dsh-share-format-trigger],
[data-dsh-share-selection-create] {
  appearance: none;
  border-radius: var(--dsw-radius-md, 8px);
  cursor: pointer;
  font: inherit;
  font-size: 14px;
  height: 36px;
  line-height: 22px;
  padding: 6px 18px;
  white-space: nowrap;
}
[data-dsh-share-selection-cancel],
[data-dsh-share-selection-download],
[data-dsh-share-format-trigger] {
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l1, rgba(127, 127, 127, .4));
  color: var(--dsw-alias-label-primary, currentColor);
}
[data-dsh-share-selection-cancel] {
  min-width: 72px;
}
[data-dsh-share-selection-actions] { display: contents; }
[data-dsh-share-download-group] { display: inline-flex; align-items: center; }
[data-dsh-share-download-group] [data-dsh-share-selection-download] {
  align-items: center;
  display: inline-flex;
  flex: 0 0 36px;
  justify-content: center;
  padding: 0;
  border-start-start-radius: 0;
  border-end-start-radius: 0;
  margin-inline-start: -1px;
}
[data-dsh-share-format-trigger] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-start-end-radius: 0;
  border-end-end-radius: 0;
}
[data-dsh-share-selection-create] {
  align-items: center;
  background: var(--dsw-alias-button-primary-fill, #4d6bfe);
  border: 1px solid var(--dsw-alias-button-primary-fill, #4d6bfe);
  color: var(--dsw-alias-label-primary-foreground, #fff);
  display: inline-flex;
  justify-content: center;
  min-width: 132px;
}
[data-dsh-share-selection-cancel]:hover,
[data-dsh-share-format-trigger]:hover:not(:disabled),
[data-dsh-share-selection-download]:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .12)); }
[data-dsh-share-selection-create]:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, #405bea);
  border-color: var(--dsw-alias-button-primary-hover, #405bea);
}
[data-dsh-share-selection-download]:disabled,
[data-dsh-share-format-trigger]:disabled,
[data-dsh-share-selection-create]:disabled { cursor: not-allowed; opacity: .45; }
[data-dsh-share-html-status]:empty { display: none; }
[data-dsh-share-html-status]:not(:empty) {
  position: absolute;
  bottom: 100%;
  left: 0;
  right: 0;
  padding: 8px 16px;
  font-size: 13px;
  background: var(--dsw-alias-bg-base, var(--dsh-share-panel-base, #fff));
  color: var(--dsw-alias-label-secondary, #68707c);
}
[data-dsh-share-label="compact"] { display: none; }
[data-dsh-share-compact] {
  height: 108px;
  margin-top: -108px;
  padding: 10px 0;
}
[data-dsh-share-compact] [data-dsh-share-selection-footer-inner] {
  display: grid;
  gap: 8px;
  grid-template-columns: 1fr minmax(max-content, 1.7fr) 1.2fr;
  grid-template-rows: repeat(2, 36px);
  width: calc(100% - 16px);
}
[data-dsh-share-compact] [data-dsh-share-select-all] {
  grid-column: 1 / 3;
  grid-row: 1;
  justify-self: start;
}
[data-dsh-share-compact] [data-dsh-share-selection-divider] { display: none; }
[data-dsh-share-compact] .dsh-share-content-menu {
  grid-column: 1 / 4;
  grid-row: 1;
  justify-self: end;
  max-width: 100%;
}
[data-dsh-share-compact] [data-dsh-share-content-trigger] {
  font-size: 13px;
  gap: 4px;
  padding-inline: 2px;
}
@container (max-width: 380px) or (720px < width <= 800px) {
  [data-dsh-share-selection-count]:has(+ [data-dsh-share-count-short]) { display: none; }
  [data-dsh-share-count-short] { display: inline; }
}
@container (720px < width <= 880px) {
  [data-dsh-share-selection-footer-inner] { width: calc(100% - 24px); }
  [data-dsh-share-selection-footer-inner] [data-dsh-share-format-trigger],
  [data-dsh-share-selection-footer-inner] [data-dsh-share-selection-cancel],
  [data-dsh-share-selection-footer-inner] [data-dsh-share-selection-create] {
    min-width: 0;
    padding-inline: 8px;
  }
}
[data-dsh-share-compact] [data-dsh-share-selection-cancel],
[data-dsh-share-compact] [data-dsh-share-format-trigger],
[data-dsh-share-compact] [data-dsh-share-selection-create] {
  font-size: 13px;
  grid-row: 2;
  min-width: 0;
  padding-inline: 4px;
  width: 100%;
}
[data-dsh-share-compact] [data-dsh-share-selection-cancel] { grid-column: 1; }
[data-dsh-share-compact] [data-dsh-share-download-group] { grid-column: 2; grid-row: 2; min-width: 0; }
[data-dsh-share-compact] [data-dsh-share-download-group] > span { flex: 1; }
[data-dsh-share-compact] [data-dsh-share-format-trigger] { font-size: 12px; }
[data-dsh-share-compact] [data-dsh-share-selection-create] { grid-column: 3; }
[data-dsh-share-compact] [data-dsh-share-label="wide"] { display: none; }
[data-dsh-share-compact] [data-dsh-share-label="compact"] { display: inline; }
[data-dsh-share-dialog] {
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, .22));
  border-radius: var(--dsw-radius-panel, 14px);
  box-shadow: var(--dsw-elevation-prominent, 0 20px 64px rgba(0, 0, 0, .24));
  color: var(--dsw-alias-label-primary, #111827);
  max-height: min(86vh, 900px);
  max-width: calc(100vw - 32px);
  overflow: hidden;
  padding: 0;
  width: 960px;
}
[data-dsh-share-dialog][open] { display: flex; flex-direction: column; }
[data-dsh-share-dialog]::backdrop {
  background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, .48));
  backdrop-filter: var(--dsw-mask-blur, none);
}
.dsh-share-dialog__header {
  align-items: center;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, .18));
  display: flex;
  font-size: 16px;
  font-weight: 650;
  justify-content: space-between;
  padding: 16px 18px;
}
.dsh-share-dialog__close {
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  color: inherit;
  cursor: pointer;
  font-size: 22px;
  height: 30px;
  line-height: 1;
  width: 30px;
}
.dsh-share-dialog__close:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .12)); }
.dsh-share-dialog__controls {
  align-items: center;
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, .18));
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  padding: 12px 18px;
}
.dsh-share-dialog__field {
  align-items: center;
  display: flex;
  gap: 8px;
}
.dsh-share-dialog__field-label {
  color: var(--dsw-alias-label-secondary, #6b7280);
  font-size: 13px;
  white-space: nowrap;
}
.dsh-share-dialog__toggle {
  align-items: center;
  color: var(--dsw-alias-label-secondary, #6b7280);
  cursor: pointer;
  display: inline-flex;
  font-size: 13px;
  gap: 7px;
  user-select: none;
  white-space: nowrap;
}
.dsh-share-dialog__toggles {
  align-items: center;
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  margin-left: auto;
}
.dsh-share-dialog__toggle input {
  accent-color: var(--dsw-alias-brand-primary, #4d6bfe);
  cursor: pointer;
  height: 15px;
  margin: 0;
  width: 15px;
}
.dsh-share-dialog__segmented {
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, .24));
  border-radius: var(--dsw-radius-md, 8px);
  display: inline-flex;
  gap: 2px;
  padding: 3px;
}
.dsh-share-dialog__choice {
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  color: var(--dsw-alias-label-secondary, #6b7280);
  cursor: pointer;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  height: 28px;
  min-width: 38px;
  padding: 0 9px;
}
.dsh-share-dialog__choice:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .08)); }
.dsh-share-dialog__choice[aria-pressed="true"] {
  background: var(--dsw-alias-button-primary-fill, #111827);
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
.dsh-share-dialog__body {
  align-items: start;
  display: grid;
  flex: 1 1 auto;
  justify-items: center;
  max-height: 62vh;
  min-height: 220px;
  min-width: 0;
  overflow: auto;
  padding: 18px;
}
.dsh-share-dialog__preview {
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, .18));
  box-sizing: border-box;
  display: block;
  height: auto;
  max-width: 100%;
}
.dsh-share-dialog__message {
  align-self: center;
  color: var(--dsw-alias-label-secondary, #6b7280);
  text-align: center;
}
.dsh-share-dialog__footer {
  flex-wrap: wrap;
  align-items: center;
  border-top: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, .18));
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  min-height: 68px;
  padding: 14px 18px;
}
[data-dsh-share-pages]:not([hidden]) { display: flex; align-items: center; gap: 8px; }
.dsh-share-dialog__status { color: var(--dsw-alias-label-secondary, #6b7280); font-size: 13px; margin-right: auto; }
.dsh-share-dialog__action {
  background: transparent;
  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, .28));
  border-radius: var(--dsw-radius-md, 8px);
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 8px 14px;
}
.dsh-share-dialog__action:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .10)); }
.dsh-share-dialog__action--primary {
  background: var(--dsw-alias-button-primary-fill, #4d6bfe);
  border-color: var(--dsw-alias-button-primary-fill, #4d6bfe);
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
.dsh-share-dialog__action--primary:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, #405bea);
  border-color: var(--dsw-alias-button-primary-hover, #405bea);
}
.dsh-share-dialog__action:disabled { cursor: not-allowed; opacity: .45; }
[data-dsh-share-card] [data-dsh-share-message],
[data-dsh-share-card] [data-dsh-share-message] :where(div, span, p, li, table, blockquote, td, th) {
  font-size: var(--dsh-share-font-size) !important;
  line-height: 1.75 !important;
}
[data-dsh-share-card] [data-dsh-share-tool-summary],
[data-dsh-share-card] [data-dsh-share-tool-summary] :where(div, span) {
  font-size: 14px !important;
  line-height: 24px !important;
}
[data-dsh-share-card] [data-dsh-share-message] :where(h1) {
  font-size: calc(var(--dsh-share-font-size) * 1.55) !important;
  line-height: 1.3 !important;
}
[data-dsh-share-card] [data-dsh-share-message] :where(h2) {
  font-size: calc(var(--dsh-share-font-size) * 1.28) !important;
  line-height: 1.35 !important;
}
[data-dsh-share-card] [data-dsh-share-message] :where(h3, h4, h5, h6) {
  font-size: calc(var(--dsh-share-font-size) * 1.12) !important;
  line-height: 1.4 !important;
}
[data-dsh-share-card] [data-dsh-share-message] :where(pre, code, code *) {
  font-size: calc(var(--dsh-share-font-size) * .875) !important;
}
/* Keep fractional border rounding in the exported SVG from shrinking the text area. */
[data-dsh-share-card] [data-dsh-share-message] code:not(pre code) {
  box-sizing: content-box !important;
}
[data-dsh-share-card] [data-dsh-share-message] :where(pre) {
  max-width: 100% !important;
  overflow: visible !important;
  white-space: pre-wrap !important;
  word-break: break-word !important;
}
[data-dsh-share-card] [data-dsh-share-message] :where(img, video, svg) { max-width: 100% !important; }
[data-dsh-share-card] [data-dsh-share-message] :where(table) {
  border-collapse: collapse !important;
  max-width: 100% !important;
  table-layout: fixed !important;
  width: 100% !important;
}
[data-dsh-share-card] [data-dsh-share-message] :where(th, td) {
  max-width: 100% !important;
  min-width: 0 !important;
  overflow-wrap: anywhere !important;
  padding: 8px 6px !important;
  word-break: break-word !important;
  white-space: pre-line !important;
  height: auto !important;
  vertical-align: top !important;
}
[data-dsh-share-card] [data-dsh-share-message] :where(tr) { height: auto !important; }
[data-dsh-share-card] [data-dsh-share-message] :where(div:has(> table)) {
  max-width: 100% !important;
  overflow: visible !important;
}
`;
		//#endregion
		//#region src/client/runtime.ts
		function selectableTurns(root) {
			const turns = [];
			for (const { content, turn } of findRenderedTurns(root)) {
				const questionAnchor = content.prompts[0];
				if (!questionAnchor || content.answers.length === 0) continue;
				turns.push({
					answerAnchors: [...new Set(content.answers.map((answer) => answer.closest("[data-step-process]") ?? answer))],
					content,
					id: String(turn),
					questionAnchor,
					turn
				});
			}
			return turns.sort((left, right) => left.turn - right.turn);
		}
		const SELECTION_OWNED_SELECTOR = ["[data-dsh-share-selection-footer]", "[data-dsh-share-select-region]"].join(",");
		function isSelectionOwnedNode(node) {
			const element = node instanceof Element ? node : node.parentElement;
			return Boolean(element?.matches(SELECTION_OWNED_SELECTOR) || element?.closest(SELECTION_OWNED_SELECTOR));
		}
		/** 插件自己的 footer、勾选框和文案更新不应再次触发整轮扫描。 */
		function mutationNeedsSelectionRefresh(record) {
			if (isSelectionOwnedNode(record.target)) return false;
			const changedNodes = [...record.addedNodes, ...record.removedNodes];
			return changedNodes.length === 0 || changedNodes.some((node) => !isSelectionOwnedNode(node));
		}
		const IMAGE_STATE_SELECTOR = "img, button[data-variant]";
		/** 检测消息内部的图片地址、预览和加载状态变更。 */
		function mutationTouchesImageState(record) {
			if (record.type === "attributes") return record.target instanceof HTMLImageElement;
			if ((record.target instanceof Element ? record.target : record.target.parentElement)?.closest(IMAGE_STATE_SELECTOR)) return true;
			return [...record.addedNodes, ...record.removedNodes].some((node) => node instanceof Element && (node.matches(IMAGE_STATE_SELECTOR) || node.querySelector(IMAGE_STATE_SELECTOR) !== null));
		}
		/** 整条消息被替换时，只有发生变化的消息根节点需要检查图片。 */
		function imageRootsChanged(previous, current) {
			return previous.some((node, index) => node !== current[index] && node.querySelector(IMAGE_STATE_SELECTOR)) || current.some((node, index) => node !== previous[index] && node.querySelector(IMAGE_STATE_SELECTOR));
		}
		function makeButton(document, dataName) {
			const button = document.createElement("button");
			button.type = "button";
			button.dataset[dataName] = "";
			return button;
		}
		function appendResponsiveLabel(document, button, wide, compact) {
			const wideLabel = document.createElement("span");
			wideLabel.dataset.dshShareLabel = "wide";
			wideLabel.textContent = wide;
			const compactLabel = document.createElement("span");
			compactLabel.dataset.dshShareLabel = "compact";
			compactLabel.textContent = compact;
			button.ariaLabel = wide;
			button.append(wideLabel, compactLabel);
		}
		function updateResponsiveLabel(button, wide, compact) {
			if (button.ariaLabel !== wide) button.ariaLabel = wide;
			const wideLabel = button.querySelector("[data-dsh-share-label=\"wide\"]");
			const compactLabel = button.querySelector("[data-dsh-share-label=\"compact\"]");
			if (wideLabel && wideLabel.textContent !== wide) wideLabel.textContent = wide;
			if (compactLabel && compactLabel.textContent !== compact) compactLabel.textContent = compact;
		}
		function createShareRuntime(document, options = {}) {
			const style = document.createElement("style");
			style.id = STYLE_ID;
			style.textContent = STYLE_TEXT;
			document.head.append(style);
			const renderImage = options.renderImage ?? renderShareImage;
			const currentLocale = options.getLocale ?? (() => getDocumentLocale(document));
			let activeContent;
			let activeTitle;
			let activeGroupCount = 0;
			let renderEpoch = 0;
			let pendingRender;
			let renderRunning = false;
			let settingsRenderTimer;
			let dialog;
			let initialSettings;
			/** 进入选择时只读取偏好，实际操作前无需创建预览弹窗。 */
			const contentSettings = () => {
				if (dialog) return dialog.settings;
				try {
					return initialSettings ??= loadShareSettings(document.defaultView?.localStorage);
				} catch {
					return initialSettings ??= loadShareSettings();
				}
			};
			const selections = /* @__PURE__ */ new Map();
			const preserveScrollPosition = (scroll, scrollTop) => {
				const previousOverflowAnchor = scroll.style.overflowAnchor;
				scroll.style.overflowAnchor = "none";
				scroll.scrollTop = scrollTop;
				const requestFrame = document.defaultView?.requestAnimationFrame;
				if (!requestFrame) {
					scroll.style.overflowAnchor = previousOverflowAnchor;
					return;
				}
				requestFrame(() => {
					scroll.scrollTop = scrollTop;
					requestFrame(() => {
						scroll.scrollTop = scrollTop;
						scroll.style.overflowAnchor = previousOverflowAnchor;
					});
				});
			};
			const selectionFor = (sessionId) => {
				const existing = selections.get(sessionId);
				if (existing) return existing;
				const listeners = /* @__PURE__ */ new Set();
				const controller = {
					available: /* @__PURE__ */ new Map(),
					dirtySnapshotTurns: /* @__PURE__ */ new Set(),
					refreshScheduled: false,
					selected: /* @__PURE__ */ new Map(),
					selectNewTurns: true,
					sessionId,
					snapshots: /* @__PURE__ */ new Map(),
					snapshot: {
						active: false,
						allSelected: false,
						count: 0,
						selectedIds: /* @__PURE__ */ new Set(),
						total: 0
					},
					listeners,
					getSnapshot: () => controller.snapshot,
					subscribe: (listener) => {
						listeners.add(listener);
						return () => listeners.delete(listener);
					}
				};
				selections.set(sessionId, controller);
				return controller;
			};
			const refreshSelectionCopy = (controller) => {
				const strings = t(currentLocale());
				if (controller.scroll) for (const button of controller.scroll.querySelectorAll("[data-dsh-share-turn-select]")) {
					const id = button.dataset.turnId ?? "";
					const selected = controller.selected.has(id);
					button.setAttribute("aria-checked", String(selected));
					button.ariaLabel = selected ? t(currentLocale()).unselectTurn : t(currentLocale()).selectTurn;
				}
				if (controller.footer) {
					const all = controller.footer.querySelector("[data-dsh-share-select-all]");
					const allLabel = controller.footer.querySelector("[data-dsh-share-select-all-label]");
					const create = controller.footer.querySelector("[data-dsh-share-selection-create]");
					if (all) {
						all.setAttribute("aria-checked", String(controller.snapshot.allSelected));
						if (all.ariaLabel !== strings.selectAll) all.ariaLabel = strings.selectAll;
					}
					if (allLabel && allLabel.textContent !== strings.selectAll) allLabel.textContent = strings.selectAll;
					if (create) updateResponsiveLabel(create, strings.createSelection, strings.createSelectionCompact);
					controller.downloadFormat?.update(currentLocale(), controller.selected.size, contentSettings());
					if (create) create.disabled = controller.selected.size === 0;
				}
			};
			const publishSelection = (controller, active) => {
				const total = controller.available.size;
				controller.snapshot = {
					active,
					allSelected: total > 0 && controller.selected.size === total,
					count: controller.selected.size,
					selectedIds: new Set(controller.selected.keys()),
					total
				};
				refreshSelectionCopy(controller);
				for (const listener of controller.listeners) listener();
			};
			let unsubscribeLocale;
			const subscribeSelectionLocale = () => {
				if (unsubscribeLocale || !options.subscribeLocale) return;
				unsubscribeLocale = options.subscribeLocale(() => {
					for (const controller of selections.values()) if (controller.snapshot.active) refreshSelectionCopy(controller);
				});
			};
			const unsubscribeSelectionLocaleIfIdle = () => {
				if ([...selections.values()].some((controller) => controller.snapshot.active)) return;
				unsubscribeLocale?.();
				unsubscribeLocale = void 0;
			};
			const cleanupSelectionDom = (controller) => {
				const scroll = controller.scroll;
				const scrollTop = scroll?.scrollTop;
				controller.disposeEscape?.();
				controller.disposeEscape = void 0;
				controller.observer?.disconnect();
				controller.observer = void 0;
				controller.resizeObserver?.disconnect();
				controller.resizeObserver = void 0;
				controller.downloadFormat?.dispose();
				controller.downloadFormat = void 0;
				controller.footer?.remove();
				controller.footer = void 0;
				if (scroll) {
					if (controller.contentClickHandler) scroll.removeEventListener("click", controller.contentClickHandler);
					controller.contentClickHandler = void 0;
					for (const region of scroll.querySelectorAll("[data-dsh-share-select-region]")) region.remove();
					for (const button of scroll.querySelectorAll("[data-dsh-share-turn-select]")) button.remove();
					for (const content of scroll.querySelectorAll("[data-dsh-share-select-content]")) {
						delete content.dataset.dshShareSelectContent;
						delete content.dataset.dshShareSelectTurnId;
					}
					for (const anchor of scroll.querySelectorAll("[data-dsh-share-select-anchor]")) delete anchor.dataset.dshShareSelectAnchor;
					for (const root of scroll.querySelectorAll("[data-dsh-share-select-range-root]")) delete root.dataset.dshShareSelectRangeRoot;
					delete scroll.dataset.dshShareSelection;
					if (scrollTop !== void 0) preserveScrollPosition(scroll, scrollTop);
				}
				controller.scroll = void 0;
				controller.refreshScheduled = false;
			};
			const resetSelection = (controller) => {
				cleanupSelectionDom(controller);
				controller.available.clear();
				controller.selected.clear();
				controller.selectNewTurns = true;
				controller.dirtySnapshotTurns.clear();
				controller.snapshots.clear();
				publishSelection(controller, false);
				unsubscribeSelectionLocaleIfIdle();
			};
			const snapshotTurn = (controller, turn) => {
				const existing = controller.snapshots.get(turn.id);
				if (existing) return existing;
				const snapshot = {
					content: snapshotTurnContent(turn.content),
					id: turn.id,
					turn: turn.turn
				};
				controller.snapshots.set(turn.id, snapshot);
				return snapshot;
			};
			const toggleSelection = (controller, turnId) => {
				if (!controller.snapshot.active) return;
				const turn = controller.available.get(turnId);
				if (!turn) return;
				controller.selectNewTurns = false;
				if (controller.selected.has(turnId)) controller.selected.delete(turnId);
				else controller.selected.set(turnId, snapshotTurn(controller, turn));
				publishSelection(controller, true);
			};
			const toggleAll = (controller) => {
				if (controller.snapshot.allSelected) {
					controller.selected.clear();
					controller.selectNewTurns = false;
				} else {
					controller.selected = new Map([...controller.available.values()].map((turn) => [turn.id, snapshotTurn(controller, turn)]));
					controller.selectNewTurns = true;
				}
				publishSelection(controller, true);
			};
			const createTurnSelectionButton = (controller, turn, kind) => {
				const button = makeButton(document, "dshShareTurnSelect");
				button.role = "checkbox";
				button.dataset.turnId = turn.id;
				button.dataset.dshShareTurnSelectKind = kind;
				const box = document.createElement("span");
				box.dataset.dshShareTurnSelectBox = "";
				button.append(box);
				button.addEventListener("click", (event) => {
					event.preventDefault();
					event.stopPropagation();
					toggleSelection(controller, button.dataset.turnId ?? "");
				});
				return button;
			};
			const attachSelectionContent = (turn, anchor, kind) => {
				anchor.dataset.dshShareSelectContent = kind;
				anchor.dataset.dshShareSelectTurnId = turn.id;
			};
			const attachQuestionSelectionButton = (controller, turn) => {
				const anchor = turn.questionAnchor;
				anchor.dataset.dshShareSelectAnchor = "";
				for (const prompt of turn.content.prompts) attachSelectionContent(turn, prompt, "question");
				let region = [...anchor.children].find((child) => child instanceof HTMLElement && child.dataset.dshShareSelectRegion === "question");
				if (!region) {
					region = document.createElement("div");
					region.dataset.dshShareSelectRegion = "question";
					region.append(createTurnSelectionButton(controller, turn, "question"));
					anchor.prepend(region);
				}
				const button = region.querySelector("[data-dsh-share-turn-select]");
				if (button) button.dataset.turnId = turn.id;
			};
			/**
			* 用过程分组容器与独立回答节点作为布局锚点，内容节点仍用于导出与点击选择。
			* 在共同父容器上建立一个覆盖整段回答的绝对定位区间，
			* 内层 sticky 按钮才能像官网一样在长回答中吸顶，并在本轮回答末尾被推走。
			*/
			const attachAnswerSelectionButton = (controller, turn) => {
				const first = turn.answerAnchors[0];
				const last = turn.answerAnchors.at(-1);
				const root = first?.parentElement;
				if (!first || !last || !root || last.parentElement !== root) return;
				for (const content of turn.content.answers) attachSelectionContent(turn, content, "answer");
				root.dataset.dshShareSelectRangeRoot = "";
				controller.resizeObserver?.observe(root);
				let region = [...root.children].find((child) => child instanceof HTMLElement && child.dataset.dshShareSelectRegion === "answer" && child.dataset.turnId === turn.id);
				if (!region) {
					region = document.createElement("div");
					region.dataset.dshShareSelectRegion = "answer";
					region.dataset.turnId = turn.id;
					const sticky = document.createElement("div");
					sticky.dataset.dshShareSelectSticky = "";
					sticky.append(createTurnSelectionButton(controller, turn, "answer"));
					region.append(sticky);
					root.append(region);
				}
				const rootRect = root.getBoundingClientRect();
				const firstRect = first.getBoundingClientRect();
				const lastRect = last.getBoundingClientRect();
				region.style.top = `${Math.max(0, firstRect.top - rootRect.top)}px`;
				region.style.height = `${Math.max(44, lastRect.bottom - firstRect.top)}px`;
				const button = region.querySelector("[data-dsh-share-turn-select]");
				if (button) button.dataset.turnId = turn.id;
			};
			const attachSelectionButtons = (controller, turn) => {
				attachQuestionSelectionButton(controller, turn);
				attachAnswerSelectionButton(controller, turn);
			};
			const refreshSelection = (controller) => {
				const scroll = controller.scroll;
				if (!scroll || !controller.snapshot.active) return;
				for (const turn of selectableTurns(scroll)) {
					const previous = controller.available.get(turn.id);
					controller.available.set(turn.id, turn);
					const imageUpdated = controller.dirtySnapshotTurns.delete(turn.id);
					if (previous && controller.snapshots.has(turn.id) && (imageUpdated || imageRootsChanged(previous.content.prompts, turn.content.prompts) || imageRootsChanged(previous.content.answers, turn.content.answers))) {
						controller.snapshots.delete(turn.id);
						if (controller.selected.has(turn.id)) controller.selected.set(turn.id, snapshotTurn(controller, turn));
					}
					if (!previous && controller.selectNewTurns) controller.selected.set(turn.id, snapshotTurn(controller, turn));
					attachSelectionButtons(controller, turn);
				}
				publishSelection(controller, true);
			};
			const scheduleRefresh = (controller) => {
				if (controller.refreshScheduled) return;
				controller.refreshScheduled = true;
				Promise.resolve().then(() => {
					controller.refreshScheduled = false;
					refreshSelection(controller);
				});
			};
			const createSelectionFooter = (controller) => {
				const strings = t(currentLocale());
				const footer = document.createElement("div");
				footer.dataset.dshShareSelectionFooter = "";
				const inner = document.createElement("div");
				inner.dataset.dshShareSelectionFooterInner = "";
				const selectAll = makeButton(document, "dshShareSelectAll");
				selectAll.role = "checkbox";
				selectAll.ariaLabel = strings.selectAll;
				const selectAllBox = document.createElement("span");
				selectAllBox.dataset.dshShareSelectAllBox = "";
				const selectAllLabel = document.createElement("span");
				selectAllLabel.dataset.dshShareSelectAllLabel = "";
				selectAllLabel.textContent = strings.selectAll;
				selectAll.append(selectAllBox, selectAllLabel);
				selectAll.addEventListener("click", () => toggleAll(controller));
				const divider = document.createElement("span");
				divider.dataset.dshShareSelectionDivider = "";
				const create = makeButton(document, "dshShareSelectionCreate");
				appendResponsiveLabel(document, create, strings.createSelection, strings.createSelectionCompact);
				create.addEventListener("click", () => {
					const messages = selectedTurnsToShareMessages(controller.selected.values());
					if (messages.length === 0) return;
					activeContent = messages;
					activeTitle = controller.title;
					activeGroupCount = controller.selected.size;
					renderContent(messages, activeGroupCount);
				});
				const actions = document.createElement("div");
				actions.dataset.dshShareSelectionActions = "";
				const htmlStatus = document.createElement("span");
				htmlStatus.role = "status";
				htmlStatus.dataset.dshShareHtmlStatus = "";
				controller.downloadFormat = mountDownloadFormat(actions, (options) => {
					htmlStatus.textContent = "";
					ensureDialog().setContentOptions(options);
				}, () => resetSelection(controller), async (selectedFormat) => {
					const messages = selectedTurnsToShareMessages(controller.selected.values());
					if (!messages.length) return;
					const locale = currentLocale();
					const title = controller.title;
					const settings = ensureDialog().settings;
					htmlStatus.textContent = t(locale)[selectedFormat === "markdown" ? "markdownExporting" : "htmlExporting"];
					try {
						if (selectedFormat === "markdown") {
							const result = await createShareMarkdownDownload(messages, locale, settings);
							if (!footer.isConnected) return;
							downloadMarkdownFile(document, result.markdown, title);
							htmlStatus.textContent = result.missingImages ? t(currentLocale()).markdownMissingImages : "";
						} else {
							const result = await createShareHtml(document, messages, locale, settings);
							if (!footer.isConnected) return;
							downloadHtmlFile(document, result.html, title);
							htmlStatus.textContent = result.missingImages ? t(currentLocale()).htmlMissingImages : "";
						}
					} catch (error) {
						if (footer.isConnected) htmlStatus.textContent = error instanceof NoRepliesError ? t(currentLocale()).noReplies : t(currentLocale())[selectedFormat === "markdown" ? "markdownExportFailed" : "htmlExportFailed"];
					}
				});
				inner.append(selectAll, divider, actions, create, htmlStatus);
				footer.append(inner);
				return footer;
			};
			const clearSettingsRenderTimer = () => {
				if (settingsRenderTimer === void 0) return;
				document.defaultView?.clearTimeout(settingsRenderTimer);
				settingsRenderTimer = void 0;
			};
			const createRenderRequest = (content, groupCount, preservePreview = false, epoch = ++renderEpoch) => {
				const locale = currentLocale();
				const preview = ensureDialog();
				const settings = preview.settings;
				preview.showLoading(groupCount, preservePreview, true);
				return {
					content,
					epoch,
					locale,
					preservePreview,
					settings
				};
			};
			const executeRender = async (request) => {
				const preview = ensureDialog();
				let card;
				try {
					card = createShareCard(document, request.content, request.locale, request.settings);
					const blob = await renderImage(card.element);
					if (request.epoch === renderEpoch) await preview.showResult(blob, () => request.epoch === renderEpoch);
				} catch (error) {
					if (request.epoch === renderEpoch) {
						if (error instanceof NoRepliesError) {
							preview.showError(false, t(request.locale).noReplies);
							return;
						}
						console.warn("[dsh-share] Failed to render conversation image", error);
						preview.showError(request.preservePreview);
					}
				} finally {
					card?.dispose();
				}
			};
			/** 图片生成不可取消，因此只允许一个画布任务运行；等待中的请求只保留最新一次。 */
			const drainRenderQueue = async () => {
				if (renderRunning) return;
				renderRunning = true;
				try {
					while (pendingRender) {
						const request = pendingRender;
						pendingRender = void 0;
						await executeRender(request);
					}
				} finally {
					renderRunning = false;
					if (pendingRender) drainRenderQueue();
				}
			};
			const renderContent = (content, groupCount, preservePreview = false) => {
				clearSettingsRenderTimer();
				pendingRender = createRenderRequest(content, groupCount, preservePreview);
				drainRenderQueue();
			};
			const scheduleSettingsRender = (content, groupCount) => {
				clearSettingsRenderTimer();
				pendingRender = void 0;
				const epoch = ++renderEpoch;
				dialog?.showPendingUpdate();
				const window = document.defaultView;
				if (!window) {
					pendingRender = createRenderRequest(content, groupCount, true, epoch);
					drainRenderQueue();
					return;
				}
				settingsRenderTimer = window.setTimeout(() => {
					settingsRenderTimer = void 0;
					if (epoch !== renderEpoch) return;
					pendingRender = createRenderRequest(content, groupCount, true, epoch);
					drainRenderQueue();
				}, 80);
			};
			const invalidateRenderQueue = () => {
				clearSettingsRenderTimer();
				pendingRender = void 0;
				renderEpoch += 1;
			};
			function ensureDialog() {
				if (dialog) return dialog;
				dialog = new PreviewDialog(document, {
					getConversationTitle: () => activeTitle,
					getLocale: currentLocale,
					onSettingsChange: (settings) => {
						for (const controller of selections.values()) controller.downloadFormat?.update(currentLocale(), controller.selected.size, settings);
						if (activeContent && dialog?.element.open) scheduleSettingsRender(activeContent, activeGroupCount);
					},
					onDismiss: () => {
						activeContent = void 0;
						activeGroupCount = 0;
						invalidateRenderQueue();
					}
				});
				return dialog;
			}
			const directSingleTurnEnabled = () => {
				if (dialog) return dialog.directSingleTurn;
				try {
					return loadDirectSingleTurn(document.defaultView?.localStorage);
				} catch {
					return false;
				}
			};
			const enterSelection = (sessionId, source, initialTurn, title) => {
				for (const [id, other] of selections) if (id !== sessionId && other.snapshot.active) resetSelection(other);
				const controller = selectionFor(sessionId);
				if (controller.snapshot.active) return;
				resetSelection(controller);
				controller.title = title;
				const root = source?.closest("[data-phase]");
				const scroll = root?.querySelector("[data-conversation-scroll]") ?? document.querySelector("[data-conversation-scroll]");
				if (!scroll) return;
				if (initialTurn !== void 0 && directSingleTurnEnabled()) {
					const selected = selectableTurns(scroll).find((turn) => turn.turn === initialTurn);
					if (!selected) return;
					const messages = selectedTurnsToShareMessages([{
						content: snapshotTurnContent(selected.content),
						id: selected.id,
						turn: selected.turn
					}]);
					activeContent = messages;
					activeTitle = controller.title;
					activeGroupCount = 1;
					renderContent(messages, activeGroupCount);
					return;
				}
				subscribeSelectionLocale();
				const scrollTop = scroll.scrollTop;
				controller.scroll = scroll;
				controller.selectNewTurns = initialTurn === void 0;
				scroll.dataset.dshShareSelection = "";
				controller.contentClickHandler = (event) => {
					const target = event.target;
					if (!(target instanceof Element)) return;
					if (target.closest("[data-dsh-share-turn-select]")) return;
					const content = target.closest("[data-dsh-share-select-content]");
					if (!content || !scroll.contains(content)) return;
					event.preventDefault();
					event.stopPropagation();
					toggleSelection(controller, content.dataset.dshShareSelectTurnId ?? "");
				};
				scroll.addEventListener("click", controller.contentClickHandler);
				const composition = (0, _deepseek_ai_dsh_client_ui_primitives_client.observeComposition)(document);
				const onEscape = (event) => {
					if (event.key !== "Escape" || event.defaultPrevented || event.repeat || composition.guards(event) || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
					if (!controller.footer?.isConnected || scroll.closest("[hidden], [inert], [aria-hidden=\"true\"]") || document.querySelector(`dialog[open], ${_deepseek_ai_dsh_client_ui_primitives_client.modalSelector}`)) return;
					const target = event.target instanceof Element ? event.target : document.activeElement;
					if (target && target !== document.body && target !== document.documentElement && (!(root ?? scroll).contains(target) || target.closest("input, textarea, select, [contenteditable=\"true\"], [contenteditable=\"\"], .xterm"))) return;
					event.preventDefault();
					resetSelection(controller);
				};
				document.addEventListener("keydown", onEscape);
				controller.disposeEscape = () => {
					document.removeEventListener("keydown", onEscape);
					composition.dispose();
				};
				const ResizeObserverConstructor = document.defaultView?.ResizeObserver;
				if (ResizeObserverConstructor) {
					controller.resizeObserver = new ResizeObserverConstructor((entries) => {
						const pane = entries.find((entry) => entry.target === scroll);
						if (pane) controller.footer?.toggleAttribute("data-dsh-share-compact", pane.contentRect.width <= 720);
						scheduleRefresh(controller);
					});
					controller.resizeObserver.observe(scroll);
				}
				publishSelection(controller, true);
				refreshSelection(controller);
				if (initialTurn !== void 0) {
					const selected = controller.available.get(String(initialTurn));
					if (selected) controller.selected.set(selected.id, snapshotTurn(controller, selected));
				}
				controller.footer = createSelectionFooter(controller);
				scroll.append(controller.footer);
				publishSelection(controller, true);
				const MutationObserverConstructor = document.defaultView?.MutationObserver;
				if (MutationObserverConstructor) {
					controller.observer = new MutationObserverConstructor((records) => {
						const relevant = records.filter(mutationNeedsSelectionRefresh);
						if (relevant.length === 0) return;
						for (const record of relevant) {
							if (!(record.target instanceof Element)) continue;
							const id = record.target.closest("[data-dsh-share-select-turn-id]")?.dataset.dshShareSelectTurnId;
							if (id && mutationTouchesImageState(record)) controller.dirtySnapshotTurns.add(id);
						}
						scheduleRefresh(controller);
					});
					controller.observer.observe(scroll, {
						attributeFilter: ["src", "srcset"],
						attributes: true,
						childList: true,
						subtree: true
					});
				}
				preserveScrollPosition(scroll, scrollTop);
			};
			let disposed = false;
			return {
				document,
				getLocale: currentLocale,
				selectionFor,
				enterSelection,
				cancelSelection: (sessionId) => {
					resetSelection(selectionFor(sessionId));
				},
				toggleSelection: (sessionId, turnId) => toggleSelection(selectionFor(sessionId), turnId),
				openSelected: (sessionId) => {
					const controller = selectionFor(sessionId);
					const messages = selectedTurnsToShareMessages(controller.selected.values());
					if (messages.length === 0) return;
					activeContent = messages;
					activeTitle = controller.title;
					activeGroupCount = controller.selected.size;
					renderContent(messages, activeGroupCount);
				},
				dispose: () => {
					if (disposed) return;
					disposed = true;
					activeContent = void 0;
					activeGroupCount = 0;
					invalidateRenderQueue();
					for (const controller of selections.values()) {
						cleanupSelectionDom(controller);
						controller.listeners.clear();
						controller.available.clear();
						controller.dirtySnapshotTurns.clear();
						controller.selected.clear();
						controller.snapshots.clear();
					}
					selections.clear();
					unsubscribeLocale?.();
					unsubscribeLocale = void 0;
					style.remove();
					dialog?.destroy();
					dialog = void 0;
				}
			};
		}
		//#endregion
		//#region src/client/index.ts
		const name = "dsh-share/client";
		const inject = ["slots", "locale"];
		/** 官方 assistant-actions 插槽中的分享入口。 */
		function ShareAction({ sessionId, shareRuntime, useShareLocale, useSessions }) {
			const conversationTitle = useSessions((snapshot) => snapshot.byId[sessionId]?.title);
			const strings = t(normalizeShareLocale(useShareLocale((snapshot) => snapshot.active)));
			const button = (0, react.createElement)("button", {
				type: "button",
				"data-dsh-share-button": "",
				"aria-label": strings.share,
				onClick: (event) => {
					const turnValue = event.currentTarget.closest("[data-turn-tail]")?.dataset.turnTail;
					const turn = Number(turnValue);
					if (turnValue === void 0 || !Number.isFinite(turn)) return;
					if (event.detail > 0) event.currentTarget.blur();
					shareRuntime.enterSelection(String(sessionId), event.currentTarget, turn, conversationTitle);
				}
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.IconShareOutlineRegular, { size: 16 }));
			return (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
				label: strings.shareTooltip,
				side: "bottom",
				children: button
			});
		}
		/** 官方 Session Header 右侧 utilities 插槽中的多轮分享入口。 */
		function ShareConversationAction({ sessionId, shareRuntime, useShareLocale, useShareSelection, useSessions }) {
			const conversationTitle = useSessions((snapshot) => snapshot.byId[sessionId]?.title);
			const strings = t(normalizeShareLocale(useShareLocale((snapshot) => snapshot.active)));
			if (useShareSelection((snapshot) => snapshot.active)) return (0, react.createElement)(react.Fragment);
			const button = (0, react.createElement)("button", {
				type: "button",
				"data-dsh-share-conversation": "",
				"aria-label": strings.shareConversation,
				onClick: (event) => {
					if (event.detail > 0) event.currentTarget.blur();
					shareRuntime.enterSelection(String(sessionId), event.currentTarget, void 0, conversationTitle);
				}
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.IconShareOutlineRegular, { size: 16 }));
			return (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives_client.Tooltip, {
				label: strings.shareConversation,
				side: "bottom",
				children: button
			});
		}
		function apply(ctx) {
			let sharedRuntime;
			let registrations = 0;
			const runtimeForRegistration = () => {
				sharedRuntime ??= createShareRuntime(document, {
					getLocale: () => normalizeShareLocale(ctx.locale.getLocale().active),
					subscribeLocale: (listener) => ctx.locale.subscribe(listener)
				});
				return sharedRuntime;
			};
			const injectFace = (sessionId) => {
				const runtime = runtimeForRegistration();
				return {
					hooks: {
						shareLocale: ctx.locale,
						shareSelection: runtime.selectionFor(String(sessionId))
					},
					shareRuntime: runtime
				};
			};
			const cleanup = (disposeRegistration) => {
				registrations += 1;
				return () => {
					disposeRegistration();
					registrations -= 1;
					if (registrations === 0) {
						sharedRuntime?.dispose();
						sharedRuntime = void 0;
					}
				};
			};
			ctx.slots.inject("conversation.chat.assistant-actions", () => {
				const disposeRegistration = ctx.slots.register({
					name: "conversation.chat.assistant-actions",
					id: "share",
					order: 20,
					inject: injectFace
				}, ShareAction);
				return cleanup(disposeRegistration);
			});
			ctx.slots.inject("conversation.session.header.utilities", () => {
				const disposeRegistration = ctx.slots.register({
					name: "conversation.session.header.utilities",
					id: "share-conversation",
					order: -10,
					inject: injectFace
				}, ShareConversationAction);
				return cleanup(disposeRegistration);
			});
		}
		//#endregion
		exports.DEFAULT_SHARE_SETTINGS = DEFAULT_SHARE_SETTINGS;
		exports.FONT_SIZE_PRESETS = FONT_SIZE_PRESETS;
		exports.ShareAction = ShareAction;
		exports.ShareConversationAction = ShareConversationAction;
		exports.WIDTH_PRESETS = WIDTH_PRESETS;
		exports.apply = apply;
		exports.createShareCard = createShareCard;
		exports.createShareMarkdown = createShareMarkdown;
		exports.createShareRuntime = createShareRuntime;
		exports.findTurnContent = findTurnContent;
		exports.findTurnContentFromAction = findTurnContentFromAction;
		exports.inject = inject;
		exports.loadShareSettings = loadShareSettings;
		exports.name = name;
		exports.renderShareImage = renderShareImage;
		exports.saveShareSettings = saveShareSettings;
		return module.exports;
	}
});
