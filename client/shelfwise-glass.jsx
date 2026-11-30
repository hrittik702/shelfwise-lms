// Upstream liquid-glass @ 96b14d1532fd20517763b7aa1479091a5e4803d4 (MIT).
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { GlassLayer } from './liquid-glass/glass-layer';

const hosts = [...document.querySelectorAll('[data-glass-host]')];
const accessibility = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active), (prefers-reduced-transparency: reduce)');
let root;

function updateGlass() {
  if (accessibility.matches) {
    root?.unmount();
    root = undefined;
    return;
  }
  root ??= createRoot(document.createElement('div'));
  root.render(hosts.map((host, index) => {
    const clear = host.dataset.glassHost === 'clear';
    return createPortal(
      <GlassLayer material={clear ? 'clear' : 'tinted'} backdrop={clear ? '.sw-edition' : undefined}
        tint={0.82} blur={4} swell={!clear} pull={false} />,
      host, String(index)
    );
  }));
}
if (hosts.length) {
  updateGlass();
  accessibility.addEventListener('change', updateGlass);
}
