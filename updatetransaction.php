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

$userhtml = '<div class="confirm-modal hide">
    <div class="confirm-dialog">
    <i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
      <div class="confirm-title">
        <h6>Do you want to save this update? Saving this update will make a permanent change in your transaction record. Do you want to continue?</h6>
      </div>
      <div class="confirm-actions">
        <button onclick="closeConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
        <button onclick="closeConfirm()" class="accept-action" id="updatetransactionconfirmbtn">Confirm&nbsp;<i class="fa fa-check"></i></button>
      </div>
    </div>
  </div>';
$userhtml = $userhtml .
"<div class='container-fluid'>
<h4 align='center' style='color:#003;'>UPDATE TRANSACTIONS FORM</h4>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12'>";

$userhtml = $userhtml . "<h5 align='left' style='color:#003;'>Account Information</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'>
	<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='accounttype'>Account&nbsp;Type&nbsp;&#58;</label>
			<select id='accounttype' class='custom-select' name='accounttype' title='Select account type.'>
			<option disabled selected='selected'>--Select&nbsp;&nbsp;--</option>
			<option value='CUSTOMERACCOUNT'>CUSTOMERACCOUNT</option>
			<option value='GLACCOUNT'>GLACCOUNT</option>
</select></div></div>";

$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='accountnumber'>Account Number&nbsp;&#58;</label>
<input type='text' id='accountnumber' class='form-control' name='accountnumber' placeholder='Enter Account number' title='Enter Account number' placeholder='' />
</div></div>";

$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='accountname'>Account Name&nbsp;&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' title='Enter Account name' placeholder='' />
</div>";
$userhtml .= "</div></div>";
$userhtml = $userhtml . "<hr width='90%' align='right' />
<h5 align='left' style='color:#003;'>Transaction Info&nbsp</h5>
<hr width='90%' align='left' />";


$userhtml .= "<div class='form-group'><label for='day'>Transaction&nbsp;Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select' title='Enter release date.'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select' title='release month.'>";
$loptions = "";
$loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='year' id='year' class='custom-select' title='release year.'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate . "")) . "</option>";
for ($i = 2000; $i <= date("Y") + 1; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div>



<div class='form-group'><label for='reference'>Reference Number&nbsp;&#58;</label>
<input type='text' id='reference' class='form-control' name='reference' title='Enter transaction reference number' placeholder='Transaction reference' />
</div></div>";

$userhtml .= "<div class='row'>
	<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='debit'>Debit&nbsp;&#58;</label>
<input type='text' id='debit' class='form-control' name='debit' placeholder='Debit'/>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='credit'>Credit&nbsp;&#58;</label>
<input type='text' id='credit' class='form-control' name='credit' placeholder='Credit'/>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='description'>Description&nbsp;&#58;</label>
<input type='text' id='description' class='form-control' name='description'  placeholder='Description'/>
</div>";
$userhtml .= "</div></div>";

$userhtml .= "<div align='center' class='my-3'>
<input type='hidden' id='deletebutton' class='form-control' name='deletebutton' value='Delete' title='click to delete data.' />
</div>";

$userhtml .= "<div align='center' class='my-3'>

<button type='button' id='savebutton' name='savebutton' class='btn btn-sm btn-primary w-50' title='click to save the data.'>Save&nbsp;<i class='fa fa-floppy-o'></i></button>

</div>";




$userhtml .= "</div></div>";
// second table

$userhtml = $userhtml . "<div id='savingstable2' name='savingstable2'>";
$userhtml .= "<div><div align='center' valign='bottom'>&nbsp<input type='hidden' id='cqaccountname' name='cqaccountname' /></div></div>";

$userhtml .= "<div><div align='left' valign='bottom'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </div></div>";
$userhtml .= "</div>";

$userhtml .= "</div></div></div></div>";

$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
