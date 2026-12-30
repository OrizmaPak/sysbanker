<?php
session_start();
require_once 'scripts/FunctionsPage.php';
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
<h4 align='center' style='color:#003;'>TRIAL BALANCE REPORT</h4>
<div class='row shadow p-2 rounded bg-info text-white'>

<div class='col-lg-12'>";

$userhtml .= "<div class='form-group'><label for='day'>As At:</label>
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


$userhtml .= "<div align='center'>
<button id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary'
title='click to view customers transaction report.'>View</button>

<button onclick='window.print();' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary'
title='click to print report'>Print&nbsp;<i class='fa fa-print'></i></button>
<button onclick='exportExcel(\"#resultdiv\", \"trialbalancereport\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary'
title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>

		</div>";



$userhtml .= "</div></div></div></div></div></div>";

$userhtml .= "</td></tr>";
$userhtml .= "</table>";
$userhtml .= "</div>";
$userhtml .= "<div id='resultdiv' name='resultdiv' align='center' style='visibility:hidden;'>";

echo $userhtml;
