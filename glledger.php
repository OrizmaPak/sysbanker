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
$userhtml = $userhtml .
"<div class='container-fluid'>
<h4 align='center' style='color:#003;'>GENERAL LEDGER ACCOUNTS</h4>
<div class='row shadow p-2 bg-info text-white rounded'>

<div class='col-lg-12'>";


$userhtml .= "<div class='row'><div class='form-group col-md-4'><label for='accountname'>Account Name:</label>
  <select id='accountname' name='accountname' class='custom-select' title='Select the GL account name.'>";
$accountnames = getGLAccountNames();
for ($i = 0; $i < count($accountnames); $i++) {
	$userhtml .= "<option value='" . $accountnames[$i][0] . "'>" . $accountnames[$i][1] . "</option>";
}
$userhtml .= "</select>";
$userhtml .= "</div>";

$userhtml .= "
	   <div class='form-group col-md-4'>
	   <label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
	   <input type='date' name='startdate' id='startdate' class='form-control' value='" . date("Y-m-d", strtotime("-1month")) . "'>
	 </div>
	 <div class='form-group col-md-4'>
	   <label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
	   <input type='date' name='enddate' id='enddate' class='form-control' value='" . date("Y-m-d") . "'>
	 </div>
	 </div>";

$userhtml .= "<div class='d-flex justify-content-center'>

<button id='savebutton' name='savebutton' class='btn btn-sm m-1 w-25 btn-primary'
title='click to save the data.'>View</button>

<button onclick='window.print();' id='print button' name='print-button' class='btn btn-sm m-1 w-25 btn-primary'
title='click to print report.'>Print&nbsp;<i class='fa fa-print'></i></button>
<button onclick='exportExcel(\"#resultdiv\", \"glledger\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary'
title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
</div>";
$userhtml .= "</div>";
$userhtml .= "</div>";
$userhtml .= "</div>";




$userhtml .= "<div id='resultdiv' name='resultdiv'>";
$userhtml .= "</div>";
echo $userhtml;
