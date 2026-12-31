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
  let reportEmail = '';

  // Demonstration records only. No customer data or network request is used.
  function sampleRecords() {
    const today = new Date();
    return Array.from({ length: 28 }, (_, i) => {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const day = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
      return { date: day, reference: 'SAMPLE-' + String(i + 1).padStart(4, '0'), customer: 'Sample customer ' + (i + 1), account: 'SAMPLE-' + String(i + 1).padStart(3, '0'), paymethod: i % 2 ? 'TRANSFER' : 'CASH', amount: 5000 + i * 750, status: i % 4 === 0 ? 'Pending' : 'Posted' };
    });
  }
  function cells(record) {
    return [record.date, record.reference, record.customer, record.account, record.paymethod, money.format(record.amount), record.status];
  }
  function rowFor(record) {
    const row = document.createElement('tr');
    cells(record).forEach(value => { const cell = document.createElement('td'); cell.textContent = value; row.appendChild(cell); });
    return row;
  }
  function render() {
    body.replaceChildren();
    const totalPages = Math.ceil(records.length / perPage);
    if (!records.length) {
      const row = document.createElement('tr');
      const cell = document.createElement('td');
      cell.colSpan = 7; cell.className = 'report-empty'; cell.textContent = 'No sample deposits match these filters.';
      row.appendChild(cell); body.appendChild(row);
    } else {
      records.slice((page - 1) * perPage, page * perPage).forEach(record => body.appendChild(rowFor(record)));
    }
    find('report-count').textContent = records.length + (records.length === 1 ? ' sample record' : ' sample records');
    find('report-page-info').textContent = 'Page ' + (totalPages ? page : 0) + ' of ' + totalPages;
    prev.disabled = page <= 1 || !totalPages;
    next.disabled = page >= totalPages;
    print.disabled = !records.length;
    exportButton.disabled = !records.length;
  }
  function invalidateReport() {
    if (!reportEmail) return;
    records = [];
    reportEmail = '';
    page = 1;
    message.textContent = 'Filters changed. Generate the report again to see sample records.';
    render();
  }
  form.addEventListener('input', invalidateReport);
  form.addEventListener('change', invalidateReport);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const start = find('report-start').value;
    const end = find('report-end').value;
    if (start > end) { message.textContent = 'Start date must be on or before end date.'; return; }
    const method = find('report-paymethod').value;
    reportEmail = find('report-marketer').value.trim();
    records = sampleRecords().filter(record => record.date >= start && record.date <= end && (method === 'ALL' || record.paymethod === method));
    page = 1;
    message.textContent = 'Showing sample data for ' + (reportEmail === 'ALL' ? 'all marketers' : reportEmail) + '. No live deposit records have been loaded.';
    render();
  });
  prev.addEventListener('click', () => { if (page > 1) { page--; render(); } });
  next.addEventListener('click', () => { if (page < Math.ceil(records.length / perPage)) { page++; render(); } });
  exportButton.addEventListener('click', () => {
    if (!records.length) return;
    const escape = value => {
      let text = String(value);
      if (/^[\s]*[=+@\-\t\r]/.test(text)) text = "'" + text;
      return '"' + text.replace(/"/g, '""') + '"';
    };
    const lines = [['SAMPLE DATA - not live deposits'], ['Marketer', reportEmail], ['Date', 'Reference', 'Customer', 'Account number', 'Pay method', 'Amount', 'Status'], ...records.map(cells)];
    const blob = new Blob(['\ufeff' + lines.map(row => row.map(escape).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'sample-marketer-deposits.csv'; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  print.addEventListener('click', () => {
    if (!records.length) return;
    const frame = document.createElement('iframe');
    frame.style.cssText = 'position:fixed;width:0;height:0;border:0';
    document.body.appendChild(frame);
    const doc = frame.contentDocument;
    const title = doc.createElement('h1'); title.textContent = 'Sample deposit report'; doc.body.appendChild(title);
    const note = doc.createElement('p'); note.textContent = 'Sample data — not live deposits. Marketer: ' + reportEmail; doc.body.appendChild(note);
    const table = document.createElement('table');
    const header = workspace.querySelector('.report-table thead').cloneNode(true); table.appendChild(header);
    const rows = doc.createElement('tbody'); records.forEach(record => rows.appendChild(rowFor(record))); table.appendChild(rows); doc.body.appendChild(table);
    const style = doc.createElement('style'); style.textContent = 'body{font:12px Arial;color:#172c4b;padding:20px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #dbe4ef;padding:7px;text-align:left}th{background:#edf4fb}'; doc.head.appendChild(style);
    frame.contentWindow.focus(); frame.contentWindow.print();
    setTimeout(() => frame.remove(), 1000);
  });
}
