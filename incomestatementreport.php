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
$userhtml = $userhtml .
"<div class='container-fluid'>
<h4 align='center' style='color:#003;'>INCOME STATEMENT REPORT</h4>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded bg-info text-white'>";

$userhtml .= "
<div class='form-group col-md-6'><label for='day'>Start Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select' >";
// $loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
	$count = $i <= 9 ? "0" . $i : $i;
	if ($i == 1) {
		$loptions .= "<option selected>" . $count . "</option>";
	} else {

		$loptions .= "<option>" . $count . "</option>";
	}
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select'>";
$loptions = "";
// $loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
	$count = $i <= 9 ? "0" . $i : $i;
	if ($i == 1) {
		$loptions .= "<option selected>" . $count . "</option>";
	} else {

		$loptions .= "<option>" . $count . "</option>";
	}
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

$userhtml .= "
<div class='form-group col-md-6'>
<label for='day1'>End Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day1' id='day1' class='custom-select' >";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
	$count = $i <= 9 ? "0" . $i : $i;
	$loptions .= "<option>" . $count . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month1' id='month1' class='custom-select' >";
$loptions = "";
$loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
	$count = $i <= 9 ? "0" . $i : $i;
	$loptions .= "<option>" . $count . "</option>";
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
$userhtml .= "</div></div>";


$userhtml .=
"<div class='col-12 d-flex justify-content-center'>
<button id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary' title='click to view customers transaction report.'>View</button>
<button onclick='window.print();' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary' title='click to print report'>Print&nbsp;<i class='fa fa-print'></i></button>
<button onclick='exportExcel(\"#resultdiv\", \"incomestatementreport\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary' title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>

</div></div>";


$userhtml .= "</div>";

$userhtml .= "<div id='resultdiv' name='resultdiv'>";
$userhtml .= "</div>";
echo $userhtml;
