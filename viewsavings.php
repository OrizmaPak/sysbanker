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
<h3 align='center' style='color:#003;'></h3>
<div class='row'>

<div class='col-lg-12'>";

$userhtml = $userhtml . "<h4 align='center' style='color:#003;'>SAVINGS ACCOUNT PROFILE</h4>";

// $userhtml .= "<h5 align='center' style='color:#003;'>Opening Date</h5>
// ";
$userhtml .= "<form class='shadow p-2 card bg-info text-white' id='collectionsreportform'>
<div class='row'>
  <div class='form-group col-md-3 col-6'>
	<label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
	<input type='date' name='startdate' id='startdate' class='form-control' value=''>
  </div>
  <div class='form-group col-md-3 col-6'>
	<label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
	<input type='date' name='enddate' id='enddate' class='form-control' value='" . date("Y-m-d") . "'>
  </div>";

$userhtml .= "<div class='form-group col-md-3 col-6 hide'><label for='category'>Category&#58;</label>
<select id='category' class='custom-select' name='category' title='Select account category.'>

<option value='NORMAL' >NORMAL</option>
<option value='ISUSU'>ISUSU</option>
</select>
</div>";
$userhtml .= "<div class='form-group col-md-3 col-6'><label for='accountofficer'>Account&nbsp;Officer&#58;</label>
<select id='accountofficer' class='custom-select' name='accountofficer' title='Select account officer.'>

<option value='GENERAL' selected>GENERAL</option>";
$users = getUsers();
if ($users['status'] = true) {
  foreach ($users['data'] as $user) {
    $name = $user['lastname'] . " " . $user["firstname"];
    $userhtml .= "<option value='$name'>$name</option>";
  }
}
$userhtml .= "</select>
</div>";

$userhtml .= "<div class='form-group col-md-3 col-6'><label for='sortcode'>Sort with Account Number or Account Name</label>
<input type='text' id='sortcode' class='form-control' name='sortcode' title='Enter a account number or account name, leave blank for all.' />
</div>";
$userhtml .= "<div></form></div>";

$userhtml .= "<div class='col-12'><div class='d-flex justify-content-center'>
<button id='savebutton' name='savebutton' class='btn btn-sm w-25 m-1 btn-primary'
title='click to view savings account profile.'>View</button>

<button onclick='window.print();' id='print-button' name='print-button' class='btn btn-sm w-25 m-1 btn-primary' title=' title='click to print savings account profile.'>Print&nbsp;<i class='fa fa-print'></i></button>

<button onclick='exportExcel(\"#resultdiv\", \"viewsavings\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary' title='click to Export borrowers.'>Export&nbsp;<i class='fa fa-share'></i></button>

</div></div>";

$userhtml .= "</div></div></div>";





// second table

// $userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' >";
// $userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='hfield' name='hfield' /></td></tr>";
// $userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
// $userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
// $userhtml .= "</table>";

// $userhtml .= "</td></tr>";
// $userhtml .= "</table>";
$userhtml .= "</div>";
$userhtml .= "<div id='resultdiv' name='resultdiv'>";
$userhtml .= "</div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
