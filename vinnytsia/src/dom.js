// Small tools for the screens of the phone.
export const $ = (q, e = document) => e.querySelector(q);
export const put = (e, s) => { if (e.textContent !== s) e.textContent = s; };
/** h('button.round#stop', { on: f, html: svg, label: 'words for those who do not see it', data: { a: 1 } }, ...children); empty children are left out. */
export const h = (tag, o = {}, ...kids) => {
  const [, name, rest] = /^([a-z0-9]+)(.*)$/.exec(tag), e = document.createElement(name); for (const [, k, v] of rest.matchAll(/([.#])([\w-]+)/g)) if (k === '.') e.classList.add(v); else e.id = v; if (name === 'button') e.type = 'button';
  if (o.html) e.innerHTML = o.html; if (o.label) { e.setAttribute('aria-label', o.label); if (name === 'button') e.title = o.label; } for (const k in o.data || {}) e.dataset[k] = o.data[k]; for (const k in o.set || {}) e.setAttribute(k, o.set[k]); if (o.on) e.addEventListener('click', v => { o.on(v); if (v.detail) e.blur(); });
  e.append(...kids.flat().filter(k => k !== null && k !== undefined && k !== false && k !== '')); return e;
};
/** Tells whether a finger or the button of the mouse is on this element now, or was a moment ago: the click comes a little after. (`:active` comes late under a finger, or never.) */
export const pressed = e => { const on = new Map(); e.addEventListener('pointerdown', ({ pointerId: id }) => { const mine = {}, up = v => { if (v.pointerId !== id) return; removeEventListener('pointerup', up); removeEventListener('pointercancel', up); setTimeout(() => { if (on.get(id) === mine) on.delete(id); }, 120); }; on.set(id, mine); addEventListener('pointerup', up); addEventListener('pointercancel', up); }); return () => on.size > 0; };
/** A row that is wider than the screen also goes sideways under a plain wheel, and under a mouse that pulls it. */
export const slides = e => {
  e.addEventListener('wheel', v => { if (Math.abs(v.deltaY) > Math.abs(v.deltaX) && e.scrollWidth > e.clientWidth) { e.scrollLeft += v.deltaY; v.preventDefault(); } }, { passive: false });
  let far = false; e.addEventListener('pointerdown', v => { // the window is listened to only while the button is down: these rows are made anew many times
    if (v.pointerType !== 'mouse') return; const x = v.clientX, l = e.scrollLeft, go = w => { if (w.pointerId !== v.pointerId) return; if (!w.buttons) return end(w); const d = w.clientX - x; if (Math.abs(d) > 6) far = true; if (far) e.scrollLeft = l - d; }, end = w => { if (w.pointerId !== v.pointerId) return; removeEventListener('pointermove', go); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); setTimeout(() => { far = false; }, 0); }; addEventListener('pointermove', go); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  });
  e.addEventListener('click', v => { if (far) { v.stopPropagation(); v.preventDefault(); } }, true); return e;
};
