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
$userhtml = $userhtml . "<div class='container-fluid my-4'>";
$userhtml = $userhtml . "<h4 align='center'>BALANCE SHEET REPORT</h4>";


$userhtml .= "<div class='row mt-3 shadow py-4 rounded bg-info text-white'><div class='col-lg-12'>";
$userhtml .= "<div class='form-group row'><label for='day'
	   class='col-sm-2 col-form-label'>As&nbsp;At&#58;</label>
	   <div class='col-sm-10'>
	   <div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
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

$userhtml .= " <div class='d-flex justify-content-center'>
<button id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary' title='click to view balance sheet report.'>View</button>
<button onclick='window.print();' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary' title='click to print report'>Print&nbsp;<i class='fa fa-print'></i></button>
<button onclick='exportExcel(\"#resultdiv\", \"balancesheetreport\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary' title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
   </div>";

$userhtml .= "</div></div></div>";
$userhtml .= "<div id='resultdiv' name='resultdiv'>";
$userhtml .= "</div>";
echo $userhtml; // onclick='PrintContent(\"resultdiv\");'