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
<h4 align='center' style='color:#003;'>OD INTEREST CALCULATION FORM</h4>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

$userhtml .= "<div class='row'>
  <div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='date'>Date&#58;</label>";
$userhtml .= "<input type='date' id='date' class='form-control' name='date' value='" . date("Y-m-d") . "' /></div></div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='location'>Location&#58;</label>
  <select id='location' name='location' class='custom-select' title='Select user location.'>";

// $item = getLocationList();
$loptions = "";
// if ($item == null) {
// 	$loptions .= "<option selected>HEADOFFICE</option>";
// } else {
$loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
// foreach ($item as $key => $value) {
// 	if ($value != $_SESSION["location"]) {
// 		$loptions .= "<option> " . $value . "</option>";
// 	}
// }
// }

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";

$userhtml .= "<h5 align='left'>GL Account Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='credit'>Credit GL Account&#58;</label>
  <select id='credit' name='credit' class='custom-select' title='Select the gl account to credit with the interest charges.'>";

$item = getGLAccountNames();
if ($item == null) {
	$userhtml .= "<option value='' selected>NOT AVAILABLE</option>";
} else {
	for ($i = 0; $i < count($item); $i++) {
		$userhtml .= "<option value='" . $item[$i][0] . "'> " . $item[$i][0] . " | " . $item[$i][1] . "</option>";
	}
}

$userhtml .= "</select>";
$userhtml .= "</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='totalinterest'>Total Interest&#58;</label>
<input type='text' id='totalinterest' class='form-control' name='totalinterest' placeholder='Total Interest' />
</div>";
$userhtml .= "</div></div>";


$userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<button type='button' id='resetbutton' name='resetbutton'  class='btn btn-sm btn-danger w-25'
title='click to reset form.' onclick='resetForm()' >Reset</button>

<button type='button' id='savebutton' name='savebutton' class='btn btn-sm btn-primary w-25'
title='click to calculate the data.' >Calculate</button>

</div>";


$userhtml .= "</div></div>";

//second table
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='laccountname' name='laccountname' /><input type='hidden' id='lstatus' name='lstatus' /></td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
$userhtml .= "</table>";

$userhtml .= "</div></div></div></div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
