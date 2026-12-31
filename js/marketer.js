(() => {
  const panel = document.getElementById('sysmainpanel');
  const workspace = document.getElementById('deposit-workspace').content.cloneNode(true).firstElementChild;
  const entry = workspace.querySelector('#deposit-entry');
  const review = workspace.querySelector('#deposit-review');
  const resultPanel = workspace.querySelector('#deposit-result');
  const money = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });

  function showPage(page) {
    if (!panel.contains(workspace)) panel.replaceChildren(workspace);
    for (const button of document.querySelectorAll('[data-page]')) {
      if (button.dataset.page === page) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    const post = workspace.querySelector('#post-panel');
    const view = workspace.querySelector('#view-panel');
    if (post) post.hidden = page !== 'post';
    if (view) view.hidden = page !== 'view';
    if (document.querySelector('.sidebar.expand')) toggleSidebar();
  }
  for (const parent of [workspace, document.querySelector('.deposit-nav')].filter(Boolean)) {
    parent.addEventListener('click', event => {
      const button = event.target.closest('button[data-page]');
      if (button) showPage(button.dataset.page);
    });
  }
  if (workspace.querySelector('#marketer-report-filters')) initMarketerReport(workspace);
  if (!entry) return;

  const field = id => workspace.querySelector('#' + id);
  const account = field('deposit-account');
  const name = field('deposit-name');
  const balance = field('deposit-balance');
  const status = field('deposit-status');
  const photo = field('deposit-photo');
  const signature = field('deposit-signature');
  const confirm = field('confirm-deposit');
  const edit = field('edit-deposit');
  let verifiedAccount = '';
  let lookupId = 0;
  let approval = 'YES';
  let submitting = false;
  let uncertain = false;

  function freshReference() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', second: '2-digit', hour12: false }).formatToParts(now);
    const part = type => parts.find(item => item.type === type).value;
    const stamp = part('year') + part('month') + part('day') + part('hour') + part('month') + part('second');
    const random = window.crypto.getRandomValues(new Uint32Array(1))[0] % 9000 + 1000;
    field('deposit-reference').value = entry.dataset.prefix + '-' + stamp + '-' + random;
  }
  function resetIdentity() {
    verifiedAccount = '';
    name.value = '';
    balance.value = '';
    photo.src = 'images/assets/placeholder_user_image.jpg';
    signature.src = 'images/assets/placeholder_signature.png';
  }
  function setImage(image, filename) {
    if (typeof filename === 'string' && filename && !filename.includes('..') && !/[\\?#:]/.test(filename) && !filename.startsWith('/')) image.src = 'images/' + filename;
  }
  function resetForm() {
    ++lookupId;
    account.value = '';
    field('deposit-amount').value = '';
    field('deposit-note').value = '';
    resetIdentity();
    freshReference();
    status.textContent = '';
    review.hidden = true;
    resultPanel.hidden = true;
    entry.hidden = false;
    uncertain = false;
    submitting = false;
    confirm.disabled = false;
    edit.disabled = false;
  }
  account.addEventListener('input', () => {
    ++lookupId;
    resetIdentity();
    status.textContent = '';
  });
  account.addEventListener('change', async () => {
    const number = account.value.trim();
    const requestId = ++lookupId;
    resetIdentity();
    if (!number) return;
    status.textContent = 'Verifying account…';
    const params = new FormData();
    params.append('accountnumber', number);
    try {
      const response = await fetch('scripts/verifycustomeraccount.php', { method: 'POST', body: params, credentials: 'same-origin' });
      if (!response.ok) throw new Error('Account verification is unavailable.');
      const result = await response.json();
      if (requestId !== lookupId || account.value.trim() !== number) return;
      if (!result.status || !result.data || !result.data.accountname) {
        status.textContent = 'No matching account found.';
        return;
      }
      verifiedAccount = number;
      name.value = result.data.accountname;
      const value = Number(result.data.balance);
      balance.value = Number.isFinite(value) ? money.format(value) : '';
      setImage(photo, result.data.userphotoname);
      setImage(signature, result.data.userphotoname2);
      status.textContent = 'Account verified.';
    } catch (_) {
      if (requestId === lookupId) status.textContent = 'Account verification is unavailable. Please try again.';
    }
  });
  entry.addEventListener('reset', event => { event.preventDefault(); resetForm(); });
  entry.addEventListener('submit', event => {
    event.preventDefault();
    if (verifiedAccount !== account.value.trim() || !name.value) {
      status.textContent = 'Verify the customer account before continuing.';
      account.focus();
      return;
    }
    const note = field('deposit-note');
    note.value = note.value.replace(/['"#\/]/g, '').trim();
    if (!note.value || !entry.reportValidity()) {
      status.textContent = 'Enter a valid description.';
      note.focus();
      return;
    }
    approval = event.submitter && event.submitter.value === 'NO' ? 'NO' : 'YES';
    field('review-reference').textContent = 'Reference: ' + field('deposit-reference').value;
    field('review-account').textContent = 'Account number: ' + verifiedAccount;
    field('review-name').textContent = 'Account name: ' + name.value;
    field('review-balance').textContent = 'Customer balance: ' + balance.value;
    field('review-amount').textContent = 'Amount: ' + money.format(field('deposit-amount').valueAsNumber);
    field('review-note').textContent = 'Description: ' + note.value;
    field('review-action').textContent = approval === 'YES' ? 'Action: Submit deposit' : 'Action: Send for approval';
    entry.hidden = true;
    review.hidden = false;
    confirm.focus();
  });
  edit.addEventListener('click', () => {
    if (submitting || uncertain) return;
    review.hidden = true;
    entry.hidden = false;
    account.focus();
  });
  confirm.addEventListener('click', async () => {
    if (submitting || uncertain || verifiedAccount !== account.value.trim()) return;
    submitting = true;
    confirm.disabled = true;
    edit.disabled = true;
    confirm.textContent = 'Submitting…';
    const params = new FormData(entry);
    params.append('approved', approval);
    try {
      const response = await fetch('scripts/transactions/customerdepositscript.php', { method: 'POST', body: params, credentials: 'same-origin' });
      if (!response.ok) throw new Error('Request failed');
      const result = await response.json();
      if (result.status === true || result.status === 1) {
        review.hidden = true;
        resultPanel.hidden = false;
        field('deposit-message').textContent = result.message || 'Deposit submitted successfully.';
        const receipt = field('deposit-receipt');
        receipt.replaceChildren();
        if (typeof result.receipt === 'string') {
          const doc = new DOMParser().parseFromString(result.receipt, 'text/html');
          doc.querySelectorAll('script,iframe,object,embed,form,link,meta,base').forEach(element => element.remove());
          doc.body.querySelectorAll('*').forEach(element => {
            for (const attr of Array.from(element.attributes)) if (/^on/i.test(attr.name) || /^(src|href|srcdoc|style)$/i.test(attr.name)) element.removeAttribute(attr.name);
          });
          receipt.append(...doc.body.childNodes);
        }
        field('print-deposit').hidden = !result.receipt;
      } else if (result.status === false || result.status === 0) {
        review.hidden = true;
        entry.hidden = false;
        status.textContent = result.message || 'The deposit was not accepted.';
      } else {
        throw new Error('Unexpected response');
      }
    } catch (_) {
      uncertain = true;
      field('review-action').textContent = 'The result could not be confirmed. Do not submit again until you check the transaction reference with an administrator.';
    } finally {
      submitting = false;
      confirm.textContent = 'Proceed Transaction';
      confirm.disabled = uncertain;
      edit.disabled = uncertain;
    }
  });
  field('new-deposit').addEventListener('click', resetForm);
  field('print-deposit').addEventListener('click', () => window.print());
  freshReference();
})();
