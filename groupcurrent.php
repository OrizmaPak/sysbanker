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
<h4 align='center' style='color:#003;'>GROUP CURRENT ACCOUNT</h4>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-12'>";
$userhtml .= "<div class='text-left'><small><span class='text-danger'>*</span> Instructions: </small>
<ol>
	<small><li>To open a new account, leave account number field as blank and the system will generate a unique Account number for you</li></small>
	<small><li>If an existing account number is provided, account details will be updated</li></small>
</ol></div>";
$userhtml .= "<h5 align='left' style='color:#003;'>Account Info</h5>
<hr width='90%' align='left' />";
$userhtml .= "<div class='row'>";
$userhtml .= "<div class='form-group col-md-6'><label for='accountnumber'>Account Number&#58;</label>
<input type='text' id='accountnumber' name='accountnumber' class='form-control'
title='Do not enter the account number if you are creating a new account. The system will auto-generate accountnumber for this account' placeholder='Account Number' />
<div class='d-flex justify-content-end'>
<small id='loadingdata' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
<input type='button' class='m-1 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='title='Enter account number and Location or BVN and location, then click retrieve to get account data' />
<input type='button' class='m-1 btn btn-danger btn-sm' id='deletegcbutton' name='deletegcbutton' value='Delete Account'
title='Enter account number and Location, then click to delete account data' /></div>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='bvn'>BVN&#58;</label>
<div class='input-group mb-3'>
<input type='text' id='bvn' name='bvn' class='form-control' title='Enter customer Bank Verification Number.' />
<div class='input-group-append'>
  <button class='btn btn-primary btn sm' id='verifybvnbtn'>Verify&nbsp;Bvn</button>
</div>
</div>
	<small id='confirmbvn' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying...</small>
	</div>";

$userhtml .= "";

$userhtml .= "<div class='form-group col-md-3'><label for='cotrate'>Maintenance Charge&#58;</label>
<input type='text' id='cotrate' name='cotrate' class='form-control'
title='Enter COT rate. Eg. 5' placeholder='Maintenance Charge' />
</div>";

$userhtml .= "<div class='form-group col-md-4'><label for='accountofficer'>Account Officer&#58;</label>
<select type='text' id='accountofficer' class='custom-select' name='accountofficer' title='Enter account officer.' placeholder='Account Officer'> 
<option value=''>--SELECT&nbsp;ACCOUNT&nbsp;OFFICER--</option>";

$users = getUsers();
if ($users['status'] = true) {
  foreach ($users['data'] as $user) {
    $username = $user['username'];
    $name = $user['lastname'] . " " . $user["firstname"];
    $userhtml .= "<option value='$name'>$name</option>";
  }
}
$userhtml .= "</select>
</div>";
$userhtml .= "<div class='form-group col-md-5'><span class='compulsoryformfields text-danger'>*</span><label for='smsalert'>SMS ALert&#58;</label>
<select type='text' id='smsalert' name='smsalert' class='custom-select' title='set if user would recieve SMS Alerts'>
<option value='YES' selected>YES</option> 
<option value='NO'>NO</option> 
<option value='EXEMPT'>EXEMPT</option> 
</select>
<div class='text-left'><small><span class='text-danger'>*</span> Note: </small>
<ol>
  <small><li>YES: Account with recieve sms alert for transactions and will be charged monthly</li></small>
  <small><li>NO: Account will not recieve sms alerts for transactions</li></small>
  <small><li>EXEMPT: Account will recieve sms alerts but will not be charged</li></small>
</ol></div>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='day'>Opening Date&#58;</label>
<input type='date' id='openingdate' name='openingdate' class='form-control' value='" . date("Y-m-d") . "'/>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='location'>Location:</label>
  <select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
	$loptions .= "<option selected>HEADOFFICE</option>";
} else {
	$loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
	foreach ($item as $key => $value) {
		$loptions .= "<option> " . $value . "</option>";
	}
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";


$userhtml .=
"<div class='col-12'>
<h5 align='left' style='color:#003;'>Business Info</h5>
<hr width='90%' align='left' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='registeredname'>Registered Name&#58;</label>
<input type='text' id='registeredname' class='form-control' name='registeredname' title='Enter registered business name.' placeholder='Registered Name' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='registerednumber'>Registered Number&#58;</label>
<input type='text' id='registerednumber' class='form-control' name='registerednumber' title='Enter registered business number.' placeholder='Registered Number' />
</div>";


$userhtml .= "<div class='form-group col-md-6'><label for='contactaddress'>Office Address&#58;</label>
<input type='text' id='contactaddress' class='form-control' name='contactaddress' title='Enter contact address.' placeholder='Office Address' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='email'>Email&#58;</label>
<input type='text' id='email' class='form-control' name='email' title='Enter email address.' placeholder='Email' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='telephone'>Telephone&#58;</label>
<input type='text' id='telephone' class='form-control' name='telephone' title='Enter telephone number.' placeholder='Telephone' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='businessnature'>Nature Of Business&#58;</label>
<input type='text' id='businessnature' class='form-control' name='businessnature' title='Enter nature of business.' placeholder='Nature Of Business' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='numbpersons'>Number Of Partners&#58;</label>
<input type='text' id='numbpersons' class='form-control' name='numbpersons' title='Enter number of persons involved.' placeholder='Number Of Partners' />
</div>";


$userhtml .= "<hr width='90%' align='right' />
<h5 align='left' style='color:#003;'>First Referee Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='form-group col-md-6'><label for='refereename'>Referee Name&#58;</label>
<input type='text' id='refereename' class='form-control' name='refereename' title='Enter referee name.' placeholder='Referee Name' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='refereeaddress'>Referee Address&#58;</label>
<input type='text' id='refereeaddress' class='form-control' name='refereeaddress' title='Enter next of referee address.' placeholder='Referee Address' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='refereebank'>Referee Bank&#58;</label>
<input type='text' id='refereebank' class='form-control' name='refereebank' title='Enter referee bank.' placeholder='Referee Bank' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='refereeaccount'>Referee Account No.&#58;</label>
<input type='text' id='refereeaccount' class='form-control' name='refereeaccount' title='Enter referee bank account number.' placeholder='Referee Account No.' />
</div>";

$userhtml .= "<hr width='90%' align='right' />
<h5 align='left' style='color:#003;'>Second Referee Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='form-group col-md-6'><label for='refereename2'>Referee Name&#58;</label>
<input type='text' id='refereename2' class='form-control' name='refereename2' title='Enter referee name.' placeholder='Referee Name' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='refereeaddress2'>Referee Address&#58;</label>
<input type='text' id='refereeaddress2' class='form-control' name='refereeaddress2' title='Enter next of referee address' placeholder='Referee Address' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='refereebank2'>Referee Bank&#58;</label>
<input type='text' id='refereebank2' class='form-control' name='refereebank2' title='Enter referee bank.' placeholder='Referee Bank' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='refereeaccount2'>Referee Account No&#58;</label>
<input type='text' id='refereeaccount2' class='form-control' name='refereeaccount2' title='Enter referee bank account number.' placeholder='Referee Account No' />
</div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-12'>";

$userhtml .= "<div class='row'><div class='col-md-6'>";
$userhtml .= "<h5 align='left' style='color:#003;'>Customer Passport(s)</h5>
<br /> <embed id='userphoto' name='userphoto' height='200' width='390' />";

$userhtml .= "<div class='custom-file mt-2'>
<input type='file' class='custom-file-input' id='userphotoname' name='userphotoname' title='upload an image'>
<label class='custom-file-label' for='userphotoname'>Upload Image</label>
</div></div>";

$userhtml .= "<div class='col-md-6'><h5 align='left' style='color:#003;'>Customer Signature(s)</h5>
<br /> <embed id='userphoto2' name='userphoto2' height='200' width='390' />";

$userhtml .= "<div class='custom-file mt-2'>
<input type='file' class='custom-file-input' id='userphotoname2' name='userphotoname2' title='upload an image'>
<label class='custom-file-label' for='userphotoname2'>Upload Image</label>
</div>";
$userhtml .= "</div></div></div>";
$userhtml .= "<div id='savingstable1'>";
$userhtml .= "</div>";
$userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='removebutton' name='removebutton' value='Remove Partner' class='btn btn-sm btn-danger' title='click to remove partner info.' style='visibility:hidden;'/>

<input type='button' id='partnerbutton' name='partnerbutton' value='Add Partner' class='btn btn-sm btn-primary'
title='click to add partner info.' />

<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' onclick='resetForm()'/>

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>";
$userhtml .= "<div class='text-left'><small><span class='text-danger'>*</span> Instructions: </small>
<ol>
  <small><li>Click on the Add partner button to Add partners to the account</li></small>
  <small><li>Ensure to add the same number of partners as specified in the ``number of partners field``</li></small>
  <small><li>For Accounts with partners, please ensure to scan partners document together and upload as a single file</li></small>
</ol></div>";

$userhtml .= "</div></div>";
$userhtml .= "</div></div></div></div>";
echo $userhtml;
