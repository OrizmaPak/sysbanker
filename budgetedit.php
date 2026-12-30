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
$data = getBudget($budgetid);

echo '<div class="confirm-modal hide" id="updatebudgetconfirm">
<input id="budgetid" type="hidden"/>
<div class="confirm-dialog">
<i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
  <div class="confirm-title">
    <h6>Are you sure you want to perform this operation ? This action cannot be undone</h6>
  </div>
  <div class="confirm-actions">
    <button onclick="closeConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
    <button onclick="closeConfirm()" class="accept-action" id="updatebudgetconfirmbtn">Confirm&nbsp;<i class="fa fa-check"></i></button>
  </div>
</div>
</div><h4 class="text-center"><i class="fa fa-money" style="transform: rotate(30deg);"></i>&nbsp;BUDGET EDIT FORM</h4>
<div class="p-2 shadow">
<h5 class="text-center">' . $data["title"] . '</h5>
<h6 class="text-center">Submit form to update Budget</h6>
<form id="updatebudgetform">
<div class="row">
  <div class="col-md-12">
    <div class="form-group">
      <label for="title">Title&nbsp;<span class="text-danger">*</span></label>
      <input type="hidden" name="budgetid" id="budgetid" value="' . $data["id"] . '" />
      <input type="text" name="title" id="title" class="form-control" placeholder="Enter Budget title" value="' . $data["title"] . '" />
    </div>
  </div>
</div>
<div class="row">
  <div class="col-6">
    <div class="form-group">
      <label for="startdate"><i class="fa fa-calendar"></i>&nbsp;Start Date&nbsp;<span class="text-danger">*</span></label>
      <input type="date" name="startdate" id="startdate" class="form-control" value="' . $data["startdate"] . '"/>
    </div>
  </div>
  <div class="col-6">
    <div class="form-group">
      <label for="enddate"><i class="fa fa-calendar"></i>&nbsp;End Date&nbsp;<span class="text-danger">*</span></label>
      <input type="date" name="enddate" id="enddate" class="form-control" value="' . $data["enddate"] . '" />
    </div>
  </div>
</div>
<div class="d-flex justify-content-center">
  <button class="btn btn-sm btn-dark w-25 m-1" id="backbtn">Back</button>
  <button class="btn btn-sm btn-primary w-25 m-1" id="submitbtn">Update</button>
</div>
</form></div>';
