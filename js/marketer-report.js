function initMarketerReport(workspace) {
  const find = id => workspace.querySelector('#' + id);
  const form = find('marketer-report-filters');
  const body = find('report-rows');
  const message = find('report-message');
  const print = find('report-print');
  const exportButton = find('report-export');
  const prev = find('report-prev');
  const next = find('report-next');
  const perPage = 10;
  const money = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' });
  let records = [];
  let page = 1;
  let reportFilters = null;
  let requestId = 0;
  let hasReport = false;

  function cells(record) {
    const value = record.credit;
    const amount = value !== null && value !== '' && Number.isFinite(Number(value)) ? money.format(Number(value)) : '—';
    return [record.transactiondate, record.reference, record.accountname, record.accountnumber, record.paymentmethod, amount, record.description].map(value => value == null || value === '' ? '—' : String(value));
  }
  function rowFor(record, doc = document) {
    const row = doc.createElement('tr');
    cells(record).forEach(value => { const cell = doc.createElement('td'); cell.textContent = value; row.appendChild(cell); });
    return row;
  }
  function render(emptyText = 'No deposits found for these filters.') {
    body.replaceChildren();
    const totalPages = Math.ceil(records.length / perPage);
    if (!records.length) {
      const row = document.createElement('tr');
      const cell = document.createElement('td');
      cell.colSpan = 7; cell.className = 'report-empty'; cell.textContent = emptyText;
      row.appendChild(cell); body.appendChild(row);
    } else {
      records.slice((page - 1) * perPage, page * perPage).forEach(record => body.appendChild(rowFor(record)));
    }
    find('report-count').textContent = hasReport ? records.length + (records.length === 1 ? ' record' : ' records') : 'No report generated';
    find('report-page-info').textContent = 'Page ' + (totalPages ? page : 0) + ' of ' + totalPages;
    prev.disabled = page <= 1 || !totalPages;
    next.disabled = page >= totalPages;
    print.disabled = !records.length;
    exportButton.disabled = !records.length;
  }
  function invalidateReport() {
    requestId++;
    records = [];
    reportFilters = null;
    hasReport = false;
    page = 1;
    message.textContent = 'Filters changed. Generate the report again.';
    render('Generate a report to see deposits.');
  }
  form.addEventListener('input', invalidateReport);
  form.addEventListener('change', invalidateReport);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const filters = {
      startdate: find('report-start').value,
      enddate: find('report-end').value,
      paymentmethod: find('report-paymethod').value,
      marketer: find('report-marketer').value.trim()
    };
    if (filters.startdate > filters.enddate) { invalidateReport(); message.textContent = 'Start date must be on or before end date.'; return; }
    const currentRequest = ++requestId;
    records = [];
    reportFilters = null;
    hasReport = false;
    page = 1;
    render('Loading report…');
    message.textContent = 'Loading report…';
    try {
      const params = new URLSearchParams(filters);
      const response = await fetch('scripts/fetchmarketerdeposits.php', { method: 'POST', body: params, credentials: 'same-origin' });
      if (!response.ok) throw new Error('The report service is unavailable.');
      const result = await response.json();
      if (currentRequest !== requestId) return;
      if (!result || typeof result !== 'object') throw new Error('The report service returned an unexpected response.');
      if (result.status === true && Array.isArray(result.data)) {
        if (result.data.some(record => !record || typeof record !== 'object' || Array.isArray(record))) throw new Error('The report service returned an unexpected response.');
        records = result.data;
      } else if (result.status === false && Number(result.code) === 204 && Array.isArray(result.data) && result.data.length === 0) {
        records = [];
      } else {
        throw new Error(typeof result.message === 'string' && result.message ? result.message : 'The report could not be loaded.');
      }
      reportFilters = filters;
      hasReport = true;
      message.textContent = records.length ? 'Report loaded.' : 'No deposits found for these filters.';
      render();
    } catch (error) {
      if (currentRequest !== requestId) return;
      message.textContent = error.message || 'The report could not be loaded. Please try again.';
      render('Unable to load the report.');
    }
  });
  prev.addEventListener('click', () => { if (page > 1) { page--; render(); } });
  next.addEventListener('click', () => { if (page < Math.ceil(records.length / perPage)) { page++; render(); } });
  exportButton.addEventListener('click', () => {
    if (!records.length || !reportFilters) return;
    const escape = value => {
      let text = String(value);
      if (/^[\s]*[=+@\-\t\r]/.test(text)) text = "'" + text;
      return '"' + text.replace(/"/g, '""') + '"';
    };
    const lines = [['Marketer', reportFilters.marketer], ['Payment method', reportFilters.paymentmethod], ['From', reportFilters.startdate, 'To', reportFilters.enddate], ['Date', 'Reference', 'Customer', 'Account number', 'Payment method', 'Amount', 'Description'], ...records.map(cells)];
    const blob = new Blob(['\ufeff' + lines.map(row => row.map(escape).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'marketer-deposits.csv'; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  print.addEventListener('click', () => {
    if (!records.length || !reportFilters) return;
    const frame = document.createElement('iframe');
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0';
    document.body.appendChild(frame);
    const doc = frame.contentDocument;
    const title = doc.createElement('h1'); title.textContent = 'Marketer deposit report'; doc.body.appendChild(title);
    const note = doc.createElement('p'); note.textContent = 'Marketer: ' + reportFilters.marketer + ' | Payment method: ' + reportFilters.paymentmethod + ' | ' + reportFilters.startdate + ' to ' + reportFilters.enddate; doc.body.appendChild(note);
    const table = doc.createElement('table');
    table.appendChild(workspace.querySelector('.report-table thead').cloneNode(true));
    const rows = doc.createElement('tbody'); records.forEach(record => rows.appendChild(rowFor(record, doc))); table.appendChild(rows); doc.body.appendChild(table);
    const style = doc.createElement('style'); style.textContent = 'body{font:12px Arial;color:#172c4b;padding:20px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #dbe4ef;padding:7px;text-align:left}th{background:#edf4fb}'; doc.head.appendChild(style);
    frame.contentWindow.focus(); frame.contentWindow.print();
    setTimeout(() => frame.remove(), 1000);
  });
}
