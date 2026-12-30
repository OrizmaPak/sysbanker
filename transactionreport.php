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
				<h4 align='center'>CURRENT AND SAVINGS TRANSACTIONS</h4>
				<div class='row shadow p-2 rounded bg-info text-white'>";


$userhtml .= "<div class='form-group col-md-4'><label for='category'>Category&#58;</label>
				<select id='category' class='custom-select' name='category' title='Select the category of account.'>
				<option value='' selected'>--Select&nbsp;&nbsp;--</option>";
// $userhtml .= "<option value='SAVINGS'>SAVINGS</option>
// 				<option value='ISUSU'>ISUSU</option>
// 				<option value='CURRENT'>CURRENT</option>";
$userhtml .= "<option value='INDIVIDUAL SAVINGS'>INDIVIDUAL SAVINGS</option>
              <option value='GLACCOUNT'>GLACCOUNT</option>
				</select>
				</div>
				<div class='form-group col-md-4'>
				<label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
				<input type='date' name='startdate' id='startdate' class='form-control' value='" . date("Y-m-d", strtotime("-1month")) . "'>
			  </div>
			  <div class='form-group col-md-4'>
				<label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
				<input type='date' name='enddate' id='enddate' class='form-control' value='" . date("Y-m-d") . "'>
			  </div>";

$userhtml .= "<div class='col-12 my-2 d-flex justify-content-center'>

	<button id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary'
	title='click to view customers transaction report.'>View</button>

	<button onclick='window.print();' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary'
	title='click to print report'>Print&nbsp;<i class='fa fa-print'></i></button>
	<button onclick='exportExcel(\"#resultdiv\", \"transactionreport\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary'
	title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>

	</div>";



$userhtml .= "</div></div>";
$userhtml .= "<div id='resultdiv' name='resultdiv' >";
echo $userhtml;
