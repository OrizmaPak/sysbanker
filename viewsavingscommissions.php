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
<h4 align='center' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';''>VIEW SAVINGS COMMISSIONS</h4>
<div class='row shadow p-2 card bg-info text-white'>

<div class='col-lg-12'>";

$userhtml .= "<div class='row'>

<div class='col-sm-6'>

<div class='form-group'><label for='day'>Start Date&#58;</label>
<input type='date' class='form-control' name='enddate' id='startdate' value='" . date("Y-m-d", strtotime("-1 month")) . "'/> </div></div>";

$userhtml .= "<div class='col-sm-6'>

<div class='form-group'><label for='day1'>End Date&#58;</label>
<input type='date' class='form-control' name='enddate' id='enddate' value='" . date("Y-m-d") . "'/> </div></div>";


$userhtml .= "</div></div>";

$userhtml .= "<div class='col-12 d-flex justify-content-center'>
<button type='submit' id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary'
title='click to save the data.'>View</button>
<button onclick='window.print();' type='button' id='print-button' name='print-button' class='btn btn-sm w-25 m-1 btn-primary'
title='click to print.'>Print&nbsp;<i class='fa fa-print'></i></button>

<button onclick='exportExcel(\"#resultdiv\", \"viewsavingcommissions\");' type='button' id='export-button' name='export-button' class='btn btn-sm w-25 m-1 btn-primary'
title='click to export data.'>Export&nbsp;<i class='fa fa-share'></i></button>

</div>";


$userhtml .= "</div>";


$userhtml .= "</div>";
$userhtml .= "<div id='resultdiv' name='resultdiv' align='center' style='visibility:hidden;'>";
$userhtml .= "</div>";


$userhtml .= "</div></div></div></div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
