window.__ModuleLoader__.load({
  id: 'dsh-chat-find-plus',
  factory(require) {
    const React = require('react');
    const {
      useCallback, useEffect, useRef, useState, useSyncExternalStore,
    } = React;
    const h = React.createElement;

    const NS = 'chatFindPlus';
    const HL_ALL = 'dsh-chat-find-all';
    const HL_CURRENT = 'dsh-chat-find-current';
    const MAX_MATCHES = 2000;
    const SEARCH_DEBOUNCE_MS = 80;
    const REVEAL_WAIT_MS = 280;

    const ZH = {
      'open.aria': '在对话中搜索',
      'open.title': '在对话中搜索 ({shortcut})',
      'bar.aria': '在对话中搜索',
      'placeholder': '在对话中查找（已加载消息）…',
      'previous.aria': '上一个匹配',
      'previous.title': '上一个匹配 (Shift+Enter)',
      'next.aria': '下一个匹配',
      'next.title': '下一个匹配 (Enter)',
      'case.aria': '区分大小写',
      'case.title': '区分大小写',
      'close.aria': '关闭查找',
      'close.title': '关闭 (Esc)',
      'count.aria': '第 {current} 个匹配，共 {total} 个',
      'count.truncated': '匹配过多，仅查找前 {limit} 个，请增加关键词长度。',
    };
    const EN = {
      'open.aria': 'Find in conversation',
      'open.title': 'Find in conversation ({shortcut})',
      'bar.aria': 'Find in conversation',
      'placeholder': 'Find in loaded messages…',
      'previous.aria': 'Previous match',
      'previous.title': 'Previous match (Shift+Enter)',
      'next.aria': 'Next match',
      'next.title': 'Next match (Enter)',
      'case.aria': 'Match case',
      'case.title': 'Match case',
      'close.aria': 'Close find',
      'close.title': 'Close (Esc)',
      'count.aria': 'Match {current} of {total}',
      'count.truncated': 'Too many matches; only the first {limit} are searchable. Type a longer query.',
    };

    /** @type {string} */
    const CSS = `
.dsh-chat-find-header-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 28px; height: 28px; padding: 0; border: 0; flex: none;
  border-radius: 999px; background: transparent;
  color: var(--dsw-alias-label-tertiary, currentColor); cursor: pointer;
}
.dsh-chat-find-header-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.12));
  color: var(--dsw-alias-label-secondary, inherit);
}
.dsh-chat-find-header-btn[data-open="true"] {
  color: var(--dsw-alias-state-business-primary, #4d6bfe);
  background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.12));
}
.dsh-chat-find-header-btn:focus-visible,
.dsh-chat-find-btn:focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, #4d6bfe); outline-offset: 1px;
}
.dsh-chat-find-panel {
  position: fixed; top: 62px; right: 24px; z-index: 2147483000;
  display: flex; align-items: center; gap: 2px;
  width: 430px; max-width: calc(100vw - 24px); padding: 5px 6px;
  border-radius: var(--dsw-radius-lg, 12px);
  background: var(--dsw-alias-button-floating-fill, #fff);
  color: var(--dsw-alias-label-primary, #1f2328);
  border: 1px solid var(--dsw-alias-border-l3, rgba(127,127,127,.25));
  box-shadow: var(--dsw-elevation-panel, 0 6px 24px rgba(0,0,0,.18));
  font: inherit; pointer-events: auto; box-sizing: border-box;
}
.dsh-chat-find-panel:focus-within {
  border-color: var(--dsw-focus-ring-color, #4d6bfe);
  box-shadow: var(--dsw-elevation-panel, 0 6px 24px rgba(0,0,0,.18)), 0 0 0 1px var(--dsw-focus-ring-color, #4d6bfe);
}
.dsh-chat-find-panel *, .dsh-chat-find-panel *::before, .dsh-chat-find-panel *::after { box-sizing: border-box; }
.dsh-chat-find-leading {
  display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 26px; flex: none;
  color: var(--dsw-alias-label-tertiary, #888);
}
.dsh-chat-find-input {
  flex: 1 1 auto; min-width: 0; width: 100%; height: 28px; padding: 0 2px;
  border: 0; outline: none; background: transparent; color: inherit;
  font: inherit; font-size: 13px; line-height: 28px;
}
.dsh-chat-find-input::placeholder { color: var(--dsw-alias-label-tertiary, #888); }
.dsh-chat-find-count {
  flex: none; min-width: 46px; padding: 0 4px; text-align: center;
  font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #666);
}
.dsh-chat-find-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 26px; height: 26px; padding: 0; border: 0; flex: none;
  border-radius: var(--dsw-radius-sm, 6px); background: transparent;
  color: var(--dsw-alias-label-secondary, #666); cursor: pointer;
}
.dsh-chat-find-btn:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.12));
  color: var(--dsw-alias-label-primary, inherit);
}
.dsh-chat-find-btn:disabled { opacity: .35; cursor: default; }
.dsh-chat-find-btn[data-active="true"] {
  color: var(--dsw-alias-state-business-primary, #4d6bfe);
  background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.12));
}
.dsh-chat-find-case { font-size: 12px; font-weight: 650; letter-spacing: -.2px; line-height: 1; }
.dsh-chat-find-btn:focus-visible { outline-offset: 1px; }
.dsh-chat-find-divider {
  width: 1px; height: 18px; margin: 0 3px; flex: none;
  background: var(--dsw-alias-border-l2, rgba(127,127,127,.25));
}
.dsh-chat-find-spotlight {
  position: fixed; z-index: 2147482999; pointer-events: none; box-sizing: border-box;
  border: 2px solid #ff9a00; border-radius: 6px; background: rgba(255, 187, 0, .12);
  box-shadow: 0 0 0 4px rgba(255, 187, 0, .16);
  transition: top .12s ease, left .12s ease, width .12s ease, height .12s ease;
}
.dsh-chat-find-spotlight-badge {
  position: absolute; top: -24px; left: -2px; padding: 2px 6px; line-height: 16px;
  border-radius: 999px; background: #ff9a00; color: #1a1a1a;
  font-size: 11px; font-weight: 650; white-space: nowrap;
  box-shadow: 0 2px 6px rgba(0,0,0,.18);
}
::highlight(dsh-chat-find-all) { background-color: rgba(255, 214, 64, .58); color: inherit; }
::highlight(dsh-chat-find-current) { background-color: #ffb000; color: #111; text-decoration: underline 2px #b85c00; }
@media (prefers-reduced-motion: reduce) {
  .dsh-chat-find-spotlight { transition: none; }
}
@media (max-width: 640px) {
  .dsh-chat-find-panel { top: 54px; left: 10px; right: 10px; width: auto; }
}
`;

    function createFindStore() {
      let state = { open: false, seed: '', openTick: 0 };
      const listeners = new Set();
      const emit = () => {
        for (const listener of Array.from(listeners)) {
          try { listener(); } catch { /* a crashed subscriber must not block the store */ }
        }
      };
      return {
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        getSnapshot() { return state; },
        open(seed) {
          state = {
            open: true,
            seed: typeof seed === 'string' ? seed : '',
            openTick: state.openTick + 1,
          };
          emit();
        },
        close() {
          if (!state.open) return;
          state = { ...state, open: false };
          emit();
        },
      };
    }

    function escapeRegExp(text) {
      return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function findChatRoot() {
      if (typeof document === 'undefined') return null;
      const roots = document.querySelectorAll('[data-chat-flow]');
      for (const root of roots) {
        if (root instanceof HTMLElement && root.getClientRects().length > 0) return root;
      }
      return null;
    }

    function selectedChatText() {
      if (typeof window === 'undefined') return '';
      const selection = window.getSelection && window.getSelection();
      if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return '';
      const root = findChatRoot();
      if (!root) return '';
      const range = selection.getRangeAt(0);
      if (!root.contains(range.commonAncestorContainer)) return '';
      const text = selection.toString().replace(/\s+/g, ' ').trim();
      return text.length > 0 && text.length <= 200 ? text : '';
    }

    const SKIP_SELECTOR = [
      'script', 'style', 'noscript', 'textarea', 'input', 'select', 'option',
      'button', '[role="button"]', '[aria-hidden="true"]', '[data-dsh-chat-find-ui]',
      '[data-message-attachments]', '[role="status"]', '[role="alert"]',
      '[aria-live]', '[data-shimmer-decoration]',
    ].join(',');
    const BLOCK_SELECTOR = [
      'p', 'li', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'td', 'th',
      'blockquote', 'dd', 'dt', 'figcaption', 'summary', 'tr', 'table',
      'div', 'section', 'article',
    ].join(',');

    function isExcludedTextNode(node, root) {
      if (!node || node.nodeType !== Node.TEXT_NODE) return true;
      // Keep whitespace-only nodes: they are the space between inline spans
      // (<strong>foo</strong> <em>bar</em>) that a cross-node match needs.
      if (!node.nodeValue) return true;
      const parent = node.parentElement;
      if (!parent) return true;
      if (parent.closest(SKIP_SELECTOR)) return true;
      try {
        const style = getComputedStyle(parent);
        if (style.display === 'none' || style.visibility === 'hidden') return true;
        // Host accessibility-only strings (role/status labels) are 1px clipped
        // absolutely-positioned spans; they are not part of the visible transcript.
        if (style.position === 'absolute' && style.overflow === 'hidden' && parseFloat(style.width) <= 1) return true;
      } catch { /* computed style unavailable */ }
      let el = parent;
      while (el && el !== root) {
        if (el.hasAttribute('hidden') && el.getAttribute('hidden') !== 'until-found') return true;
        el = el.parentElement;
      }
      return false;
    }

    function blockOf(node, root) {
      const parent = node.parentElement;
      if (!parent) return root;
      const block = parent.closest(BLOCK_SELECTOR);
      return block && root.contains(block) ? block : root;
    }

    function rangesForSpan(segments, start, end) {
      const ranges = [];
      for (const segment of segments) {
        if (segment.end <= start) continue;
        if (segment.start >= end) break;
        const from = Math.max(start, segment.start) - segment.start;
        const to = Math.min(end, segment.end) - segment.start;
        if (to <= from) continue;
        const range = document.createRange();
        range.setStart(segment.node, from);
        range.setEnd(segment.node, to);
        ranges.push(range);
      }
      return ranges;
    }

    function collectMatches(root, rawQuery, caseSensitive) {
      const parts = rawQuery.trim().split(/\s+/).filter(Boolean).map(escapeRegExp);
      if (!root || parts.length === 0) return { matches: [], truncated: false };
      let pattern;
      try {
        pattern = new RegExp(parts.join('\\s+'), caseSensitive ? 'gu' : 'giu');
      } catch {
        return { matches: [], truncated: false };
      }

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          return isExcludedTextNode(node, root) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        },
      });
      // Flatten each contiguous block once, with offsets back to its text nodes.
      // This makes a query cross inline markup (<strong>, <em>, links, Shiki code spans).
      const blocks = [];
      let current = null;
      let node;
      while ((node = walker.nextNode())) {
        const block = blockOf(node, root);
        if (current === null || current.block !== block) {
          current = { block, text: '', segments: [] };
          blocks.push(current);
        }
        const start = current.text.length;
        current.text += node.nodeValue || '';
        current.segments.push({ node, start, end: current.text.length });
      }

      const matches = [];
      let truncated = false;
      outer: for (const block of blocks) {
        pattern.lastIndex = 0;
        let match;
        while ((match = pattern.exec(block.text)) !== null) {
          const length = match[0].length;
          if (length === 0) {
            pattern.lastIndex += 1;
            continue;
          }
          if (matches.length >= MAX_MATCHES) {
            truncated = true;
            break outer;
          }
          const ranges = rangesForSpan(block.segments, match.index, match.index + length);
          if (ranges.length > 0) matches.push({ ranges });
        }
      }
      return { matches, truncated };
    }

    function clearHighlights() {
      try {
        if (typeof CSS === 'undefined' || !CSS.highlights) return;
        CSS.highlights.delete(HL_ALL);
        CSS.highlights.delete(HL_CURRENT);
      } catch { /* old browser without the custom-highlight API */ }
    }

    function applyHighlights(matches, activeIndex) {
      try {
        if (typeof CSS === 'undefined' || !CSS.highlights || typeof Highlight === 'undefined') return;
        const all = new Highlight();
        for (const match of matches) {
          for (const range of match.ranges) all.add(range);
        }
        CSS.highlights.set(HL_ALL, all);
        const current = matches[activeIndex];
        if (current) {
          const one = new Highlight();
          for (const range of current.ranges) one.add(range);
          CSS.highlights.set(HL_CURRENT, one);
        } else {
          CSS.highlights.delete(HL_CURRENT);
        }
      } catch {
        clearHighlights();
      }
    }

    /**
     * Make a match reachable: open closed <details> ancestors and dispatch
     * beforematch on hidden="until-found" wrappers (the same path browser find uses).
     */
    function revealMatch(match, root) {
      if (!match || !root) return false;
      const start = match.ranges[0].startContainer;
      const parent = start.nodeType === Node.TEXT_NODE ? start.parentElement : start;
      if (!parent) return false;
      let changed = false;
      let el = parent;
      while (el && el !== root) {
        if (el.tagName === 'DETAILS' && !el.open) {
          el.open = true;
          changed = true;
        }
        if (el.hasAttribute('hidden') && el.getAttribute('hidden') === 'until-found') {
          try {
            el.dispatchEvent(new Event('beforematch'));
            changed = true;
          } catch { /* reveal is best-effort */ }
        }
        el = el.parentElement;
      }
      return changed;
    }

    function matchParent(match) {
      const start = match.ranges[0].startContainer;
      return start.nodeType === Node.TEXT_NODE ? start.parentElement : start;
    }

    function findScrollContainer(start) {
      let node = start && start.nodeType === Node.TEXT_NODE ? start.parentElement : start;
      while (node && node !== document.body && node !== document.documentElement) {
        let style = null;
        try { style = getComputedStyle(node); } catch { break; }
        if (style && /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 1) {
          return node;
        }
        node = node.parentElement;
      }
      return document.scrollingElement || document.documentElement;
    }

    function getChatViewport(root) {
      return root.closest('[data-conversation-scroll]') || findScrollContainer(root);
    }

    function matchRect(match) {
      let first = null;
      for (const range of match.ranges) {
        for (const rect of range.getClientRects()) {
          if (rect.width <= 0 || rect.height <= 0) continue;
          if (first === null) first = rect;
        }
      }
      if (first !== null) return first;
      const rect = match.ranges[0].getBoundingClientRect();
      return rect.width > 0 || rect.height > 0 ? rect : null;
    }

    function scrollMatchIntoView(match) {
      try {
        const rect = matchRect(match);
        if (!rect) return;
        const parent = matchParent(match);
        const container = findScrollContainer(parent);
        // Jump instantly like browser find, so the matching box below is measured on the final layout.
        const behavior = 'auto';
        if (container === document.body || container === document.documentElement || container === document.scrollingElement) {
          const top = rect.top + (window.pageYOffset || document.documentElement.scrollTop || 0)
            - Math.max(0, (window.innerHeight - rect.height) / 2);
          window.scrollTo({ top: Math.max(0, top), behavior });
        } else {
          const box = container.getBoundingClientRect();
          const top = container.scrollTop + (rect.top - box.top)
            - Math.max(0, (container.clientHeight - rect.height) / 2);
          container.scrollTo({ top: Math.max(0, top), behavior });
        }
      } catch { /* scrolling is best-effort */ }
    }

    function useLocaleRevision(ctx) {
      const subscribe = useCallback((listener) => ctx.locale.subscribe(listener), [ctx]);
      const getSnapshot = useCallback(() => {
        const snapshot = ctx.locale.getSnapshot();
        return `${snapshot.active}:${snapshot.revision}`;
      }, [ctx]);
      useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
    }

    function SearchIcon({ size = 16 }) {
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round',
        strokeLinejoin: 'round', 'aria-hidden': true,
      },
      h('circle', { cx: 11, cy: 11, r: 7 }),
      h('path', { d: 'm20 20-3.5-3.5' }));
    }

    function ArrowIcon({ up = false, size = 15 }) {
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round',
        strokeLinejoin: 'round', 'aria-hidden': true,
      },
      h('path', { d: up ? 'M12 19V5M5 12l7-7 7 7' : 'M12 5v14M5 12l7 7 7-7' }));
    }

    function CloseIcon({ size = 15 }) {
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round',
        'aria-hidden': true,
      },
      h('path', { d: 'M6 6l12 12M18 6 6 18' }));
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);
        const store = createFindStore();
        const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform || '');
        const shortcutLabel = isMac ? '⌘F' : 'Ctrl+F';

        ctx.effect(() => {
          const offZh = ctx.locale.register(NS, 'zh', ZH);
          const offEn = ctx.locale.register(NS, 'en', EN);
          return () => { offZh(); offEn(); };
        }, 'dsh-chat-find-plus: dictionaries');

        const onGlobalKeyDown = (event) => {
          if (event.defaultPrevented) return;
          if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
          if (event.isComposing) return;
          if (!(event.code === 'KeyF' || String(event.key).toLowerCase() === 'f')) return;
          const active = document.activeElement;
          if (active && active.closest && active.closest('[data-dsh-chat-find-ui]')) {
            // Ctrl+F inside the find bar focuses/selects its input instead of opening native find.
            event.preventDefault();
            event.stopPropagation();
            if (active.tagName === 'INPUT') {
              active.select();
            } else {
              store.open('');
            }
            return;
          }
          if (document.querySelector('[role="dialog"][aria-modal="true"], dialog[open]')) return;
          const editable = active && active.closest && active.closest(
            'input, textarea, select, .monaco-editor, .cm-editor, [contenteditable="true"]',
          );
          if (editable && !editable.closest('[data-composer-input]') && !editable.closest('[data-chat-flow]')) {
            return;
          }
          if (!findChatRoot()) return;
          event.preventDefault();
          event.stopPropagation();
          store.open(selectedChatText());
        };
        ctx.effect(() => {
          window.addEventListener('keydown', onGlobalKeyDown, true);
          return () => window.removeEventListener('keydown', onGlobalKeyDown, true);
        }, 'dsh-chat-find-plus: Ctrl+F shortcut');

        function HeaderTrigger() {
          useLocaleRevision(ctx);
          const state = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
          const label = t('open.aria');
          return h('button', {
            type: 'button',
            className: 'dsh-chat-find-header-btn',
            title: t('open.title', { shortcut: shortcutLabel }),
            'aria-label': label,
            'aria-keyshortcuts': 'Control+F Meta+F',
            'aria-expanded': state.open,
            'data-open': state.open ? 'true' : 'false',
            onMouseDown: (event) => { if (event.button === 0) event.preventDefault(); },
            onClick: () => store.open(selectedChatText()),
          }, h(SearchIcon, { size: 16 }));
        }

        function SearchBar({ seed, openTick }) {
          useLocaleRevision(ctx);
          const [query, setQuery] = useState(seed || '');
          const [caseSensitive, setCaseSensitive] = useState(false);
          const [total, setTotal] = useState(0);
          const [active, setActive] = useState(0);
          const [truncated, setTruncated] = useState(false);
          const [anchor, setAnchor] = useState(null);
          const [spotlight, setSpotlight] = useState(null);
          const inputRef = useRef(null);
          const restoreFocusRef = useRef(null);
          const matchesRef = useRef([]);
          const activeRef = useRef(0);
          const searchTimerRef = useRef(0);
          const jumpTimerRef = useRef(0);
          const spotlightTimerRef = useRef(0);
          const runSearchRef = useRef(null);

          const showSpotlightFor = useCallback((match) => {
            window.requestAnimationFrame(() => {
              const rect = matchRect(match);
              if (!rect) return;
              setSpotlight({
                top: Math.round(rect.top - 3),
                left: Math.round(rect.left - 3),
                width: Math.round(rect.width + 6),
                height: Math.round(rect.height + 6),
              });
              window.clearTimeout(spotlightTimerRef.current);
              spotlightTimerRef.current = window.setTimeout(() => setSpotlight(null), 2200);
            });
          }, []);

          const runSearch = useCallback((options = {}) => {
            const q = query.trim();
            const root = q ? findChatRoot() : null;
            let matches = [];
            let wasTruncated = false;
            if (root) {
              const result = collectMatches(root, q, caseSensitive);
              matches = result.matches;
              wasTruncated = result.truncated;
            }

            const hint = Number.isInteger(options.targetIndex)
              ? options.targetIndex
              : (options.preserveActive === true ? activeRef.current : 0);
            const next = matches.length ? Math.max(0, Math.min(hint, matches.length - 1)) : 0;

            matchesRef.current = matches;
            activeRef.current = next;
            setTotal(matches.length);
            setTruncated(wasTruncated);
            setActive(next);
            applyHighlights(matches, next);

            if (!options.autoScroll || matches.length === 0) return;
            const match = matches[next];
            const targetRoot = findChatRoot() || root;
            const revealed = targetRoot ? revealMatch(match, targetRoot) : false;
            const scrollNow = () => {
              const current = matchesRef.current[activeRef.current];
              if (current) {
                scrollMatchIntoView(current);
                showSpotlightFor(current);
              }
            };
            window.clearTimeout(jumpTimerRef.current);
            if (revealed) {
              jumpTimerRef.current = window.setTimeout(() => {
                if (runSearchRef.current) {
                  runSearchRef.current({ preserveActive: true, autoScroll: false, targetIndex: next });
                }
                requestAnimationFrame(scrollNow);
              }, REVEAL_WAIT_MS);
            } else {
              requestAnimationFrame(scrollNow);
            }
          }, [query, caseSensitive, showSpotlightFor]);
          runSearchRef.current = runSearch;

          const jumpTo = useCallback((delta) => {
            const matches = matchesRef.current;
            if (matches.length === 0) return;
            const next = ((activeRef.current + delta) % matches.length + matches.length) % matches.length;
            activeRef.current = next;
            setActive(next);
            applyHighlights(matches, next);

            const root = findChatRoot();
            const match = matches[next];
            const revealed = root ? revealMatch(match, root) : false;
            const scrollNow = () => {
              const current = matchesRef.current[activeRef.current];
              if (current) {
                scrollMatchIntoView(current);
                showSpotlightFor(current);
              }
            };
            window.clearTimeout(jumpTimerRef.current);
            if (revealed) {
              jumpTimerRef.current = window.setTimeout(() => {
                if (runSearchRef.current) {
                  runSearchRef.current({ preserveActive: true, autoScroll: false, targetIndex: next });
                }
                requestAnimationFrame(scrollNow);
              }, REVEAL_WAIT_MS);
            } else {
              requestAnimationFrame(scrollNow);
            }
          }, [showSpotlightFor]);

          // Keep the bar anchored to the visible conversation viewport, not the raw window:
          // the tabbed header, Windows titlebar inset and an open right sidebar must not be covered.
          useEffect(() => {
            const updateAnchor = () => {
              const root = findChatRoot();
              if (!root) {
                setAnchor(null);
                return;
              }
              const viewport = getChatViewport(root);
              const rect = viewport.getBoundingClientRect();
              if (rect.width < 80 || rect.height < 80) {
                setAnchor(null);
                return;
              }
              const narrow = rect.width < 640;
              const width = Math.min(430, Math.max(250, Math.round(rect.width - (narrow ? 20 : 32))));
              const left = Math.round(Math.max(rect.left + 8, rect.right - width - (narrow ? 10 : 16)));
              const top = Math.round(Math.max(rect.top + 8, rect.top + 12));
              setAnchor({ top, left, width });
            };
            updateAnchor();
            const timer = window.setTimeout(updateAnchor, 60);
            window.addEventListener('resize', updateAnchor);
            let resizeObserver = null;
            const root = findChatRoot();
            if (root && typeof ResizeObserver !== 'undefined') {
              try {
                resizeObserver = new ResizeObserver(updateAnchor);
                resizeObserver.observe(getChatViewport(root));
              } catch { resizeObserver = null; }
            }
            return () => {
              window.clearTimeout(timer);
              window.removeEventListener('resize', updateAnchor);
              if (resizeObserver) resizeObserver.disconnect();
            };
          }, []);

          // Remember what had focus before the bar opened and return it on close.
          useEffect(() => {
            restoreFocusRef.current = document.activeElement instanceof HTMLElement
              ? document.activeElement
              : null;
            return () => {
              window.setTimeout(() => {
                const previous = restoreFocusRef.current;
                if (previous && previous.isConnected && previous !== document.body && typeof previous.focus === 'function') {
                  try {
                    previous.focus({ preventScroll: true });
                    return;
                  } catch { /* fall through to the transcript */ }
                }
                const root = findChatRoot();
                if (!root) return;
                const scroller = root.closest('[data-conversation-scroll]') || findScrollContainer(root);
                if (scroller && scroller.tabIndex === -1) {
                  try { scroller.focus({ preventScroll: true }); } catch { /* best-effort */ }
                }
              }, 0);
            };
          }, []);

          // Run a search shortly after typing or toggling "Aa".
          useEffect(() => {
            setSpotlight(null);
            window.clearTimeout(spotlightTimerRef.current);
            window.clearTimeout(jumpTimerRef.current);
            window.clearTimeout(searchTimerRef.current);
            searchTimerRef.current = window.setTimeout(() => {
              runSearch({ autoScroll: true });
            }, SEARCH_DEBOUNCE_MS);
            return () => window.clearTimeout(searchTimerRef.current);
          }, [runSearch]);

          // Opening or pressing Ctrl+F again always focuses (and selects) the input.
          useEffect(() => {
            if (seed) setQuery(seed);
            const timer = window.setTimeout(() => {
              const input = inputRef.current;
              if (input) {
                input.focus();
                input.select();
              }
            }, 20);
            return () => window.clearTimeout(timer);
          }, [openTick]);

          // Keep matches fresh while messages stream in or a fold is opened.
          useEffect(() => {
            if (!query.trim()) return undefined;
            let timer = 0;
            const observer = new MutationObserver((records) => {
              const root = findChatRoot();
              if (!root) return;
              let relevant = false;
              for (const record of records) {
                const target = record.target.nodeType === Node.ELEMENT_NODE
                  ? record.target
                  : record.target.parentElement;
                if (!target || !target.closest) continue;
                if (target.closest('[data-dsh-chat-find-ui]')) continue;
                if (!root.contains(target)) continue;
                relevant = true;
                break;
              }
              if (!relevant) return;
              window.clearTimeout(timer);
              timer = window.setTimeout(() => {
                if (runSearchRef.current) runSearchRef.current({ preserveActive: true, autoScroll: false });
              }, 160);
            });
            observer.observe(document.body, {
              subtree: true,
              childList: true,
              characterData: true,
              attributes: true,
              attributeFilter: ['hidden', 'open'],
            });
            return () => {
              observer.disconnect();
              window.clearTimeout(timer);
            };
          }, [runSearch, query]);

          // Escape closes from anywhere; clean up highlights and timers on close.
          useEffect(() => {
            const onKeyDown = (event) => {
              if (event.key === 'Escape' && !event.defaultPrevented) {
                event.preventDefault();
                store.close();
              }
            };
            window.addEventListener('keydown', onKeyDown);
            return () => window.removeEventListener('keydown', onKeyDown);
          }, []);

          useEffect(() => () => {
            window.clearTimeout(searchTimerRef.current);
            window.clearTimeout(jumpTimerRef.current);
            window.clearTimeout(spotlightTimerRef.current);
            clearHighlights();
          }, []);

          const countText = total === 0
            ? '0/0'
            : `${active + 1}/${total}${truncated ? '+' : ''}`;
          const countTitle = truncated ? t('count.truncated', { limit: MAX_MATCHES }) : undefined;
          const countAria = t('count.aria', { current: total === 0 ? 0 : active + 1, total: `${total}${truncated ? '+' : ''}` });

          const onInputKeyDown = (event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              jumpTo(event.shiftKey ? -1 : 1);
            } else if (event.key === 'Escape') {
              event.preventDefault();
              event.stopPropagation();
              store.close();
            } else if ((event.ctrlKey || event.metaKey) && String(event.key).toLowerCase() === 'f') {
              event.preventDefault();
              event.stopPropagation();
              event.currentTarget.select();
            }
          };

          const spotlightNode = spotlight
            ? h('div', {
              className: 'dsh-chat-find-spotlight',
              'data-dsh-chat-find-ui': '',
              'aria-hidden': true,
              style: {
                top: spotlight.top,
                left: spotlight.left,
                width: spotlight.width,
                height: spotlight.height,
              },
            }, h('span', { className: 'dsh-chat-find-spotlight-badge' }, `${active + 1}/${total}${truncated ? '+' : ''}`))
            : null;

          return h(React.Fragment, null, spotlightNode, h('div', {
            id: 'dsh-chat-find-panel',
            className: 'dsh-chat-find-panel',
            role: 'search',
            'aria-label': t('bar.aria'),
            'data-dsh-chat-find-ui': '',
            style: anchor ? { top: anchor.top, left: anchor.left, right: 'auto', width: anchor.width } : undefined,
          },
          h('span', { className: 'dsh-chat-find-leading', 'aria-hidden': true }, h(SearchIcon, { size: 15 })),
          h('input', {
            ref: inputRef,
            className: 'dsh-chat-find-input',
            type: 'text',
            value: query,
            placeholder: t('placeholder'),
            'aria-label': t('bar.aria'),
            spellCheck: false,
            autoComplete: 'off',
            autoCorrect: 'off',
            autoCapitalize: 'off',
            onChange: (event) => setQuery(event.target.value),
            onKeyDown: onInputKeyDown,
          }),
          h('span', {
            className: 'dsh-chat-find-count',
            role: 'status',
            'aria-live': 'polite',
            'aria-label': countAria,
            title: countTitle,
            'data-dsh-chat-find-ui': '',
          }, countText),
          h('button', {
            type: 'button',
            className: 'dsh-chat-find-btn',
            title: t('previous.title'),
            'aria-label': t('previous.aria'),
            disabled: total === 0,
            onMouseDown: (event) => { if (event.button === 0) event.preventDefault(); },
            onClick: () => jumpTo(-1),
          }, h(ArrowIcon, { up: true })),
          h('button', {
            type: 'button',
            className: 'dsh-chat-find-btn',
            title: t('next.title'),
            'aria-label': t('next.aria'),
            disabled: total === 0,
            onMouseDown: (event) => { if (event.button === 0) event.preventDefault(); },
            onClick: () => jumpTo(1),
          }, h(ArrowIcon)),
          h('span', { className: 'dsh-chat-find-divider', 'aria-hidden': true }),
          h('button', {
            type: 'button',
            className: 'dsh-chat-find-btn',
            title: t('case.title'),
            'aria-label': t('case.aria'),
            'aria-pressed': caseSensitive,
            'data-active': caseSensitive ? 'true' : 'false',
            onMouseDown: (event) => { if (event.button === 0) event.preventDefault(); },
            onClick: () => setCaseSensitive((value) => !value),
          }, h('span', { className: 'dsh-chat-find-case', 'aria-hidden': true }, 'Aa')),
          h('button', {
            type: 'button',
            className: 'dsh-chat-find-btn',
            title: t('close.title'),
            'aria-label': t('close.aria'),
            onClick: () => store.close(),
          }, h(CloseIcon))));
        }

        function OverlayHost() {
          useLocaleRevision(ctx);
          const state = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
          return h(React.Fragment, null,
            h('style', { 'data-dsh-chat-find-style': '' }, CSS),
            state.open
              ? h(SearchBar, { seed: state.seed, openTick: state.openTick })
              : null);
        }

        ctx.slots.inject('conversation.session.header.utilities', () => ctx.slots.register({
          name: 'conversation.session.header.utilities',
          id: 'dsh-chat-find-plus:header-trigger',
          order: 5,
          registrant: 'dsh-chat-find-plus',
          label: () => t('open.aria'),
        }, HeaderTrigger));

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'dsh-chat-find-plus:find-bar',
          order: 12,
          registrant: 'dsh-chat-find-plus',
        }, OverlayHost));
      },
    };
  },
});
