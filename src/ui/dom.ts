type Attrs = Record<string, any>;

/** Tiny hyperscript helper. h('div.cs-row#id', {onclick}, children...) */
export function h<K extends keyof HTMLElementTagNameMap>(
  sel: K | string,
  attrs: Attrs | null = null,
  ...children: (Node | string | null | undefined | false)[]
): HTMLElement {
  const [tagPart, ...classes] = sel.split('.');
  const [tag, id] = tagPart.split('#');
  const el = document.createElement(tag || 'div');
  if (id) el.id = id;
  if (classes.length) el.className = classes.join(' ');
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k === 'class') el.className += ' ' + v;
      else el.setAttribute(k, v === true ? '' : String(v));
    }
  }
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    el.append(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return el;
}

export function nextFrame(): Promise<void> {
  return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
}
export function wait(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/* ---------------- Form widgets ---------------- */

export function toggle(value: boolean, onChange: (v: boolean) => void): HTMLElement {
  const b = h('button.cs-toggle', { role: 'switch', 'aria-checked': String(value) });
  const set = (v: boolean) => {
    value = v;
    b.classList.toggle('is-on', v);
    b.setAttribute('aria-checked', String(v));
  };
  set(value);
  b.addEventListener('click', () => { set(!value); onChange(value); });
  return b;
}

export function segmented<T extends string>(
  options: readonly T[] | { value: T; label: string }[],
  value: T,
  onChange: (v: T) => void,
): HTMLElement & { set(v: T): void } {
  const opts = (options as any[]).map((o) => (typeof o === 'string' ? { value: o, label: o.replace(/-/g, ' ') } : o));
  const wrap = h('div.cs-seg') as HTMLElement & { set(v: T): void };
  const thumb = h('i.cs-seg-thumb');
  wrap.append(thumb);
  const btns = opts.map((o) => {
    const b = h('button', { type: 'button', onclick: () => { wrap.set(o.value); onChange(o.value); } }, o.label);
    wrap.append(b);
    return b;
  });
  wrap.set = (v: T) => {
    value = v;
    btns.forEach((b, i) => b.classList.toggle('is-on', opts[i].value === v));
    const idx = opts.findIndex((o) => o.value === v);
    const place = () => {
      const b = btns[idx];
      if (!b) { thumb.style.width = '0'; return; }
      thumb.style.left = b.offsetLeft + 'px';
      thumb.style.width = b.offsetWidth + 'px';
    };
    place();
    requestAnimationFrame(place);
  };
  // Measure once attached.
  requestAnimationFrame(() => wrap.set(value));
  new ResizeObserver(() => wrap.set(value)).observe(wrap);
  return wrap;
}

export function slider(
  value: number,
  opts: { min: number; max: number; step?: number; format?: (v: number) => string },
  onChange: (v: number) => void,
): HTMLElement & { set(v: number): void } {
  const fmt = opts.format ?? ((v: number) => String(Math.round(v * 100)) + '%');
  const input = h('input', { type: 'range', min: opts.min, max: opts.max, step: opts.step ?? 0.01, value }) as HTMLInputElement;
  const out = h('output');
  const wrap = h('div.cs-slider', null, input, out) as HTMLElement & { set(v: number): void };
  wrap.set = (v: number) => {
    input.value = String(v);
    const p = ((v - opts.min) / (opts.max - opts.min)) * 100;
    input.style.setProperty('--p', p + '%');
    out.textContent = fmt(v);
  };
  wrap.set(value);
  input.addEventListener('input', () => { const v = parseFloat(input.value); wrap.set(v); onChange(v); });
  return wrap;
}

export function row(label: string, control: Node, hint?: string): HTMLElement {
  return h('div.cs-row', null, h('div.cs-row-label', null, label, hint ? h('small', null, hint) : null), control);
}
