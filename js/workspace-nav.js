function toggleWorkspaceNavigation() {
  const mobile = window.matchMedia('(max-width: 768px)').matches;
  if (mobile) {
    toggleSidebar();
    document.getElementById('menutoggle-btn').setAttribute('aria-expanded', String(document.querySelector('.sidebar').classList.contains('expand')));
  } else {
    document.body.classList.toggle('nav-compact');
    document.getElementById('menutoggle-btn').setAttribute('aria-expanded', String(!document.body.classList.contains('nav-compact')));
  }
}
document.getElementById('menutoggle-btn').setAttribute('aria-expanded', String(window.innerWidth > 768));
document.querySelector('.sidebar').addEventListener('click', event => {
  if (window.innerWidth <= 768 || !document.body.classList.contains('nav-compact')) return;
  const section = event.target.closest('.card-header a');
  if (section) {
    document.body.classList.remove('nav-compact');
    document.getElementById('menutoggle-btn').setAttribute('aria-expanded', 'true');
  }
}, true);
document.querySelectorAll('.sidebar .card-header a').forEach(link => {
  const label = link.querySelector('p');
  if (label) link.setAttribute('title', label.textContent.trim());
});
document.getElementById('dashboard')?.setAttribute('title', 'Dashboard');
document.querySelectorAll('.deposit-nav button').forEach(button => button.setAttribute('title', button.textContent.trim()));

// Vary the brand's small gestures without repeating an effect until the set is exhausted.
(() => {
  const brand = document.querySelector('.sb-brand');
  const icon = brand?.querySelector('i');
  const name = brand?.querySelector('.sb-brand-name');
  const accent = brand?.querySelector('b');
  if (!icon || !name || !accent || !icon.animate) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const effects = [
    [icon, [{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(0)'}]],
    [icon, [{transform:'rotate(0)'},{transform:'rotate(-9deg)'},{transform:'rotate(7deg)'},{transform:'rotate(0)'}]],
    [icon, [{transform:'scale(1)'},{transform:'scale(1.15)'},{transform:'scale(1)'}]],
    [icon, [{transform:'translateX(0)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}]],
    [icon, [{transform:'rotate(0)'},{transform:'rotate(8deg)'},{transform:'rotate(0)'}]],
    [icon, [{transform:'scale(1)'},{transform:'scale(.9,1.1)'},{transform:'scale(1)'}]],
    [icon, [{opacity:1},{opacity:.7},{opacity:1}]],
    [name, [{transform:'translateY(0)'},{transform:'translateY(-2px)'},{transform:'translateY(0)'}]],
    [name, [{transform:'scale(1)'},{transform:'scale(1.035)'},{transform:'scale(1)'}]],
    [name, [{letterSpacing:'-.6px'},{letterSpacing:'.15px'},{letterSpacing:'-.6px'}]],
    [name, [{opacity:1},{opacity:.8},{opacity:1}]],
    [name, [{textShadow:'0 0 0 transparent'},{textShadow:'0 0 10px rgba(147,218,255,.75)'},{textShadow:'0 0 0 transparent'}]],
    [name, [{transform:'translateX(0)'},{transform:'translateX(2px)'},{transform:'translateX(0)'}]],
    [accent, [{transform:'translateY(0)'},{transform:'translateY(-3px)'},{transform:'translateY(0)'}]],
    [accent, [{transform:'rotate(0)'},{transform:'rotate(-7deg)'},{transform:'rotate(0)'}]],
    [accent, [{transform:'scale(1)'},{transform:'scale(1.14)'},{transform:'scale(1)'}]],
    [accent, [{color:'#99e6ff'},{color:'#fff'},{color:'#99e6ff'}]],
    [accent, [{textShadow:'0 0 0 transparent'},{textShadow:'0 0 12px rgba(153,230,255,.9)'},{textShadow:'0 0 0 transparent'}]],
    [accent, [{transform:'translateX(0)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}]],
    [accent, [{opacity:1},{opacity:.7},{opacity:1}]]
  ];
  let remaining = [];
  let last = -1;
  let timer;
  let animation;
  function stop() {
    clearTimeout(timer);
    if (animation) animation.cancel();
    animation = null;
  }
  function schedule() {
    stop();
    if (document.hidden || reduced.matches) return;
    timer = setTimeout(play, 3000 + Math.random() * 3000);
  }
  function play() {
    if (document.hidden || reduced.matches) return;
    if (!remaining.length) {
      remaining = effects.map((_, i) => i);
      for (let i = remaining.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
      }
      if (remaining[remaining.length - 1] === last) [remaining[0], remaining[remaining.length - 1]] = [remaining[remaining.length - 1], remaining[0]];
    }
    last = remaining.pop();
    const [element, frames] = effects[last];
    animation = element.animate(frames, { duration: 1000 + Math.random() * 500, easing: 'ease-in-out' });
    animation.finished.then(schedule, () => {});
  }
  document.addEventListener('visibilitychange', schedule);
  if (reduced.addEventListener) reduced.addEventListener('change', schedule);
  else if (reduced.addListener) reduced.addListener(schedule);
  schedule();
})();
