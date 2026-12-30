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

$userhtml = "";
$userhtml = $userhtml . "<div class='container-fluid'>
<h4 align='center'>LOAN REPAYMENT</h4>

<div class='col-md-12 mx-auto'>
    <div class='d-flex justify-content-center'>
        <input type='text' id='accountnumber' name='accountnumber' class='form-control m-1' title='Enter account number' placeholder='Enter Loan Account Number'/>
        <button type='button' class='btn btn-primary m-1' id='retrievebutton' name='retrievebutton'>Retrieve&nbsp;Schedule</button>
    </div>
    </div>
</div>";


//second table
$userhtml .= "<div id='resultdiv' name='resultdiv'></div>";
echo $userhtml;
