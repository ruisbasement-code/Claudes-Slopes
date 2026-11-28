import { h } from '../dom';
import { ICONS } from '../art';

/** Shared chrome for full-screen glass panels. */
export function panel(title: string, onBack: () => void, body: HTMLElement, extraHead?: HTMLElement): HTMLElement {
  return h('div.cs-screen', null,
    h('div.cs-backdrop'),
    h('div.cs-panel', null,
      h('div.cs-panel-head', null,
        h('button.cs-icon-btn', { type: 'button', 'aria-label': 'Back', html: ICONS.back, onclick: onBack }),
        h('h2', null, title),
        extraHead ?? null,
        h('button.cs-icon-btn', { type: 'button', 'aria-label': 'Close', html: ICONS.close, onclick: onBack }),
      ),
      body,
    ),
  );
}
