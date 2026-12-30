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
<h3 align='center' style='color:#003;'>CUSTOMER DOCUMENTATION ENTRY FORM</h3>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-4 mb-3 rounded'>

<div class='col-lg-6' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

	    $userhtml .= "<h5 align='left' style='color:#003;'>Account Info</h5>
<hr width='90%' align='left' />";

	   $userhtml .= "<div class='form-group'><label for='accountnumber'>Account Number&#58;</label>
<input type='text' id='accountnumber' name='accountnumber' class='form-control'
title='Enter customer account number' placeholder='Account Number' />
</div>

<div align='right'>
<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='Enter account number and document id, then click retrieve to get data' />
</div>";
	
	   $userhtml .= "<div class='form-group'><label for='accountname'>Account Name&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' title='Enter ' placeholder='Account Name' />
</div>";

	   $userhtml .= "<h5 align='left' style='color:#003;'>Document Info</h5>
<hr width='90%' align='left' />"; 

	   /*$userhtml .= "<tr>";
	    $userhtml .= "<td align='right'>Document ID:</td>";
	    $userhtml .= "<td>&nbsp</td>";
	    $userhtml .= "<td align='left' colspan='2'>";
	     $userhtml .= "<input type='text' id='documentid' name='documentid' style='width:250px;' title='Enter the document id.' />"; 
	    $userhtml .= "</td> ";
	   $userhtml .= "</tr>";*/
	
	   $userhtml .= "<div class='form-group'><label for='documenttitle'>Document Title&#58;</label>
<input type='text' id='documenttitle' class='form-control' name='documenttitle' title='Enter the title of the document. eg, VISA' placeholder='Document Title' />
</div>";

	  $userhtml .= "</div>";

	 //second table
	    $userhtml .= "<div class='col-lg-6' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";
	  $userhtml = $userhtml . "<div id='savingstable2' name='savingstable2' align='center'
style='font-family: \' Verdana, Geneva, Tahoma, sans-serif;\';'>

<img id='userphoto' name='userphoto' style='border:2px solid #ccc;height: 300px;width:300px;' align='center' class='rounded shadow mt-5' />";
$userhtml .= "<div class='custom-file mt-2'>
<input type='file' class='custom-file-input' id='userphotoname' name='userphotoname' title='upload an image'>
<label class='custom-file-label' for='userphotoname'>Upload Image</label>
</div>";

$userhtml .= "<div align='center' class='my-2'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary'
title='click to save the data.' />

<input type='button' id='deletebutton' name='deletebutton' value='Delete' class='btn btn-sm btn-danger'
title='Enter the account number and document id, then click to delete the data.' />

</div>";
	$userhtml .= "</div></div>";
	$userhtml.="</div></div></div></div></div>";

	$userhtml .= "<script type='text/javascript'>";
	$userhtml .= "</script>";
	echo $userhtml;
