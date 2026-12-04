import { useEffect } from 'react';
import { typo } from '../content/index.js';

// Общий «типограф»: следит за текстом на любой странице (в том числе во всплывающих экранах)
// и привязывает предлоги, союзы и частицы к следующему слову неразрывным пробелом,
// чтобы они не оставались в конце строки.
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'NOSCRIPT', 'CODE']);

function fix(node) {
  const v = node.nodeValue;
  if (!v || v.length < 3) return;
  const t = typo(v);
  if (t !== v) node.nodeValue = t;
}

function walk(root) {
  if (root.nodeType === 3) {
    if (!SKIP.has(root.parentNode?.nodeName)) fix(root);
    return;
  }
  if (root.nodeType !== 1 || SKIP.has(root.nodeName)) return;
  const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (SKIP.has(n.parentNode?.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  let n = it.nextNode();
  while (n) {
    fix(n);
    n = it.nextNode();
  }
}

export function useTypographer() {
  useEffect(() => {
    let queue = new Set();
    let raf = 0;
    const flush = () => {
      raf = 0;
      const items = [...queue];
      queue = new Set();
      items.forEach((n) => n.isConnected && walk(n));
    };
    const schedule = (n) => {
      queue.add(n);
      if (!raf) raf = requestAnimationFrame(flush);
    };

    walk(document.body);
    const mo = new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === 'characterData') schedule(m.target);
        else m.addedNodes.forEach(schedule);
      }
    });
    mo.observe(document.body, { childList: true, characterData: true, subtree: true });
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
}
