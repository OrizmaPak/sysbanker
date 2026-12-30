<?php
	session_start();
	require_once 'scripts/FunctionsPage.php';
	if(!isset($_SESSION["username"])){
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
<h4 align='center'>FIXED ACCOUNT REPORT</h4>
<div class='row shadow p-2 rounded bg-info text-white'>

<div class='col-lg-12'>";
$userhtml .= "<div class='row'> <div class='col-md-3'>";
$userhtml .= "<div class='form-group'><label for='columns'>Column Name:</label>
  <select id='columns' name='columns' class='custom-select' title='Select column.'>>";
           		
		  $item = getFieldNames("fixedaccount");
		  $loptions = "";	
		  if($item == null){
			$loptions .= "<option selected>accountnumber</option>";						
		  }else{
			for($i=0;$i<count($item)-3;$i++){
			    $loptions .= "<option> ".$item[$i]."</option>";			
			}
			
		  }
		
    $userhtml .= $loptions . "</select>";
  $userhtml .= "</div></div>";
$userhtml .= "<div class='col-md-3'>";
	    $userhtml .= "<div class='form-group'><label for='filter'>Filter&#58;</label>
<input type='text' id='filter' class='form-control' name='filter' title='Enter a filter, leave blank for all. To match for dates, use YYYY-mm-dd' placeholder='Enter filter' />
</div></div>";

$userhtml .=
"
<div class='form-group col-md-3'>
<label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
<input type='date' name='startdate' id='startdate' class='form-control' value='".date("Y-m-d", strtotime("-1year"))."'>
</div>
<div class='form-group col-md-3'>
<label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
<input type='date' name='enddate' id='enddate' class='form-control' value='".date("Y-m-d")."'>
</div></div>";



	   $userhtml .= "<div class='d-flex justify-content-center'>
	   <button onclick='window.print();' id='print button' name='print-button' class='btn btn-sm m-1 w-25 btn-primary'
title='click to print.'>Print&nbsp;<i class='fa fa-print'></i></button>

<input type='button' id='savebutton' name='savebutton' value='View' class='btn btn-sm m-1 w-25 btn-primary'
title='click to view the data.' />

<button type='button' onclick='exportExcel(\"#printcontainer\", \"fixedreport\");' id='export-button' name='export-button' class='btn btn-sm m-1 w-25 btn-primary'
title='click to export data.'>Export&nbsp;<i class='fa fa-share' ></i></button>

</div>"; 


	  $userhtml .= "</div></div>";

	$userhtml .= "<div id='printcontainer' name='printcontainer' align='center'>";
	$userhtml .= "</div>";

	echo $userhtml; // printContainer(\"printcontainer\");
?>