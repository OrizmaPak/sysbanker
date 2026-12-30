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
				<h4 align='center' style='color:#003;'>GROUP CURRENT ACCOUNT PROFILE</h4>";
$userhtml .= "<form class='shadow p-2 card bg-info text-white' id='groupcurrentform'>
				<div class='row'>
				  <div class='form-group col-6'>
					<label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
					<input type='date' name='startdate' id='startdate' class='form-control' value=''>
				  </div>
				  <div class='form-group col-6'>
					<label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
					<input type='date' name='enddate' id='enddate' class='form-control' value=''>
				  </div>";
$userhtml .= "<div></form></div>";

$userhtml .= "<div class='col-12'><div class='d-flex justify-content-center'>
				
				<input type='button' id='savebutton' name='savebutton' value='View' class='btn btn-sm m-1 w-25 btn-primary'
				title='click to view savings account profile.' />
				
				<input onclick='window.print();' type='button' id='print-button' name='print-button' value='Print' class='btn btn-sm m-1 w-25 btn-primary' title=' title='click to print savings account profile.' />
				<input onclick='exportExcel(\"#resultdiv\", \"viewgroupcurrent\");' type='button' id='export-button' name='export-button' value='Export' class='btn btn-sm m-1 w-25 btn-primary' title='click to Export borrowers.' />
				
				</div></div>";

$userhtml .= "</div></div></div>";
$userhtml .= "</div>";
$userhtml .= "<div id='resultdiv' name='resultdiv'>";




$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
