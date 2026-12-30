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
						<h4 align='center'>SEARCH INVENTORY</h4>
						<div class='row shadow p-3 mb-3 rounded bg-info text-white'>

						<div class='col-lg-12'>";

	$userhtml .= "<div class='form-group'><label for='filter'><span class='compulsoryformfields text-danger'>*</span>Item&#58;</label>
						<input type='text' id='filter' name='filter' class='form-control' title='Enter the item description or code to search or % to show all.' /> 
						</div>";

	$userhtml .= "<div align='center' class='my-3'>
	<button id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary' title='click to view customers transaction report.'>View</button>
	<button onclick='window.print();' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary' title='click to print report'>Print&nbsp;<i class='fa fa-print'></i></button>
	<button onclick='exportExcel(\"#resultdiv\", \"searchinventory\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary' title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button></div></div></div>";

	$userhtml .= "<div id='resultdiv' name='resultdiv' >";
	$userhtml .= "</div>";
	echo $userhtml;
?>