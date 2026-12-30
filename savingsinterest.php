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
$userhtml = $userhtml . "<div class='container-fluid' style='font-family: \' Verdana, Geneva, Tahoma, 					sans-serif\';'>
				<h3 align='center' style='color:#003;'>SAVINGS INTEREST CALCULATION FORM</h3>
				<div id='userdiv' name='savingsdiv'>
				<div id='savingstable' name='savingstable'>
				<div id='savingstable1' name='savingstable1'>
				<div class='row shadow p-3 mb-3 rounded'>
				<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

$userhtml = $userhtml . "<div class='row'>
				 <div class='form-group col-md-6'><label for='day'>Date&#58;</label>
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
$userhtml .= "</div></div>";

$userhtml .= "<div class='form-group col-md-6'><label for='location'>Location:</label>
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

$userhtml .= $loptions . "</select>
</div>
</div>";

$userhtml .= "<h5 align='left' style='color:#003;'>GL Account Info</h5>";


$userhtml .= "<div class='row'>  <div class='form-group col-md-6'><label for='debit'>Debit GL Account:</label>
<select id='debit' name='debit' class='custom-select' title='Select user debit.'>";
$item = returnGLAccountIDsAndName();
$loptions = "";
if ($item == null) {
	$loptions .= "<option selected>No Existing Gl Accounts</option>";
} else {
	foreach ($item as $key => $value) {
		$loptions .= "<option value='" . $value["accountnumber"] . "'> " . $value["accountnumber"] . " | " . $value["description"] . "</option>";
	}
}

$userhtml .= $loptions . "</select>
</div>
<div class='form-group col-md-6'><label for='aa'>Withholding Tax Rate&#58;</label>
<input type='text' id='withholdingtax' name='withholdingtax' class='form-control' title='Enter the rate for withholding tax. eg, 0.05 if its 5% or 0.1 if its 10% ' /> </div>

</diV>";

$userhtml .= "<div class='row'>  <div class='form-group col-md-6'><label for='location'>Credit GL Account:</label>
<select id='credit' name='credit' class='form-control' title='Select the gl account to credit with the withholding tax.'>";

$item = returnGLAccountIDsAndName();
$loptions = "";
if ($item == null) {
	$loptions .= "<option selected>No Existing Gl Accounts</option>";
} else {
	foreach ($item as $key => $value) {
		$loptions .= "<option value='" . $value["accountnumber"] . "'> " . $value["accountnumber"] . " | " . $value["description"] . "</option>";
	}
}

$userhtml .= $loptions . "</select>
</div>
<div class='form-group col-md-6'><label for='aa'>Total Interest&#58;</label>
<input type='text' id='totalinterest' name='totalinterest' class='form-control' title='' /> </div>

</diV>";

$userhtml .= "<div align='center' class='my-3'>
					<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
					title='click to reset form.'/>

	<input type='button' id='savebutton' name='savebutton' value='Calculate' class='btn btn-sm btn-primary'
	title='click to view pending bills.' />";



$userhtml = $userhtml . "</div></div></div></div></div></div>";


//second table
$userhtml .= "</td><td style='width:395px;'>";
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='laccountname' name='laccountname' /><input type='hidden' id='lstatus' name='lstatus' /></td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
$userhtml .= "</table>";

$userhtml .= "</td></tr>";
$userhtml .= "</table>";
$userhtml .= "</div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
