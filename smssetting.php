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
					<h3 align='center'>SMS SETTINGS FORM</h3>
					<div class='row shadow p-3 mb-3 rounded'>

					<div class='col-lg-12'>
					";

$userhtml .= "<h5 align='left'>Account Info</h5>";

$userhtml .= "<div class='row'> <div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='smsusername'>SMS User Name&#58;</label>
						<input type='text' id='smsusername' class='form-control' name='smsusername' title='Enter user name ' placeholder='' />
						</div>
						<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='smspd'>Password&#58;</label>
						<input type='text' id='smspd' class='form-control' name='smspd' title='Enter password.' placeholder='' />
						</div><div class='col-md-12'>
						<div align='right'>
						<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
						title='Enter ' />
						</div>
						</div>
						</div>";


$userhtml .= "<div class='row'> <div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='sender'>Sender&#58;</label>
						<input type='text' id='sender' class='form-control' name='sender' title='Enter sender id.' placeholder='' />
						</div>
						<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='recipient'>Recipient&#58;</label>
						<input type='text' id='recipient' class='form-control' name='recipient' title='Enter recipient.' placeholder='' />
						</div>
						</div>";

$userhtml .= "<div class='row'><div class='form-group col-md-8'><span class='compulsoryformfields text-danger'>*</span><label for='message'>Message&#58;</label>
						<input type='text' id='message' class='form-control' name='message' title='Enter message.' placeholder='' />
						</div><div class='form-group col-md-4'><span class='compulsoryformfields text-danger'>*</span><label for='url'>URL&#58;</label>
						<input type='text' id='url' class='form-control' name='url' title='Enter URL.' placeholder='' />
						</div></div>";

$userhtml .= "<h5 align='left' style='color:#003;broder'>Bank Info</h5>";

$userhtml .= "<div class='row'><div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='mode'>Operation Mode&#58;</label>
						<select id='mode' name='mode' class='form-control' title='Select operation mode.'>
							<option  selected='Select' disabled>--Select--</option>
							<option value='REAL-TIME' selected>REAL-TIME</option>
							<option value='BATCH'>BATCH</option>
							</select>
						</div><div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='url'>Status&#58;</label>
						<select id='status' name='status' class='form-control' title='Select status.'>
						<option value='ON' selected>ON</option>
						<option value='OFF'>OFF</option>
						</select>
						</div></div>";

$userhtml .= "<div class='row'><div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='mode'>Credit GL Account&#58;</label>
						<select id='creditgl' name='creditgl' class='form-control title='Select the gl account to credit.'>";
$item = returnGLAccountIDs();
$loptions = "";
if ($item == null) {
	$loptions .= "<option selected>No Existing Gl Accounts</option>";
} else {
	foreach ($item as $key => $value) {
		$loptions .= "<option> " . $value . "</option>";
	}
}
$userhtml .= $loptions . "Credit GL Account";
$userhtml .= "</select>";
$userhtml .= "</div><div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='smscost'>SMS Cost&#58;</label>
						<input type='text' id='smscost' name='smscost' class='form-control' title='Enter SMS cost.' />
						</div></div>";


$userhtml .= "<div class='d-flex justify-content-center w-100'>
						<input type='button' id='resetbutton' name='resetbutton' value='Reset'
						class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>
						
						<input type='button' id='savebutton' name='savebutton' value='Save'
						class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />
						
						</div>";



$userhtml .= "</div></div></div></div></div></div>";


//second table
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='cqaccountname' name='cqaccountname' /></td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
$userhtml .= "</table>";

$userhtml .= "</td></tr>";
$userhtml .= "</table>";
$userhtml .= "</div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
