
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
	$userhtml = $userhtml . "<div class='container-fluid' style='font-family: \' Verdana, Geneva, Tahoma, 					sans-serif\';'>
				<h3 align='center' style='color:#003;'>SEARCH FORM</h3>
				<div id='userdiv' name='savingsdiv'>
				<div id='savingstable' name='savingstable'>
				<div id='savingstable1' name='savingstable1'>
				<div class='row shadow p-3 mb-3 rounded'>
				<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";


				$userhtml .= "<div class='form-group'><label for='aa'>Search Text&#58;</label>
<input type='text' id='stext' name='stext' class='form-control' title='Enter the text to search' />
</div>";


$userhtml .= "<div align='center' class='my-3'>
					<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
					title='click to reset form.'/>

	<input type='button' id='savebutton' name='savebutton' value='Search' class='btn btn-sm btn-primary'
	title='click to view pending bills.' />";
	

	$userhtml .="</div></div></div></div></div></div>";

	 //second table
	    $userhtml .= "</td><td style='width:395px;'>";
	  $userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' >"; 
	    $userhtml .= "<tr><td align='center' valign='bottom' >&nbsp<input type='hidden' id='hfield' name='hfield' /></td></tr>";
	    $userhtml .= "<tr><td align='left' valign='bottom' >";
	    $userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
	  $userhtml .= "</table>";

	    $userhtml .= "</td></tr>"; 
	  $userhtml .= "</table>";
	$userhtml .= "</div>";
	$userhtml .= "<div id='resultdiv' name='resultdiv'>";

	$userhtml .= "<script type='text/javascript'>";
	$userhtml .= "</script>";
	echo $userhtml;
?>