<?php
if (empty($canViewMarketer) || empty($_SESSION['username'])) {
    http_response_code(403);
    exit;
}
$depositReference = '';
if ($canPostMarketer) {
    $organisation = getOrganisationInfo();
    $depositPrefix = is_array($organisation) ? trim((string) ($organisation['customertransaction_prefix'] ?? '')) : '';
    if ($depositPrefix !== '') {
        $depositReference = $depositPrefix . '-' . date('YmdHis') . '-' . rand(1000, 9999);
    }
}
$reportMarketers = [];
$marketerListAvailable = true;
if ($canViewDeposits && $isSuperadmin) {
    $usersResult = getUsers();
    if (isset($usersResult['data']) && is_array($usersResult['data'])) {
        foreach ($usersResult['data'] as $user) {
            $username = trim((string) ($user['username'] ?? ''));
            if (strcasecmp(trim((string) ($user['userrole'] ?? '')), 'Marketer') !== 0 || $username === '') continue;
            $name = trim(($user['firstname'] ?? '') . ' ' . ($user['lastname'] ?? ''));
            $reportMarketers[] = ['username' => $username, 'name' => $name];
        }
    } else {
        $marketerListAvailable = false;
    }
}
?>
<template id="deposit-workspace">
  <section class="deposits">
    <div class="marketer-page-label">MARKETER DEPOSITS</div>
    <?php if ($canPostMarketer): ?><section class="deposit-card" id="post-panel">
      <h2>Post Deposit</h2>
      <p>Verify the customer account and review the details before submitting.</p>
      <form id="deposit-entry" autocomplete="off">
        <input type="hidden" name="reference" id="deposit-reference" value="<?= htmlspecialchars($depositReference, ENT_QUOTES, 'UTF-8') ?>">
        <div class="deposit-fields">
          <label>Customer account number<input class="form-control" name="customeraccountnumber" id="deposit-account" required placeholder="Enter account number"></label>
          <label>Customer account name<input class="form-control" name="customeraccountname" id="deposit-name" readonly required placeholder="Verified account name"></label>
          <label>Customer balance<input class="form-control" id="deposit-balance" readonly placeholder="0.00"></label>
          <label>Amount (₦)<input class="form-control" name="depositamount" id="deposit-amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
          <label>Payment Method<select class="form-control" name="paymentmethod" id="deposit-paymentmethod" required><option value="" selected disabled>Select payment method</option><option value="CASH">CASH</option><option value="TRANSFER">TRANSFER</option></select></label>
        </div>
        <div id="deposit-status" role="status" aria-live="polite"></div>
        <div class="deposit-identity"><div><span>Account photo</span><img id="deposit-photo" src="images/assets/placeholder_user_image.jpg" alt="Customer account photo"></div><div><span>Account signature</span><img id="deposit-signature" src="images/assets/placeholder_signature.png" alt="Customer account signature"></div></div>
        <label>Description<input class="form-control" name="depositdescription" id="deposit-note" maxlength="150" required placeholder="Enter description"></label>
        <p>Deposit submission is temporarily unavailable while the backend is updated.</p>
        <button class="btn btn-primary" type="submit" name="action" value="YES" disabled>Submit Deposit</button>
        <button class="btn btn-link" type="reset">Clear</button>
      </form>
      <div id="deposit-review" hidden>
        <h3>Transaction summary</h3><p id="review-account"></p><p id="review-name"></p><p id="review-balance"></p><p id="review-amount"></p><p id="review-paymentmethod"></p><p id="review-note"></p><p id="review-action"></p>
        <button class="btn btn-primary" type="button" id="confirm-deposit">Proceed Transaction</button>
        <button class="btn btn-link" type="button" id="edit-deposit">Edit details</button>
      </div>
      <div id="deposit-result" hidden><p id="deposit-message" role="status"></p><div id="deposit-receipt"></div><button class="btn btn-primary" type="button" id="new-deposit">New Deposit</button> <button class="btn btn-outline-primary" type="button" id="print-deposit">Print Receipt</button></div>
    </section>
    <?php endif; ?>
    <?php if ($canViewDeposits): ?><section class="deposit-card" id="view-panel" hidden>
      <div class="report-heading"><div><div class="report-eyebrow">MARKETER DEPOSITS</div><h2>View Deposits</h2><p>Explore deposit activity using the filters below.</p></div><span class="report-demo-badge">Sample data</span></div>
      <div class="report-notice"><i class="fa fa-info-circle" aria-hidden="true"></i> This preview uses sample records. It is not connected to live deposits.</div>
      <form id="marketer-report-filters" class="report-filters" autocomplete="off">
        <label>Marketer
          <?php if ($isSuperadmin): ?>
            <select class="form-control" name="marketer" id="report-marketer" required>
              <option value="ALL">All marketers</option>
              <?php foreach ($reportMarketers as $marketer): ?>
                <option value="<?= htmlspecialchars($marketer['username'], ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars(($marketer['name'] ? $marketer['name'] . ' — ' : '') . $marketer['username'], ENT_QUOTES, 'UTF-8') ?></option>
              <?php endforeach; ?>
            </select>
            <small><?= !$marketerListAvailable ? 'Unable to load individual marketers. Try again later.' : (count($reportMarketers) ? 'Select all marketers or one marketer.' : 'No individual marketers found.') ?></small>
          <?php else: ?>
            <input class="form-control" type="email" name="marketer" id="report-marketer" value="<?= htmlspecialchars($_SESSION['username'], ENT_QUOTES, 'UTF-8') ?>" readonly required><small>Your signed-in email address.</small>
          <?php endif; ?>
        </label>
        <label>Payment method<select class="form-control" name="paymethod" id="report-paymethod"><option value="ALL">All</option><option value="CASH">Cash</option><option value="TRANSFER">Transfer</option></select></label>
        <label>Start date<input class="form-control" type="date" name="startdate" id="report-start" required></label>
        <label>End date<input class="form-control" type="date" name="enddate" id="report-end" required></label>
        <div class="report-filter-actions"><button class="btn btn-primary" type="submit"><i class="fa fa-search" aria-hidden="true"></i> Generate report</button></div>
      </form>
      <p class="report-message" id="report-message" role="status" aria-live="polite">Choose a date range to view sample deposits.</p>
      <div class="report-results-head"><div><h3>Deposit report</h3><span id="report-count">No report generated</span></div><div class="report-actions"><button class="btn btn-outline-primary" id="report-print" type="button" disabled><i class="fa fa-print" aria-hidden="true"></i> Print</button><button class="btn btn-outline-primary" id="report-export" type="button" disabled><i class="fa fa-download" aria-hidden="true"></i> Export</button></div></div>
      <div class="report-table-wrap"><table class="report-table"><thead><tr><th>Date</th><th>Reference</th><th>Customer</th><th>Account number</th><th>Pay method</th><th>Amount</th><th>Status</th></tr></thead><tbody id="report-rows"><tr><td colspan="7" class="report-empty">Generate a report to see sample records.</td></tr></tbody></table></div>
      <div class="report-pagination"><span id="report-page-info">Page 0 of 0</span><div><button class="btn btn-outline-primary" type="button" id="report-prev" disabled>Previous</button><button class="btn btn-outline-primary" type="button" id="report-next" disabled>Next</button></div></div>
    </section>
    <?php endif; ?>
  </section>
</template>
