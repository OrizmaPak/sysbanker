(() => {
  const panel = document.getElementById('sysmainpanel');
  const workspace = document.getElementById('deposit-workspace').content.cloneNode(true).firstElementChild;
  const entry = workspace.querySelector('#deposit-entry');
  const review = workspace.querySelector('#deposit-review');
  const money = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });

  function showPage(page) {
    if (!panel.contains(workspace)) panel.replaceChildren(workspace);
    for (const button of document.querySelectorAll('[data-page]')) {
      if (button.dataset.page === page) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    workspace.querySelector('#post-panel').hidden = page !== 'post';
    workspace.querySelector('#view-panel').hidden = page !== 'view';
    if (document.querySelector('.sidebar.expand')) toggleSidebar();
  }

  for (const parent of [workspace, document.querySelector('.deposit-nav')].filter(Boolean)) {
    parent.addEventListener('click', event => {
      const button = event.target.closest('button[data-page]');
      if (button) showPage(button.dataset.page);
    });
  }
  entry.addEventListener('submit', event => {
    event.preventDefault();
    review.querySelector('#review-account').textContent = 'Account ' + entry.querySelector('#deposit-account').value;
    review.querySelector('#review-amount').textContent = money.format(entry.querySelector('#deposit-amount').valueAsNumber);
    review.querySelector('#review-note').textContent = entry.querySelector('#deposit-note').value;
    entry.hidden = true;
    review.hidden = false;
    review.querySelector('#edit-deposit').focus();
  });
  review.querySelector('#edit-deposit').addEventListener('click', () => {
    review.hidden = true;
    entry.hidden = false;
    entry.querySelector('input').focus();
  });
  const open = document.getElementById('open-marketer-dashboard');
  if (open) open.addEventListener('click', () => showPage('post'));
  if (document.currentScript.dataset.autoOpen === '1') showPage('post');
})();
