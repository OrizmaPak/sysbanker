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
$userhtml = $userhtml . "<div class='container-fluid' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>
<h3 align='center' style='color:#003;'>MEMORANDUM DEPOSIT FORM</h3>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";
$userhtml .= "<h5 align='left' style='color:#003;'>Account Info</h5>
<hr width='90%' align='left' />";
$userhtml .= "<div class='row'>
  <div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='accountnumber'>Loan Account Number&#58;</label>
<input type='text' id='accountnumber' class='form-control' name='accountnumber' placeholder='Loan Account Number' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='accountname'>Loan Account Name&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' title='Enter account name.' placeholder='Account Name' />
</div>";
$userhtml .= "</div></div>";
$userhtml .= "<hr width='90%' align='right' />
<h5 align='left' style='color:#003;'>Transaction Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='form-group'><label for='reference'>Reference Number&#58;</label>
<input type='text' id='reference' class='form-control' name='reference' title='Enter transaction or voucher number.' placeholder='Reference Number' />
</div>";
$userhtml .= "<div class='row'>
  <div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='credit'>Credit&#58;</label>
<input type='text' id='credit' class='form-control' name='credit' title='Enter credit amount.' placeholder='Credit' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='day'>Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select'>";
$loptions = "";
$loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='year' id='year' class='custom-select'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate . "")) . "</option>";
for ($i = 2000; $i <= date("Y") + 1; $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='location'>Location:</label>
  <select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
	$loptions .= "<option selected>HEADOFFICE</option>";
} else {
	$loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
	foreach ($item as $key => $value) {
		$loptions .= "<option> " . $value . "</option>";
	}
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='glaccount'>Credit GL Account:</label>
  <select id='glaccount' name='glaccount' class='custom-select' title='Select the gl account to credit with the loan deposit.'>";

$item = returnGLAccountIDsAndName();
$loptions = "";
$loptions .= "<option>NA</option>";
if ($item == null) {
	$loptions .= "<option selected>No Existing Gl Accounts</option>";
} else {
	foreach ($item as $key => $value) {
		$loptions .= "<option value='" . $value["accountnumber"] . "'> " . $value["accountnumber"] . " | " . $value["description"] . "</option>";
	}
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div>";

$userhtml .= "</div></div>";

$userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>";
$userhtml .= "</div>";
//second table
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='cqaccountname' name='cqaccountname' /></td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
$userhtml .= "</table>";
$userhtml .= "</div></div></div></div>";

$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
