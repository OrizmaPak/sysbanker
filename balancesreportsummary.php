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
			
// <option value='SAVINGS'>SAVINGS</option>
// <option value='ISUSU'>ISUSU</option>
// <option value='CURRENT'>CURRENT</option>
$userhtml = "";
$userhtml = $userhtml . "<div class='container-fluid my-4'>

				<h4 align='center'>SUMMARY CUSTOMER ACCOUNT BALANCES</h4>
";
$userhtml .= "<div class='row shadow bg-info text-white'>";

$userhtml .= "<div class='form-group col-md-6'><label for='category'>Account Type&#58;</label>
		<select id='category' name='category' class='custom-select' title='Select the category of account.'>
			<option selected>--Select&nbsp;Account&nbsp;Type--</option>
			<option value='INDIVIDUAL SAVINGS' selected>INDIVIDUAL SAVINGS</option>
		</select>
</div>";
$userhtml .= "  <div class='form-group col-md-6'><label for='date'>Date&#58;</label>
		<input type='date' class='form-control' id='date' name='date' title='current Date' value='" . date("Y-m-d") . "'/>
</div>";
/*
$userhtml .= "  <div class='form-group col-md-3'><label for='startvalue'>Start&nbsp;Value&#58;</label>
		<input type='text' class='form-control' id='startvalue' name='startvalue' placeholder='Start Value eg, 0 or -10000000.'
		title='Enter start value, eg, 0 or -10000000.' value='0' />
</div>";
$userhtml .= "  <div class='form-group col-md-3'><label for='endvalue'>End&nbsp;Value&#58;</label>
<input type='text' class='form-control' id='endvalue' name='endvalue' placeholder='End Value eg, 0 or 100000000.'
title='Enter end value, eg, 0 or 100000000.' value='1000000' />
</div>"; */


$userhtml .= " <div class='col-12 d-flex justify-content-center'>
	<button id='savebutton' name='savebutton' class='btn btn-sm w-25 m-1 btn-primary'>View</button>
	<button onclick='window.print();' id='print-button' name='print-button' class='btn btn-sm w-25 m-1 btn-primary' title='click to print.'>Print&nbsp;<i class='fa fa-print'></i></button>
	<button onclick='exportExcel(\"#resultdiv\", \"balancesreport\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary'
	title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
   </div>";


$userhtml .= "</div></div>";
$userhtml .= "<div id='resultdiv' name='resultdiv'>";
$userhtml .= "</div>";
echo $userhtml;
