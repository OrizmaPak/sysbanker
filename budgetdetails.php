<?php
session_start();
include 'scripts/FunctionsPage.php';

if (!isset($_SESSION["username"])) {
  exit('<div class="d-flex justify-content-center" style="margin-top: 100px;">
  <div class="w-75">
    <div class="shadow p-2" style="background-color: #fb5656;">
      <h6 class="text-center text-white"><i class="fa fa-exclamation-circle"></i> SESSION EXPIRED</h6>
      <p class="text-center text-white">please Reload and Login or click <a class="text-white" href="login.php">here&nbsp;<i class="fa fa-sign-in text-white"></i></a></p>
    </div>
  </div>
</div>');
}
$budgetid = htmlentities($_POST["budgetid"]);
$budget = getBudgetProfile($budgetid);

echo '<div class="modal fade" id="budgetdetailsmodal" tabindex="-1" role="dialog">
<div class="modal-dialog modal-dialog-centered" role="document">
  <div class="modal-content">
    <div class="modal-header">
      <h5 class="modal-title">Add to Budget Details</h5>
      <button type="button" class="close" data-dismiss="modal" aria-label="Close">
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
    <div class="modal-body">
      <form id="budgetdetailform">
        <div class="row">
          <div class="col-md-6">
            <div class="form-group">
              <label for="title">Title&nbsp;<span class="text-danger">*</span></label>
              <input type="hidden" id="budgetid" name="budgetid" value="' . $budget["budgetid"] . '" />
              <input type="title" name="title" id="title" class="form-control" placeholder="Enter Budget title" />
              <small class="text-danger hide" style="font-size: 11px;">Title is required</small>
            </div>
          </div>
          <div class="col-md-6">
            <div class="form-group">
              <label for="amount">Amount&nbsp;<span class="text-danger">*</span></label>
              <input type="text" name="amount" id="amount" class="form-control" placeholder="Amount" />
              <small class="text-danger hide" style="font-size: 11px;">Amount is required</small>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <div class="form-group">
              <label for="description">Description&nbsp;<span class="text-danger">*</span></label>
              <textarea name="description" id="description" class="form-control" rows="3" placeholder="Description..."></textarea>
              <small class="text-danger hide" style="font-size: 11px;">Description is required</small>
            </div>
          </div>
        </div>
        <button class="btn btn-sm btn-primary w-100" id="submitbtn">Submit</button>
      </form>
    </div>
  </div>
</div>
</div>
<div class="confirm-modal hide" id="budgetdetailconfirm">
    <div class="confirm-dialog">
    <i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
      <div class="confirm-title">
        <h6>Are you sure you want to perform this operation ? This operation cannot be undone</h6>
      </div>
      <div class="confirm-actions">
        <button onclick="closeConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
        <button onclick="closeConfirm()" class="accept-action" id="budgetdetailconfirmbtn">Confirm&nbsp;<i class="fa fa-check"></i></button>
      </div>
    </div>
  </div>
<h6 class="text-center text-uppercase font-weight-bold">' . $budget["budgetname"] . '</h6>
<div class="d-flex flex justify-content-end">
<button class="btn btn-sm btn-dark text-white m-1" id="backbtn">Back</button>
<button class="btn btn-sm btn-success text-white m-1" data-toggle="modal" data-target="#budgetdetailsmodal" id="addbtn">Add to Budget</button>
<input type="hidden" id="itemid" name="itemid" />
</div>
<div id="budgetdetails"></div>';
