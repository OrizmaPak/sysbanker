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

$userhtml = '<div class="container-fluid">
<h3 class="text-center">VIEW COLLATERAL</h3>
<div class="row mt-2">
  <div class="col-md-6 col-10 mx-auto">
      <label>Account Number</label>
    <div class="input-group">
      <input type="text" class="form-control" name="accountno" id="accountno" placeholder="Enter Account No." />
      </div>
      <div class="d-flex justify-content-center my-2 w-100">
        <button class="btn btn-primary" id="retrievebtn">Retrieve</button>
      </div>
  </div>
</div>
<div class="mt-5" id="resultdiv"></div>
</div>';
echo $userhtml;
