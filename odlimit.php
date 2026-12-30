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
<h3 align='center' style='color:#003;'>OD LIMIT FORM</h3>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12'>";

$userhtml .= "<h5 align='left' style='color:#003;'>Account Info</h5>
<hr width='90%' align='left' />";


$userhtml .= "<div class='form-group'><label for='accountnumber'>Account Number&#58;</label>
<input type='text' id='accountnumber' name='accountnumber' class='form-control'
title='Enter account number' placeholder='Account Number' />
</div>

<div align='right'>
<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='Enter account number and Location, then click retrieve to get account data' />
</div>";

$userhtml .= "<div class='row'>
  <div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='accountname'>Account Name&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' title='Enter account name.' placeholder='Account Name' />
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
$userhtml .= "<div class='form-group'><label for='amount'>Amount&#58;</label>
<input type='text' id='amount' class='form-control' name='amount' title='Enter total amount approved.' placeholder='Amount' />
</div>";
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
$userhtml .= "</div></div>";

$userhtml .= "<div class='d-flex justify-content-center w-100'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />

</div>";


$userhtml .= "</div></div>";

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
