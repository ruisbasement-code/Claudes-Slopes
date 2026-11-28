import { h } from '../dom';
import { TILE_ART } from '../art';

export interface TileDef {
  id: string;
  title: string;
  sub: string;
  art: string;
  big?: boolean;
  onClick: () => void;
}

export function buildTileMenu(opts: { title: string; subtitle: string; tiles: TileDef[]; pause?: boolean; footer?: string }): HTMLElement {
  const grid = h('div.cs-tiles' + (opts.pause ? '.is-pause' : ''));
  opts.tiles.forEach((t, i) => {
    const tile = h('button.cs-tile' + (t.big ? '.is-big' : ''), { type: 'button', 'data-id': t.id, onclick: t.onClick },
      h('div.cs-tile-art', { html: t.art }),
      h('div.cs-tile-label', null, h('strong', null, t.title), h('span', null, t.sub)),
    );
    tile.style.transitionDelay = `${80 + i * 60}ms`;
    // Remove the stagger delay after the entrance so hovers feel instant.
    tile.addEventListener('transitionend', () => { tile.style.transitionDelay = '0ms'; }, { once: true });
    grid.append(tile);
  });
  return h('div.cs-screen.cs-menu', null,
    h('div.cs-backdrop' + (opts.pause ? '' : '.is-solid')),
    h('div.cs-menu-head', null, h('h1', null, opts.title), h('p', null, opts.subtitle)),
    opts.footer ? h('div.cs-menu-foot', null, opts.footer) : null,
    grid,
  );
}

export { TILE_ART };
