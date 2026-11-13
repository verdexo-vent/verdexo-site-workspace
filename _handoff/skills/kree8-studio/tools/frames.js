// Scroll position helper used by step scripts: window.__k8go(fraction) scrolls the real scroller.
window.__k8root = (() => { const c = [...document.querySelectorAll("*")].filter((e) => { const s = getComputedStyle(e); return /(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 200; }).sort((a, b) => b.scrollHeight - a.scrollHeight); return document.documentElement.scrollHeight > innerHeight + 200 ? null : c[0] || null; })();
window.__k8H = window.__k8root ? window.__k8root.scrollHeight : document.documentElement.scrollHeight;
window.__k8go = (y) => (window.__k8root ? (window.__k8root.scrollTop = y) : scrollTo(0, y));
window.__k8H
