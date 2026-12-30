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
