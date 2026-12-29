const switcher = document.querySelector('.switcher');
const buttons = [...switcher.querySelectorAll('button')];
const status = document.getElementById('comparison-status');
const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting && !entry.target.hidden) {
      entry.target.classList.add('playing');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: .25 });

function show(mode, announce = false) {
  for (const button of buttons) {
    const selected = button.dataset.mode === mode;
    const panel = document.getElementById(button.dataset.mode);
    button.setAttribute('aria-pressed', String(selected));
    panel.hidden = !selected;
    if (observer) {
      panel.classList.remove('playing');
      if (selected) observer.observe(panel);
      else observer.unobserve(panel);
    }
  }
  if (announce) status.textContent = document.getElementById(mode + '-title').textContent;
}

show(location.hash === '#after' ? 'after' : 'before');
switcher.hidden = false;
switcher.addEventListener('click', event => {
  const button = event.target.closest('button[data-mode]');
  if (button && button.getAttribute('aria-pressed') === 'false') show(button.dataset.mode, true);
});
