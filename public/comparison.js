const switcher = document.querySelector('.switcher');
const buttons = [...switcher.querySelectorAll('button')];
const status = document.getElementById('comparison-status');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current;
let transition;

function show(mode, announce = false) {
  for (const button of buttons) {
    const selected = button.dataset.mode === mode;
    button.setAttribute('aria-pressed', String(selected));
    document.getElementById(button.dataset.mode).hidden = !selected;
  }
  if (announce) status.textContent = document.getElementById(mode + '-title').textContent;
}

current = location.hash === '#after' ? 'after' : 'before';
show(current);
switcher.hidden = false;

switcher.addEventListener('click', event => {
  const button = event.target.closest('button[data-mode]');
  if (!button || button.dataset.mode === current) return;

  current = button.dataset.mode;
  const next = current;
  transition?.skipTransition();
  const update = () => {
    if (current === next) show(next, true);
  };

  if (reduceMotion.matches || typeof document.startViewTransition !== 'function') {
    update();
    return;
  }
  const active = document.startViewTransition(update);
  transition = active;
  active.ready.catch(() => {});
  const finish = () => {
    if (transition === active) transition = undefined;
  };
  active.finished.then(finish, finish);
});
