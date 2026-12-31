<?php
if (empty($canViewMarketer) || empty($_SESSION['username'])) {
    http_response_code(403);
    exit;
}
?>
<template id="deposit-workspace">
  <section class="deposits">
    <div class="marketer-page-label">MARKETER DEPOSITS</div>
    <?php if ($canPostMarketer): ?><section class="deposit-card" id="post-panel">
      <h2>Post Deposit</h2>
      <p>Preview only. Posting is currently unavailable.</p>
      <form id="deposit-entry" autocomplete="off">
        <div class="deposit-fields">
          <label>Account number<input class="form-control" id="deposit-account" inputmode="numeric" pattern="[0-9]+" required placeholder="Enter account number"></label>
          <label>Amount (₦)<input class="form-control" id="deposit-amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
        </div>
        <label>Description (optional)<input class="form-control" id="deposit-note" maxlength="200" placeholder="Add a short note"></label>
        <button class="btn btn-primary" type="submit">Review deposit</button>
        <button class="btn btn-link" type="reset">Clear</button>
      </form>
      <div id="deposit-review" hidden>
        <p id="review-account"></p><strong id="review-amount"></strong><p id="review-note"></p>
        <button class="btn btn-primary" disabled>Post Deposit</button>
        <button class="btn btn-link" id="edit-deposit">Edit details</button>
      </div>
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
