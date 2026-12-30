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
	$userhtml = $userhtml . "<div class='container-fluid'>
			<h3 align='center' style='color:#003;'>STATEMENT OF ACCOUNT</h3>
			<div class='row shadow p-2 rounded bg-info text-white'>";
			$userhtml .= "<div class='form-group col-md-3'><span class='compulsoryformfields text-danger'>*</span><label for='accountnumber'>Account Number&#58;</label>
							<input type='text' id='accountnumber' class='form-control' name='accountnumber' title='Enter the account number' placeholder='Enter Account Number'/>
							<small id='confirmaccount' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying account...</small>
							</div>

							<div class='form-group col-md-3'><span class='compulsoryformfields text-danger'>*</span><label for='accountname'>Account Name&#58;</label>
							<input type='text' id='accountname' class='form-control' name='accountname' title='Enter the account name' placeholder=''/></div> ";

			$userhtml.='<div class="form-group col-md-3">
			<label for="startdate"><i class="fa fa-calendar"></i>&nbsp;Start Date</label>
			<input type="date" name="startdate" id="startdate" class="form-control" value="' . date("Y-m-d", strtotime("-1month")) . '">
			<small class="text-danger hide" style="font-size: 11px;">Start date is required</small>
		  </div>
		  <div class="form-group col-md-3">
			<label for="enddate"><i class="fa fa-calendar"></i>&nbsp;End Date</label>
			<input type="date" name="enddate" id="enddate" class="form-control" value="' . date("Y-m-d") . '">
			<small class="text-danger hide" style="font-size: 11px;">End date is required</small>
		  </div>';

$userhtml .= "<div class='col-12 d-flex justify-content-center'>
	<input type='button' id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary'
	title='click to save the data.' />

	<input onclick='window.print();' type='button' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary'
	title='click to print statement.' />
	
	<button onclick='exportExcel(\"#resultdiv\", \"statement\");' id='export-button' name='export-button' class='btn btn-sm w-25 m-1 btn-primary' title='click to export report.'>Export&nbsp;<i class='fa fa-share'></i></button>
	</div>";

	

	$userhtml .= "</div></div>"; 
	$userhtml .= "<div id='resultdiv' name='resultdiv'>";


	echo $userhtml;
