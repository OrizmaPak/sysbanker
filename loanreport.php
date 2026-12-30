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
<h4 class='text-center'>LOAN ACCOUNT REPORT</h4>
<div class='row shadow p-3 mb-3 rounded bg-info text-white'>

<div class='col-lg-12'>";
		 $userhtml .="<div class='row'>";
  $userhtml .="<div class='col-md-6'>";
$userhtml .= "<div class='form-group'><label for='officer'>Select Loan Officer:</label>
  <select id='officer' name='officer' class='custom-select' title='Select item if applicable else select NOT APPLICABLE.'>";
           		
		  $officers = getNewLoanOfficers();
$loptions = "<option value='ALL'>ALL</option>";	
		  if($officers == null){
			$loptions .= "<option selected>NOT AVAILABLE</option>";						
		  }else{			
			foreach($officers as $key => $value){
		$loptions .= "<option value='" . $value . "'> " . $value . "</option>";			
			}
			
		  }
		
    $userhtml .= $loptions . "</select>";
  $userhtml .= "</div>";	
  $userhtml .="</div>";
$userhtml .="<div class='col-md-6'>";
	    $userhtml .= "<div class='form-group'><label for='filter'>Account Number&#58;</label>
<input type='text' id='filter' class='form-control' name='filter' title='Enter aaccount number, leave blank for all.' placeholder='Account Number' />
</div>";
  $userhtml .="</div>";
$userhtml .= "<div class='col-md-4'>";
	    $userhtml .= "<div class='form-group'><label for='loantype'>Type&#58;</label>
<select id='loantype' class='custom-select' name='loantype' title='Select facility type.''>
<option disabled selected='selected'>--Select&nbsp;Type--</option>
<option value='LOANS' selected>Loans</option>";
// $userhtml .= "<option value='OD'>OD</option>";
$userhtml .= "</select>
</div>";
	     $userhtml .="</div>";
$userhtml .= "<div class='col-md-4'>";
	    $userhtml .= "<div class='form-group'><label for='performancestatus'>Performance Status&#58;</label>
<select id='performancestatus' class='custom-select' name='performancestatus' title='Select performance status.'>
<option disabled selected='selected'>--Select&nbsp;Performance Status--</option>
 <option value='ALL' selected>ALL</option>
	      <option value='PERFORMING'>PERFORMING</option>
	      <option value='PASS AND WATCH'>PASS AND WATCH</option>
	      <option value='SUB-STANDARD'>SUB-STANDARD</option>
	      <option value='DOUBTFUL'>DOUBTFUL</option>
	      <option value='LOST'>LOST</option>
</select>
</div>";

$userhtml .= "</div>";

$userhtml .= "<div class='form-group col-md-4'><label for='purpose'>Sector/Purpose&#58;</label>
<select id='purpose' class='custom-select' name='purpose' title='Select sector or purpose of facility.'>
<option disabled selected='selected'>--Select&nbsp;Sector/Purpose--</option>
      <option value='ALL' selected>ALL</option>
	      <option value='AGRICULTURE'>AGRICULTURE</option>
	      <option value='CONSUMER/PERSONAL'>CONSUMER/PERSONAL</option>
	      <option value='COMMERCE'>COMMERCE</option>
	      <option value='MANUFACTURING'>MANUFACTURING</option>
	      <option value='REAL ESTATE/CONSTRUCTION'>REAL ESTATE/CONSTRUCTION</option>
	      <option value='COMMUNICATION'>COMMUNICATION</option>
	      <option value='HOSPITALITY'>HOSPITALITY</option>
	      <option value='MEDICAL'>MEDICAL</option>
	      <option value='EDUCATION'>EDUCATION</option>
	      <option value='OTHERS'>OTHERS</option>
</select>
</div></div>";
$userhtml .=
	"<div class='row'>
	  <div class='form-group col-6'>
	  <label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
	  <input type='date' name='startdate' id='startdate' class='form-control' value='" . date("Y-m-d", strtotime("-1month")) . "'>
	</div>
	<div class='form-group col-6'>
	  <label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
	  <input type='date' name='enddate' id='enddate' class='form-control' value='" . date("Y-m-d") .
	"'>
	</div>
</div>";

$userhtml .= "<div class='d-flex justify-content-center'>
<button id='savebutton' name='savebutton' class='btn btn-sm w-25 m-1 btn-primary'
title='click to save the data.'>View</button>

<button onclick='window.print();' id='print-button' name='print-button' class='btn btn-sm w-25 m-1 btn-primary'
title='click to print.'>Print&nbsp;<i class='fa fa-print'></i></button>

<button id='export-button' onclick='exportExcel(\"#resultdiv\", \"loanreport\");' name='export-button' class='btn btn-sm w-25 m-1 btn-primary'
title='click to export data.'>Export&nbsp;<i class='fa fa-share'></i></button>

</div>";

$userhtml .= "</div>";
$userhtml .= "</div>";
$userhtml .= "<div id='resultdiv' name='resultdiv'>";
$userhtml .= "</div>";
echo $userhtml;
