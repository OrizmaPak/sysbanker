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
				<h4 align='center' style='color:#003';'>VIEW PAYROLL TOTALS</h4>
		<div class='rounded shadow bg-info text-white row p-1'>";
$userhtml .= "<div class='form-group col-md-6'>
		<label for='currency''>Sort&nbsp;By&nbsp;Currency&#58;</label>
		<select id='currency' name='currency' class='custom-select' title='Select currency to sort' placeholder='Currency'>
		    <option value=''>--SELECT CURRENT--</option>
		    <option value='NGN'>NGN</option>
			<option value='USD'>USD</option>
			<option value='EURO'>EURO</option>
			<option value='GBP'>GBP</option>
		</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'>
<label for='day'>Month&nbsp;Info&#58;</label>";
$userhtml .= "<div class='d-flex'><select select name='month' id='month' class='custom-select'>";
	   $loptions = "";
	   $loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
	   for ($i = 1; $i <= 12; $i++) {
	   $loptions .= "<option>" . $i . "</option>";
	   }

$userhtml .= $loptions . "</select>";

$userhtml .= "<select select name='year' id='year' class='custom-select'>";
	   $loptions = "";
for ($i = 2000; $i <= date("Y") + 1; $i++) {
	if (date("Y") == $i) {
		$loptions .= "<option value='$i' selected>" . $i . "</option>";
	} else {
		$loptions .= "<option value='$i'>" . $i . "</option>";
	}
}
	   
	   $userhtml .= $loptions . "</select>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='col-12 d-flex justify-content-center' align='center'>
		<div class='dropdown w-25 m-1'>
		<button class='btn btn-sm w-100 btn-primary dropdown-toggle' type='button' id='dropdownMenuButton' data-toggle='dropdown'>
			View report / Slip
		</button>
		<div class='dropdown-menu'>
		<a id='savebutton' name='savebutton' class='dropdown-item' href='#' title='click to view the report.'>View Report</a>
		<a id='viewslip' name='viewslip' class='dropdown-item' href='#' title='click to view the pay slips.'>View PaySlip</a>
		</div>
		</div>
	   <input onclick='window.print();' type='button' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary' title='click to print report.'/>
	   <input onclick='exportExcel(\"#resultdiv\", \"viewpayrollamount\");' type='button' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary' title='click to export data.'/>
   </div>"; 

	  $userhtml .= "</div></div>";

//second table
$userhtml .= "<div id='resultdiv' name='resultdiv'> </div>";
echo $userhtml;
