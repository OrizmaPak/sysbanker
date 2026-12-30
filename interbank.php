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
<h3 align='center' style='color:#003;'>RECIPIENT FORM</h3>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

	    $userhtml .= "<h5 align='left' style='color:#003;'>Recipient Info</h5>
<hr width='90%' align='left' />";
	   
		// $result = sendCurlGet("https://api.paystack.co/bank");
		// $fresult = json_decode($result,true);
		$result = getBankList();
		// echo json_encode($result);
		// exit;
		//$rowdata = $result->data;
		//$names = " ";
        //foreach($rowdata as $activity){ 
            //$names .= $activity->name;
        //}
		if($result){
			//$data = $fresult[data][0]["name"];
			
$userhtml .= "<div class='form-group'><label for='location'>Recipient Banks:</label>
  <select id='recipientbanks' name='recipientbanks' class='custom-select' title='Select user recipientbanks.'>";

			// for($i=0;$i<count($fresult["data"]);$i++){
			//     $userhtml .= "<option value='" . $fresult["data"][$i]["name"] . "'>" . $fresult["data"][$i]["name"] . "</option>";
			// }
			for($i=0;$i<count($result);$i++){
			    $userhtml .= "<option value='" . $result[$i]["bankname"] . "'>" . $result[$i]["bankname"] . "</option>";
			}
			
			$userhtml .= "</select>";
			//$userhtml .= count($fresult["data"]); //[0]["name"];
  $userhtml .= "</div>";		
		}
           
	   
	    $userhtml .= "<div class='form-group'><label for='nuban'>Type&#58;</label>
<input type='text' id='nuban' class='form-control' name='nuban' title='Enter account number' placeholder='Type' />
</div>";

	   $userhtml .= "<div class='form-group'><label for='recipientaccountnumber'>Account Number&#58;</label>
<input type='text' id='recipientaccountnumber' class='form-control' name='recipientaccountnumber' title='Enter recipient account number.' placeholder='Account Number' />
</div>";
	
	   $userhtml .= "<div class='form-group'><label for='recipientname'>Recipient Name&#58;</label>
<input type='text' id='recipientname' class='form-control' name='recipientname' title='Enter recipient account name.' placeholder='Recipient Name' />
</div>";


	   $userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>"; 


	  $userhtml .= "</div>";
	  	  $userhtml .= "</div>";

	 //second table
	  $userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>"; 
	    $userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='cqaccountname' name='cqaccountname' /></td></tr>";
	    $userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
	    $userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
	  $userhtml .= "</table>";

	  $userhtml.="</div></div></div></div>";

	$userhtml .= "<script type='text/javascript'>";
	$userhtml .= "</script>";
	echo $userhtml;
