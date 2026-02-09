export type TouchDir = { left: boolean; right: boolean; up: boolean; down: boolean };

export function createTouchControls(container: HTMLElement) {
  const dir: TouchDir = { left: false, right: false, up: false, down: false };

  // simple on-screen dpad
  const wrap = document.createElement('div');
  wrap.style.position = 'absolute';
  wrap.style.left = '12px';
  wrap.style.bottom = '12px';
  wrap.style.display = 'grid';
  wrap.style.gridTemplateColumns = '52px 52px 52px';
  wrap.style.gridTemplateRows = '52px 52px 52px';
  wrap.style.gap = '8px';
  wrap.style.zIndex = '10';
  wrap.style.userSelect = 'none';
  wrap.style.touchAction = 'none';

  function mk(label: string) {
    const b = document.createElement('button');
    b.textContent = label;
    b.style.width = '52px';
    b.style.height = '52px';
    b.style.borderRadius = '16px';
    b.style.border = '1px solid rgba(255,255,255,0.18)';
    b.style.background = 'rgba(0,0,0,0.35)';
    b.style.color = 'rgba(255,255,255,0.92)';
    b.style.fontWeight = '900';
    b.style.fontSize = '18px';
    return b;
  }

  const empty1 = document.createElement('div');
  const empty2 = document.createElement('div');
  const empty3 = document.createElement('div');
  const empty4 = document.createElement('div');

  const up = mk('▲');
  const left = mk('◀');
  const down = mk('▼');
  const right = mk('▶');

  wrap.append(empty1, up, empty2, left, empty3, right, empty4, down, document.createElement('div'));

  function bind(btn: HTMLButtonElement, key: keyof TouchDir) {
    const on = () => (dir[key] = true);
    const off = () => (dir[key] = false);

    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      on();
      btn.setPointerCapture((e as PointerEvent).pointerId);
    });
    btn.addEventListener('pointerup', (e) => {
      e.preventDefault();
      off();
    });
    btn.addEventListener('pointercancel', off);
    btn.addEventListener('pointerleave', off);
  }

  bind(up, 'up');
  bind(down, 'down');
  bind(left, 'left');
  bind(right, 'right');

  container.appendChild(wrap);

  return {
    dir,
    destroy() {
      wrap.remove();
    },
  };
}
