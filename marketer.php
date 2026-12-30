<?php
if (empty($canViewMarketer) || empty($_SESSION['username'])) {
    http_response_code(403);
    exit;
}
?>
<template id="deposit-workspace">
  <section class="deposits">
    <header class="welcome">
      <small>MARKETER DASHBOARD</small>
      <h1>Welcome, <?= htmlspecialchars($_SESSION['firstname'], ENT_QUOTES, 'UTF-8') ?></h1>
      <span><i class="fa fa-calendar"></i> <?= date('l, j F Y') ?></span>
    </header>
    <div class="deposit-actions">
      <button data-page="post"><i class="fa fa-plus-circle"></i><span>Post Deposit<small>Prepare a deposit for review</small></span><i class="fa fa-angle-right"></i></button>
      <button data-page="view"><i class="fa fa-list-alt"></i><span>View Deposits<small>Check your deposit history</small></span><i class="fa fa-angle-right"></i></button>
    </div>
    <section class="deposit-card" id="post-panel">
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
    <section class="deposit-card" id="view-panel" hidden>
      <h2>View Deposits</h2>
      <div class="history-empty"><i class="fa fa-history"></i><h3>Deposit history unavailable</h3>
      <p>Your deposit records aren’t connected yet.</p></div>
    </section>
  </section>
</template>
