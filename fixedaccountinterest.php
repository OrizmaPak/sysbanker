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
$userhtml = $userhtml .
  "<div class='container-fluid'>
<h4 align='center'>FIXED ACCOUNT INTEREST CALCULATION FORM</h4>
<form id='fixedinterestform' class='row shadow p-2 mb-3 rounded'>
<div class='col-lg-12'>
	<h5 align='left'>Account Info</h5>
</div>
<div class='col-lg-12 row'>";
$userhtml .= "<div class='form-group col-md-6'><label for='ref'>Reference Number&#58;</label>
<input type='text' id='ref' name='ref' class='form-control'
 title='Enter the reference number for the fixed transaction.' placeholder='Reference Number' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='accountnumber'>Account Number&#58;</label>
<input type='text' id='accountnumber' name='accountnumber' class='form-control'
title='Enter account number' placeholder='Account Number' />
</div>";
$userhtml .= "<div class='col-12 d-flex justify-content-end'>
<small id='confirmfixedaccount' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;retrieving data...</small>
  <button title='Enter account or reference to retrieve fixed account details' id='retrievebtn' class='btn btn-sm btn-primary '>Retrieve</button>
  </div>";
$userhtml .= "<div class='form-group col-md-6'><label for='accountname'>Account Name&#58;</label>
<input type='text' id='accountname' name='accountname' class='form-control'
title='Enter account name.' placeholder='Account Name' readonly/>
</div>";


$userhtml .= "<div class='form-group col-md-6'><label for='interestrate'>Interest Rate&#58;</label>
<input type='text' id='interestrate' name='interestrate' class='form-control'
title='' placeholder='Interest Rate' readonly />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='openingdate'>Opening Date&#58;</label>
<input type='date' id='openingdate' name='openingdate' class='form-control' title='opening date' readonly/>
</div>";
$userhtml .=
  "<div class='form-group col-md-6'><label for='maturitydate'>Maturity Date&#58;</label>
<input type='date' id='maturitydate' name='maturitydate' class='form-control' title='Maturity Date' readonly/>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='amount'>Amount&#58;</label>
<input type='text' id='amount' class='form-control' name='amount' title='Enter amount to be fixed.' placeholder='Amount' readonly />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='location'>Location:</label>
  <select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>HEADOFFICE</option>";
} else {
  foreach ($item as $key => $value) {
    if($_SESSION["location"] == $value) {
      $loptions .= "<option selected> " . $value . "</option>";
    } else {

      $loptions .= "<option> " . $value . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div></div>";


$userhtml .= "<div class='col-lg-12 row'>";
$userhtml .= "<div class='col-lg-12'>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='actiontotake'>Action to Take&#58;</label>
<select id='actiontotake' class='custom-select' name='actiontotake' title='Select the action to take.'>
<option value=''>--Select&nbsp;Action--</option>
<option value='LIQUIDATE PRINCIPAL AND ACCRUED INTEREST'>LIQUIDATE PRINCIPAL AND ACCRUED INTEREST</option>
<option value='ROLL OVER PRINCIPAL AND ACCRUED INTEREST'>ROLL OVER PRINCIPAL AND ACCRUED INTEREST</option>
<option value='ROLL OVER PRINCIPAL ONLY'>ROLL OVER PRINCIPAL ONLY</option>
</select>
<small id='loadingdata' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading lGAs...</small>
<small><span class='text-danger'>*</span> Note: </small>
<ol>
  <small><li>Select 'LIQUIDATE PRINCIPAL AND ACCRUED INTEREST' to to close the Fixed Account and balance the customer with the Principal & Accrued Interest</li></small>
  <small><li>Select 'ROLL OVER PRINCIPAL AND ACCRUED INTEREST' to close the Fixed Account and create another Fixed Account with the Principal Amount & Accrued Interest</li></small>
  <small><li>Select 'ROLL OVER PRINCIPAL ONLY' to close the Fixed Account, balance the customer with the Accrued Interest and create another Fixed Account with the Principal Amount only</li></small>
</ol>
</div>";

$userhtml .= "<div class='form-group col-md-6'>
<label for='day1'>Next Duration <small class='text-muted'>(for rollover only)</small>&#58;</label>
              <div class='row px-3'>
                <input type='number' min='1' id='duration' class='form-control col-7' name='duration' placeholder='Duration' title='Enter duration.' disabled/>
                <select type='text' id='durationfactor' class='custom-select col-5' name='durationfactor' disabled>
                <option value='DAY'>DAY(S)</option>
                <option value='MONTH'>MONTH(S)</option>
                <option value='YEAR'>YEAR(S)</option>
                </select>
              </div>
            </div>";

$userhtml .= "<div class='form-group col-md-6'><label for='othercharges'>Other charges&#58;</label>
<input type='text' id='othercharges' class='form-control' name='othercharges' title='Enter other charges if any' placeholder='Enter Other Charge' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='otherchargedescription'>Other Charge Description&#58;</label>
<input type='text' id='otherchargedescription' class='form-control' name='otherchargedescription' title='Enter description if any' placeholder='Description ...' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='earlyliquidation'><span class='compulsoryformfields text-danger'>*</span>Apply Early Liquidation Charge ?</label>
<select id='earlyliquidation' class='custom-select' name='earlyliquidation' title='Apply WTH'>
<option value='NO'>NO</option>
<option value='YES'>YES</option>
</select>
</div>";
$userhtml .= "<div class='form-group col-md-6'>
<label for='payoutoption'><span class='compulsoryformfields text-danger'>*</span>Payout Option&#58;</label>
<select class='custom-select' id='payoutoption' name='payoutoption'>
<option value='CASH'>CASH OVER THE COUNTER</option>
  <option value='CUSTOMER ACCOUNT' selected>CUSTOMER ACCOUNT</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-12'><label for='description'>Description&#58;</label>
<input type='text' id='description' class='form-control' name='description' title='Enter description if any' placeholder='Description ...' />
</div>";

$userhtml .= "</div>";
$userhtml .=
  "<div class='col-12'><div class='d-flex justify-content-center mt-4'>
<button id='resetbutton' name='resetbutton' class='btn btn-sm btn-danger w-25 m-1' title='click to reset form.'>Reset</button>

<button id='savebutton' name='savebutton' class='btn btn-sm btn-primary w-25 m-1' title='click to save the data.'>Save</button>
</div></div>";
$userhtml .= "</form>";

$userhtml .= "</div>";
echo $userhtml;
