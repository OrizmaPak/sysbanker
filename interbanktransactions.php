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
<h4 align='center' style='color:#003;'>INTERBANK TRANSACTION FORM</h4>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

$userhtml .= "<h5 align='left' style='color:#003;'>Recipient Info</h5>
<hr width='90%' align='left' />";
$userhtml .= "<div class='row'><div class='col-lg-6 col-md-6 col-sm-12'>";
$userhtml .= "<div class='form-group'><label for='source'>Select Source&#58;</label>
<select id='source' class='custom-select' name='source' title='Select source of transfer.'>
<option value='balance'>balance</option>
</select>
</div></div>";

$result = sendCurlGet("https://api.paystack.co/transferrecipient");
$fresult = json_decode($result, true);
//$rowdata = $result->data;
//$names = " ";
//foreach($rowdata as $activity){ 
//$names .= $activity->name;
//}
if ($result) {
	$userhtml .= "<div class='col-lg-6 col-md-6 col-sm-12'>";
	$userhtml .= "<div class='form-group'><label for='recipientname'>Recipient Name:</label>
  <select id='recipientname' name='recipientname' class='custom-select' title='Select user location.'>";
	for ($i = 0; $i < count($fresult["data"]); $i++) {
		$userhtml .= "<option data='" . $fresult["data"][$i]["details"]["bank_code"] . "' value='" . $fresult["data"][$i]["name"] . " | " . $fresult["data"][$i]["recipient_code"] . "'>" . $fresult["data"][$i]["name"] . "</option>";
	}

	$userhtml .= $loptions . "</select>";
	$userhtml .= "</div></div>";
}

$userhtml .= "<div class='col-lg-6 col-md-6 col-sm-12'>";
$userhtml .= "<div class='form-group'><label for='accountnumber'>Account Number&#58;</label>
<input type='text' id='accountnumber' class='form-control' name='accountnumber' title='Enter Account Number.' placeholder='Account Number' />
</div></div>";

$userhtml .= "<div class='col-lg-6 col-md-6 col-sm-12'>";
$userhtml .= "<div class='form-group'><label for='accountname'>Account Name&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' title='Account Name.' placeholder='Account Name' />
</div></div>";

$userhtml .= "<div class='col-lg-6 col-md-6 col-sm-12'>";
$userhtml .= "<div class='form-group'><label for='amount'>Amount&#58;</label>
<input type='text' id='amount' class='form-control' name='amount' title='Enter amount to transfer' placeholder='Amount' />";
//$userhtml .= "</td><td align='left'>";
//$userhtml .= "<input type='button' id='retrievebutton' name='retrievebutton' value='Retrieve Account' style='width:120px;' title='Enter account number and Location, then click retrieve to get account data' />";
$userhtml .= "</div></div>";

$userhtml .= "<div class='col-lg-6 col-md-6 col-sm-12'>";
$userhtml .= "<div class='form-group'><label for='reference'>Reference&#58;</label>
<input type='text' id='reference' class='form-control' name='reference' title='Enter a unique reference for transfer.' placeholder='Reference' />
</div></div>";
$userhtml .= "<div class='col-lg-6 col-md-6 col-sm-12'>";
$userhtml .= "<div class='form-group'><label for='description'>Description&#58;</label>
<input type='text' id='description' class='form-control' name='description' title='Enter reason for transfer.' placeholder='Description' />
</div></div>";
$userhtml .= "</div>";



$userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Transfer' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>";


$userhtml .= "</div></div></div>";

//second table

$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='cqaccountname' name='cqaccountname' /></td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
$userhtml .= "</table>";


$userhtml .= "</div>";

$userhtml .= "</div></div></div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
