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

// <option value="SAVINGS">SAVINGS</option>
// <option value="CURRENT">CURRENT</option>
echo '<div class="container-fluid"><div class="d-flex justify-content-center align-items-center" style="height: calc(80vh);">
<form id="smschargeform" class="row px-2 py-4	">
    <div class="col-12">
        <h4 class="text-center">CHARGE CUSTOMERS FOR SMS ALERTS</h4>
    </div>
<div class="form-group col-md-6">
    <label for="startdate"><i class="fa fa-calendar"></i>&nbsp;Start Date</label>
    <input type="date" name="startdate" id="startdate" class="form-control" value="' . date("Y-m-d", strtotime("-1month")) . '">
    <small class="text-danger hide" style="font-size: 11px;">Start date is required</small>
  </div>
  <div class="form-group col-md-6">
    <label for="enddate"><i class="fa fa-calendar"></i>&nbsp;End Date</label>
    <input type="date" name="enddate" id="enddate" class="form-control" value="' . date("Y-m-d") . '">
    <small class="text-danger hide" style="font-size: 11px;">End date is required</small>
  </div>
  <div class="form-group col-12">
    <select name="accounttype" id="accounttype" class="custom-select">
        <option value="ALL">ALL</option>
        <option value="INDIVIDUAL SAVINGS">INDIVIDUAL SAVINGS</option>
    </select>
</div>
    <div class="col-12">
        <div class="d-flex justify-content-center">
            <button class="btn btn-sm btn-danger w-50 m-1" id="resetbtn">Reset</button>
            <button class="btn btn-sm btn-primary w-50 m-1" id="submitbtn">Submit&nbsp;<i class="fa fa-paper-plane"></i></button>
        </div>
    </div>
</form>
</div></div>';
