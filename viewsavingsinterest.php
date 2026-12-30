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
<h4 align='center'>VIEW SAVINGS INTERESTS</h4>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-2 card bg-info text-white'>

<div class='col-lg-12'>";

$userhtml .= "<div class='row'>
<div class='form-group col-6'><label for='day'>Start Date&#58;</label>
<input type='date' class='form-control' name='startdate' id='startdate' value='" . date("Y-m-d", strtotime("-1 month")) . "'/> </div>";

$userhtml .= "<div class='form-group col-6'><label for='day1'>End Date&#58;</label>
<input type='date' class='form-control' name='enddate' id='enddate' value='" . date("Y-m-d") . "'/></div>";


$userhtml .= "</div></div>";

$userhtml .= "<div class='col-12 d-flex justify-content-center'>
<button type='submit' id='savebutton' name='savebutton' value='View' class='btn btn-sm m-1 w-25 btn-primary'
title='click to save the data.'>View</button>
<button onclick='window.print();' type='button' id='print-button' name='print-button' class='btn btn-sm m-1 w-25 btn-primary'
title='click to print.''>Print&nbsp;<i class='fa fa-print'></i></button>

<button onclick='exportExcel(\"#resultdiv\", \"viewsavingsinterest\");' type='button' id='export-button' name='export-button' class='btn btn-sm m-1 w-25 btn-primary'
title='click to export data.'>Export&nbsp;<i class='fa fa-share'></i></button>

</div>";
$userhtml .= "</div>";



//second table
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='hfield' name='hfield' /></td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
$userhtml .= "</table>";



$userhtml .= "<div id='resultdiv' name='resultdiv'>";
$userhtml .= "</div>";

$userhtml .= "</div>";


$userhtml .= "</div></div></div></div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
