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
echo '<div class="confirm-modal hide" id="budgetconfirm">
<input id="budgetid" type="hidden"/>
<div class="confirm-dialog">
<i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
  <div class="confirm-title">
    <h6>Are you sure you want to perform this operation ? This action cannot be undone</h6>
  </div>
  <div class="confirm-actions">
    <button onclick="closeConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
    <button onclick="closeConfirm()" class="accept-action" id="budgetconfirmbtn">Confirm&nbsp;<i class="fa fa-check"></i></button>
  </div>
</div>
</div>
<div class="modal fade" id="addbudgetmodal" tabindex="-1" role="dialog">
<div class="modal-dialog modal-dialog-centered modal-md" role="document">
  <div class="modal-content">
    <div class="modal-header">
      <h5 class="text-center modal-title"><i class="fa fa-money" style="transform: rotate(30deg);"></i>&nbsp;BUDGET FORM</h5>
      <button type="button" class="close" data-dismiss="modal" aria-label="Close">
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
    <div class="modal-body">
      <form id="budgetform">
        <div class="row">
          <div class="col-md-12">
            <div class="form-group">
              <label for="title">Title&nbsp;<span class="text-danger">*</span></label>
              <input type="title" name="title" id="title" class="form-control" placeholder="Enter Budget title" />
              <small class="text-danger hide" style="font-size: 11px;">Budget title is required</small>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-6">
            <div class="form-group">
              <label for="startdate"><i class="fa fa-calendar"></i>&nbsp;Start Date&nbsp;<span class="text-danger">*</span></label>
              <input type="date" name="startdate" id="startdate" class="form-control" />
              <small class="text-danger hide" style="font-size: 11px;">Start Date is required</small>
            </div>
          </div>
          <div class="col-6">
            <div class="form-group">
              <label for="enddate"><i class="fa fa-calendar"></i>&nbsp;End Date&nbsp;<span class="text-danger">*</span></label>
              <input type="date" name="enddate" id="enddate" class="form-control" />
              <small class="text-danger hide" style="font-size: 11px;">End Date is required</small>
            </div>
          </div>
        </div>
        <div class="d-flex justify-content-center">
          <button class="btn btn-sm w-50 btn-danger m-1" id="resetbtn">Reset</button>
          <button class="btn btn-sm w-50 btn-primary m-1" id="submitbtn">Submit</button>
        </div>
      </form>
    </div>
  </div>
</div>
</div>
<h4 class="text-center modal-title" style="font-family: \" Verdana, Geneva, Tahoma, sans-serif\";">ORGANISATION BUDGETS</h4>
<div class="d-flex justify-content-end">
<button
    class="btn btn-sm btn-success text-white m-1"
    data-toggle="modal"
    data-target="#addbudgetmodal"
  >
    New Budget
    <i class="fa fa-plus-circle text-center"></i>
  </button>
  </div>
<div class="row d-flex justify-content-start" id="budget-list">
</div>';
