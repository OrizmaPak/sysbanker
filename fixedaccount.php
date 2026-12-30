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
$userhtml = '
<div class="modal fade" id="previewmodal" tabindex="-1" role="dialog">
  <div class="modal-dialog modal-xl" role="document">
    <div class="modal-content">
      <div class="modal-header">
          <button type="button" class="close" data-dismiss="modal" aria-label="Close">
            <span aria-hidden="true">&times;</span>
          </button>
      </div>
      <div class="modal-body" id="previewcontainer"></div>
    </div>
  </div>
</div>';
$userhtml = $userhtml . "<div class='container-fluid'>
<h4 align='center' style='color:#003;'>FIXED DEPOSIT ACCOUNT FORM</h4>
<form id='fixedaccountform' class='row shadow p-3 mb-3 rounded'>";
$userhtml .= "<div class='row'> <div class='col-lg-12'>";
$userhtml .= "<h5 align='left'>Account Info</h5>
<hr width='90%' align='left' />";
$userhtml .= "<div class='row'>
  <div class='form-group col-md-6'>
    <span class='compulsoryformfields text-danger'>*</span><label for='accountnumber'>Customer&nbsp;Account&nbsp;Number&#58;</label>
<input type='text' id='accountnumber' name='accountnumber' class='form-control' title='Enter account number' placeholder='Account Number' />
<small id='confirmcustomer' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying...</small>
</div>";
$userhtml .=
"<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='accountname'>Customer&nbsp;Account&nbsp;Name&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' title='Enter account name.' placeholder='Account Name' readonly/>
</div>
<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='gender'>Gender&#58;</label>
<select id='gender' class='custom-select' name='gender' title='Select gender.'>
<option value=''>--Select&nbsp;--</option>
<option value='FEMALE'>FEMALE</option>
<option value='MALE'>MALE</option>
</select>
</div>
<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='location'>Location:</label>
<select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>HEADOFFICE</option>";
} else {
  $loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
  foreach ($item as $key => $value) {
    if ($value != $_SESSION["location"]) {
      $loptions .= "<option> " . $value . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>
</div>";

$userhtml .= "<div class='row'>";
$userhtml .= "<div class='col-md-6'>
                <div class='form-group'>
                <span class='compulsoryformfields text-danger'>*</span>
                  <label for='openingdate'>Opening Date&#58;</label>
                  <input type='date' id='openingdate' class='form-control' name='openingdate' title='Opening date' value='" . date("Y-m-d") . "' />
                </div>
            </div>";
$userhtml .= "<div class='form-group col-md-6'>
<span class='compulsoryformfields text-danger'>*</span>
            <label for='duration'>Duration&#58;</label>
              <div class='row px-3'>
                <input type='number' min='1' id='duration' class='form-control col-7' name='duration' placeholder='Duration' title='Enter duration.'/>
                <select type='text' id='durationfactor' class='custom-select col-5' name='durationfactor'>
                <option value='DAY' selected>DAY(S)</option>
                <option value='MONTH'>MONTH(S)</option>
                <option value='YEAR'>YEAR(S)</option>
                </select>
              </div>
            </div>";  
$userhtml .= "</div>";

$userhtml .= "<div class='row'>";
$userhtml .= "<div class='col-md-6'>
                <div class='form-group'>
                <span class='compulsoryformfields text-danger'>*</span>
                  <label for='amount'>Amount&#58;</label>
                  <input type='text' id='amount' class='form-control' name='amount' title='Enter amount to be fixed. ' placeholder='Amount' />
                </div>
            </div>";
$userhtml .= "<div class='col-md-6'>
                <div class='form-group'>
                <span class='compulsoryformfields text-danger'>*</span>
                    <label for='interestrate'>Interest Rate&#58;</label>
                    <input type='text' id='interestrate' class='form-control' name='interestrate' title='Enter the interest rate for the fixed transaction.' placeholder='Interest Rate' />
                  </div>
                </div>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='form-group col-md-6'>
<label for='payoutoption'><span class='compulsoryformfields text-danger'>*</span>Interest Payout Option&#58;</label>
<select class='custom-select' id='payoutoption' name='payoutoption'>
  <option value='MATURITY'>PAY INTEREST AT MATURITY</option>
  <option value='MONTHLY'>PAY INTEREST MONTHLY</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'>
<label for='maturityinstruction'><span class='compulsoryformfields text-danger'>*</span>Maturity Instructions&#58;</label>
<select class='custom-select' id='maturityinstruction' name='maturityinstruction'>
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
$userhtml .= "<div class='form-group col-12'><label for='description'>Description&#58;</label>
<input type='text' id='description' class='form-control' name='description' title='Enter description for this transfer. ' placeholder='Description' />
</div>";
$userhtml .= "<div class='form-group col-md-4'>
<label for='wht'><span class='compulsoryformfields text-danger'>*</span>Apply WHT&#58;</label>
<select class='custom-select' id='wht' name='wht'>
  <option value='YES'>YES</option>
  <option value='NO'>NO</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-4'><label for='earlyliquidation'><span class='compulsoryformfields text-danger'>*</span>Early Liquidation Charge&#58;</label>
<input type='text' id='earlyliquidation' class='form-control' name='earlyliquidation' title='Enter early liquidation charge' placeholder='Enter early liquidation charge' />
</div>";

$userhtml .= "<div class='form-group col-md-4'>
<label for='cashsource'><span class='compulsoryformfields text-danger'>*</span>Cash Source&#58;</label>
<select class='custom-select' id='cashsource' name='cashsource'>
<option value='CASH'>CASH OVER THE COUNTER</option>
  <option value='CUSTOMER ACCOUNT'>CUSTOMER ACCOUNT</option>
</select>
</div>";


$userhtml .= "
<div class='col-12'>
  <div class='d-flex justify-content-center mt-3'>
  <input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn m-1 w-25 btn-sm btn-danger'
  title='click to reset form.' />

  <input type='button' id='savebutton' name='savebutton' value='Save' class='btn m-1 w-25 btn-sm btn-primary'
  title='click to save the data.' />

  <input type='button' id='previewbtn' name='previewbtn' value='Preview' class='btn m-1 w-25 btn-sm btn-dark'
  title='click to save the data.' />
  </div></div>
</form>";
$userhtml .= "</div>";

$userhtml .= "</div></div></div></div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
