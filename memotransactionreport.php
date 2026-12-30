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
<h3 align='center' style='color:#003;'>MEMORANDUM TRANSACTIONS REPORT</h3>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>";


$userhtml .= "<h5 align='left' style='color:#003;'>Transaction Date</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='col-lg-6' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>
	
<div class='form-group'><label for='day'>Start Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select' >";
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
$userhtml .= "</div></div></div>";

$userhtml .= "<div class='col-lg-6' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>

<div class='form-group'>
<label for='day1'>End Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day1' id='day1' class='custom-select' >";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month1' id='month1' class='custom-select' >";
$loptions = "";
$loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='year1' id='year1' class='custom-select' >";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate . "")) . "</option>";
for ($i = 2000; $i <= date("Y") + 1; $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div></div>";

$userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='View' class='btn btn-sm btn-primary'
title='click to view the data.' />

<input onclick='window.print();' type='button' id='print-button' name='print-button' value='Print' class='btn btn-sm btn-primary'
title='click to print memorandum transactions.' />

</div>";

$userhtml .= "</div>";

//second table
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='hfield' name='hfield' /></td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
$userhtml .= "</table>";

$userhtml .= "<div id='resultdiv' name='resultdiv' style='visibility:hidden;'>";
$userhtml .= "</div>";
$userhtml .= "</div></div></div></div>";

$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
