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
$info = getOrganisationInfo();
$userhtml = "";
$userhtml = $userhtml .
"<div class='container-fluid'>
<h4 align='center' style='color:#003;'>UPLOAD TRANSACTION FORM</h4>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12'>";
$userhtml .= "<form id='uploadtransactionform'><div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='description'>Description&#58;</label>
<input type='text' id='description' class='form-control' name='description' Enter description' placeholder='Description' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='date'>Date&#58;</label>
<input type='date' id='date' class='form-control' name='date' value='" . date("Y-m-d") . "'/>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='documenttitle'>Document Title&#58;</label>
<input type='text' id='documenttitle' class='form-control' name='documenttitle'  title='Enter the title of the document.' placeholder='documenttitle' />
</div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'>
<label for='exceldoc'>Document Upload</label>
<input type='file' class='form-control-file' id='exceldoc' name='exceldoc' title='upload an excel document' accept='application/vnd.ms-excel'>
<small class='text-danger'>* select excel file to upload (xls only), please use provided excel template</small><br/>
<small>If your don't have the template, click <a href='templates/bulktransaction_template.xls' download>here</a> to download</small><br/>
<small>Note: After populating this template with your data.Ensure to remove the headings before uploading</small>
</div>
</div>";

$userhtml .= "<div class='col-lg-6 hide'>";
$userhtml .= "<div class='form-group'><label for='glaccount'>Select GL Account <small class='text-muted'>(liabiltiy account)</small>&#58;</label>
<select id='glaccount' name='glaccount' class='custom-select' title='Select GL account to credit'>";

$item = getGLLiabilityAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($info["default_glsavingsaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}

$userhtml .=  "</select>";
$userhtml .= "</div></div>";


$userhtml .= "<div class='col-lg-12'>";
$userhtml .= "<div class='form-group'><label for='cashaccount'>Select GL Cash Account&#58;</label>
<select id='cashaccount' name='cashaccount' class='custom-select' title='Select GL account to debit'>";

$item = getGLCashAccounts();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>NOT AVAILABLE</option>";
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($info["default_cashaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $loptions .= "<option selected> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . "</option>";
    } else {

      $loptions .= "<option> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div</div></div></div></form>";

$userhtml .= "<div class='my-2'>
  <h6><span class='text-danger'>*</span> Instructions: </h6>
  <ol>
    <small><li>Ensure to select your desired Cash GL accounts for this transaction</li></small>
    <small><li>Transaction can either be debit (withdrawal) or credit (deposit) not both at the same time</li></small>
    <small><li>If credit i.e deposit, leave the debit column blank</li></small>
    <small><li>If debit i.e withdrawal, leave the credit column blank</li></small>
    <small><li>For customer deposits and withdrawals, the default GL liability account selected under organisation setting is credited and debited respectively</li></small>
    <small><li>For savings account, the default Liability account set for Savings is used</li></small>
    <small><li>For Current account, the default Liability account set for Current is used</li></small>
  </ol>
</div>";

$userhtml .= "<div class='col-md-6'>";
$userhtml .= "<div class='form-group'>
            <label for='approvetransaction'>Approve Transaction&#58;</label>
            <input type='password' id='approvetransaction' class='form-control' name='approvetransaction' placeholder='Supervisors Password' title='Enter Supervisor's password to approve transaction above cashier limit' autocomplete='off' />
            </div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-md-6 mt-lg-4'>

<div class='checkbox switcher mt-lg-2'>
<label for='approvelater' class='my-1'>
<input type='checkbox' id='approvelater' value='approvelater' name='approvelater'>
<span><small></small></span>
Approve Later
</label>
</div></div>";
$userhtml .=
"</div><div class='my-1 d-flex justify-content-center'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm m-1 w-25 btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm m-1 w-25 btn-primary'
title='click to save the data.' disabled/>

</div></div></div></div>";
echo $userhtml;
