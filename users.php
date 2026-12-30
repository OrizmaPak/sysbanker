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
$allusers = getTotalUsersCount();
$activeusers = getTotalActiveUsers();
$totalusers = $allusers["totalusers"] == null ? 0 : $allusers["totalusers"];
$actives = $activeusers["activeusers"] == null ? 0 : $activeusers["activeusers"];

$userhtml = '<div class="container-fluid">
<h4 class="text-left">ADMIN DASHBOARD</h4>
<input type="hidden" id="selectusername"/>
<input type="hidden" id="cid" value="' . COMPANY_ID . '"/>
<div class="row">
  <div class="col-md-4">
    <div class="small-box bg-info d-flex justify-content-between p-2">
      <div class="inner">
        <h3 class="text-white">' . $totalusers . '</h3>

        <p class="text-white">Registered&nbsp;Users</p>
      </div>
      <div class="icon">
        <i class="fa fa-user-plus"></i>
      </div>
    </div>
  </div>
  <div class="col-md-4">
    <div class="small-box bg-success d-flex justify-content-between p-2">
      <div class="inner">
        <h3 class="text-white">' . $actives .
'</h3>

        <p class="text-white">Online&nbsp;Users</p>
      </div>
      <div class="icon">
        <i class="fa fa-users"></i>
      </div>
    </div>
  </div>
  <div class="col-md-4">
  <div class="small-box bg-warning d-flex justify-content-between p-2">
    <div class="inner">
      <h3 class="text-white" id="balance"><i class="fa fa-spinner fa-spin fa-pulse"></i></h3>

      <p class="text-white">Services Balance</p>
    </div>
    <div class="icon">
      <i class="fa fa-credit-card"></i>
    </div>
  </div>
</div>
</div>
</div>
<div class="modal fade" id="selectedimagemodal" tabindex="-1" role="dialog">
<div class="modal-dialog modal-dialog-centered" role="document">
  <div class="modal-content bg-dark">
    <div class="modal-header">
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
    </div>
    <div class="modal-body">
      <img class="img img-fluid" id="selectedimage" alt="userphoto">
    </div>
  </div>
</div>
</div>';
$userhtml .= '<div class="modal fade" id="paymentmodal" tabindex="-1" role="dialog" aria-labelledby="modelTitleId" aria-hidden="true">
<div class="modal-dialog" role="document">
  <div class="modal-content">
    <div class="modal-header">
      <h5 class="modal-title">FUND SERVICE ACCOUNT</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
    </div>
    <div class="modal-body">
    <form id="paymentForm" class="row">
    <div class="form-group col-12">
      <label for="email">Email Address</label>
      <input type="email" class="form-control" id="email-address" placeholder="Enter your email" required />
    </div>
    <div class="form-group col-12">
      <label for="amount">Amount</label>
      <input type="tel" class="form-control" id="amount" placeholder="Enter Amount" required />
    </div>
    <div class="form-group col-md-6">
      <label for="first-name">First Name</label>
      <input type="text" class="form-control" id="first-name" placeholder="First Name" required/>
    </div>
    <div class="form-group col-md-6">
      <label for="last-name">Last Name</label>
      <input type="text" class="form-control" id="last-name" placeholder="Last Name" required/>
    </div>
    <div class="form-submit col-12">
      <button type="submit" class="btn btn-sm btn-success w-100 text-white" id="paymentbtn">Proceed&nbsp;to&nbsp;payment&nbsp;<i class="fa fa-chevron-right"></i></button>
    </div>
  </form>
    </div>
  </div>
</div>
</div>';

$userhtml .= '<div class="d-flex justify-content-end">
<div class="btn-group dropleft m-1">
  <button type="button" class="btn btn-sm btn-secondary dropdown-toggle" data-toggle="dropdown">
  Manage
  </button>
  <div class="dropdown-menu p-1 m-0">
    <button class="dropdown-item" id="passwordreset">Password Reset</button>
    <button class="dropdown-item" id="serviceusage">Service Usage Report</button>
    <button class="dropdown-item" id="fund" data-toggle="modal" data-target="#paymentmodal">Fund Service Account</button>
  </div>
</div></div>';
$userhtml .= '<div id="resultdiv"></div>';
echo $userhtml;
