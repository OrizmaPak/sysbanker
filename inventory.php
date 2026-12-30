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
<h4 align='center'>INVENTORY REGISTRATION FORM</h4>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12'>";

$userhtml .= "<h5 align='left'>Inventory Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='form-group'>
<label for='itemid'>Item ID <small class='text-muted'>(if blank, the system will generate a unique ID for you)</small>&#58;</label>
<input type='text' id='itemid' name='itemid' class='form-control'
title='Enter Item id, eg, 0001.' placeholder='Enter Item ID' />
</div>

<div align='right'>
<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='Enter account number and Location, then click retrieve to get account data' />
</div>";

	$userhtml .= "<div class='row'><div class='col-md-6 col-sm-12'>";
	   $userhtml .= "<div class='form-group'><label for='itemdescription'>Item description&#58;</label>
<input type='text' id='itemdescription' class='form-control' name='itemdescription' title='Enter the Item Description. This is a compulsory field' placeholder='Item description' />
</div>";	
$userhtml .= "</div>";	
$userhtml .= "<div class='col-md-6 col-sm-12'>";
	   $userhtml .= "<div class='form-group'><label for='unitcost'>Unit Cost&#58;</label>
<input type='text' id='unitcost' class='form-control' name='unitcost' title='Enter the unit cost.' placeholder='Unit Cost' />
</div>";
$userhtml .= "</div>";		

$userhtml .= "<div class='col-md-6 col-sm-12'>";
	   $userhtml .= "<div class='form-group'><label for='unitprice'>Unit Price&#58;</label>
<input type='text' id='unitprice' class='form-control' name='unitprice' title='Enter the unit price.' placeholder='Unit Price' />
</div>";	
$userhtml .= "</div>";
	  $userhtml .= "<div class='col-md-6 col-sm-12'>";
	   $userhtml .= "<div class='form-group'><label for='beginbalance'>Quantity&#58;</label>
<input type='number' min='0' id='beginbalance' class='form-control' name='beginbalance' title='Enter the Quantity.' placeholder='Quantity' value='0'/>
</div>";	
$userhtml .= "</div>";	
  $userhtml .= "<div class='col-md-6 col-sm-12'>";
	   $userhtml .= "<div class='form-group'><label for='day'>Entry Date&#58;</label>
	   <input type='date' id='entrydate' class='form-control' name='entrydate' title='Enter entry date' value='" . date("Y-m-d") . "' />	   
</div></div>
";
	  
	    $userhtml .= "<div class='col-md-6 col-sm-12'>";
$userhtml .= "<div class='form-group'><label for='location'>Location:</label>
  <select id='location' name='location' class='custom-select' title='Select user location.'>";
           		
		  $item = getLocationList();
		  $loptions = "";	
		  if($item == null){
			$loptions .= "<option selected>HEADOFFICE</option>";						
		  }else{
			$loptions .= "<option selected>".$_SESSION["location"]."</option>";
			foreach($item as $key => $value){
			    $loptions .= "<option> ".$value."</option>";			
			}
			
		  }
		
    $userhtml .= $loptions . "</select>";
  $userhtml .= "</div></div></div>";

	   $userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input onclick='resetForm()' type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm w-25 btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm w-25 btn-primary'
title='click to save the data.' />

</div>";
	$userhtml .= "</div></div>";
	 //second table
	  $userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>"; 
	    $userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp</td></tr>";
	    $userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
	    $userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
	  $userhtml .= "</table>";
$userhtml.="</div></div></div></div>";

	$userhtml .= "<script type='text/javascript'>";
	$userhtml .= "</script>";
	echo $userhtml;
