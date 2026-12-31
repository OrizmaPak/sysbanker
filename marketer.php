<?php
if (empty($canViewMarketer) || empty($_SESSION['username'])) {
    http_response_code(403);
    exit;
}
$depositPrefix = $canPostMarketer ? (getOrganisationInfo()['customertransaction_prefix'] ?? '') : '';
?>
<template id="deposit-workspace">
  <section class="deposits">
    <div class="marketer-page-label">MARKETER DEPOSITS</div>
    <?php if ($canPostMarketer): ?><section class="deposit-card" id="post-panel">
      <h2>Post Deposit</h2>
      <p>Verify the customer account and review the details before submitting.</p>
      <form id="deposit-entry" autocomplete="off" data-prefix="<?= htmlspecialchars($depositPrefix, ENT_QUOTES, 'UTF-8') ?>">
        <label>Transaction reference<input class="form-control" name="reference" id="deposit-reference" readonly required></label>
        <div class="deposit-fields">
          <label>Customer account number<input class="form-control" name="customeraccountnumber" id="deposit-account" required placeholder="Enter account number"></label>
          <label>Customer account name<input class="form-control" name="customeraccountname" id="deposit-name" readonly required placeholder="Verified account name"></label>
          <label>Customer balance<input class="form-control" id="deposit-balance" readonly placeholder="0.00"></label>
          <label>Amount (₦)<input class="form-control" name="depositamount" id="deposit-amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
        </div>
        <div id="deposit-status" role="status" aria-live="polite"></div>
        <div class="deposit-identity"><div><span>Account photo</span><img id="deposit-photo" src="images/assets/placeholder_user_image.jpg" alt="Customer account photo"></div><div><span>Account signature</span><img id="deposit-signature" src="images/assets/placeholder_signature.png" alt="Customer account signature"></div></div>
        <label>Description<input class="form-control" name="depositdescription" id="deposit-note" maxlength="150" required placeholder="Enter description"></label>
        <button class="btn btn-primary" type="submit" name="action" value="YES">Submit Deposit</button>
        <button class="btn btn-outline-primary" type="submit" name="action" value="NO">Send For Approval</button>
        <button class="btn btn-link" type="reset">Clear</button>
      </form>
      <div id="deposit-review" hidden>
        <h3>Transaction summary</h3><p id="review-reference"></p><p id="review-account"></p><p id="review-name"></p><p id="review-balance"></p><p id="review-amount"></p><p id="review-note"></p><p id="review-action"></p>
        <button class="btn btn-primary" type="button" id="confirm-deposit">Proceed Transaction</button>
        <button class="btn btn-link" type="button" id="edit-deposit">Edit details</button>
      </div>
      <div id="deposit-result" hidden><p id="deposit-message" role="status"></p><div id="deposit-receipt"></div><button class="btn btn-primary" type="button" id="new-deposit">New Deposit</button> <button class="btn btn-outline-primary" type="button" id="print-deposit">Print Receipt</button></div>
    </section>
    <?php endif; ?>
    <?php if ($canViewDeposits): ?><section class="deposit-card" id="view-panel" hidden>
      <h2>View Deposits</h2>
      <div class="history-empty"><i class="fa fa-history"></i><h3>Deposit history unavailable</h3>
      <p>Your deposit records aren’t connected yet.</p></div>
    </section>
    <?php endif; ?>
  </section>
</template>
