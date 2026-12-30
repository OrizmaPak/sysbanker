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


$userhtml = "<div class='confirm-modal hide'>
<div class='confirm-dialog'>
<i class='fa fa-exclamation-triangle text-danger text-center fa-2x p-1'></i>
  <div class='confirm-title'>
    <h6>Are you sure you want to delete this account ? This operation cannot be undone</h6>
  </div>
  <div class='confirm-actions'>
    <button onclick='closeConfirm()' class='reject-action'><i class='fa fa-times'></i>&nbsp;Cancel</button>
    <button onclick='closeConfirm()' class='accept-action' id='savingsconfirm-btn'>Confirm&nbsp;<i class='fa fa-check'></i></button>
  </div>
</div>
</div>";
$userhtml = $userhtml . "<div class='container-fluid'>
				<h4 align='center'>SAVINGS ACCOUNT FORM</h4>
				<div id='userdiv' name='savingsdiv'>
				<div id='savingstable' name='savingstable'>
				<div id='savingstable1' name='savingstable1'>
				<div class='row shadow py-3 px-2 mb-3 rounded'>

				<div class='col-lg-12'>";
$userhtml .= "<div class='text-left'><small><span class='text-danger'>*</span> Instructions: </small>
<ol>
	<small><li>To open a new account, leave account number field as blank and the system will generate a unique Account number for you</li></small>
	<small><li>If an existing account number is provided, account details will be updated</li></small>
</ol></div>";
$userhtml .= "<h5 align='left' style='color:#003;'>Account Info</h5>";
$userhtml .= "<div class='row'>";
$userhtml .= "<div class='col-md-12 input'>";
$userhtml .= "<div class='row'>
				<div class='form-group col-md-6'><label for='accountnumber'>Account Number&#58;</label>
				<input type='text' id='accountnumber' name='accountnumber' value='' class='form-control' title='Do not enter the account number if you are creating a new account. The system will auto-generate a ten digit accountnumber for this account.' />
				
				<div align='right' class='d-flex justify-content-end'>
				<small id='confirmsavings' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying account...</small>
<input type='button' class='btn btn-primary btn-sm m-1' id='retrievebutton' name='retrievebutton' value='Retrieve Account' title='Enter account number and Location, or BVN and location, then click retrieve to get account data' />
<input type='button' class='btn btn-danger btn-sm m-1' id='deletesgbutton' name='deletesgbutton' value='Delete Account' title='Enter account number and Location, then click to delete account data.' />
</div>
</div>
	<div class='form-group col-md-6'><label for='bvn'>BVN&#58;</label>
		<div class='input-group mb-3'>
		<input type='text' id='bvn' name='bvn' class='form-control' title='Enter customer Bank Verification Number.' />
		<div class='input-group-append'>
		<button class='btn btn-primary btn sm' id='verifybvnbtn'>Verify&nbsp;Bvn</button>
		</div>
		</div>
		<small id='confirmbvn' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying...</small>
	</div>
</div>";

$userhtml .= "<div class='row'>
<div class='form-group col-md-7'><span class='compulsoryformfields text-danger'>*</span><label for='accountname'>Account Name&#58;</label>
<input type='text' id='accountname' name='accountname' class='form-control' title='Enter account name' /> 
</div>
<div class='form-group col-md-5'><span class='compulsoryformfields text-danger'>*</span><label for='smsalert'>SMS ALert&#58;</label>
<select type='text' id='smsalert' name='smsalert' class='custom-select' title='set if user would recieve SMS Alerts'>
<option value='YES'>YES</option> 
<option value='NO' selected>NO</option> 
<option value='EXEMPT'>EXEMPT</option> 
</select>
<div class='text-left'><small><span class='text-danger'>*</span> Note: </small>
<ol>
  <small><li>YES: Account will recieve sms alert for transactions and will be charged monthly</li></small>
  <small><li>NO: Account will not recieve sms alerts for transactions</li></small>
  <small><li>EXEMPT: Account will recieve sms alerts but will not be charged</li></small>
</ol></div>
</div>

</div>";

$userhtml .= "<div class='row'>
	 	<div class='form-group col-md-6'><label for='interestrate'>Interest Rate&#58;</label>
<input type='text' id='interestrate' name='interestrate' class='form-control' title='Enter interest rate.' />
</div>

<div class='form-group col-md-6'><label for='category'>Category&#58;</label>
<select id='category' name='category' class='custom-select' title='Select account category.'>
<option select='selected' disabled>--Select--</option>
<option value='INDIVIDUAL SAVINGS'>INDIVIDUAL SAVINGS</option>";
// $userhtml .= "<option value='NORMAL'>NORMAL</option>
// <option value='ISUSU'>ISUSU</option>";
// $userhtml .= "<option value='JOINT'>JOINT</option>";
$userhtml .= "</select>
</div></div>";

// $userhtml .= "<div align='right' class='col-md-12'>
// <input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='deletesgbutton' name='deletesgbutton' value='Delete Account'
// title='Enter account number and Location, then click to delete account data.' />
// </div>
//  </div>";

$userhtml .=
"<div class='row'>
		 <div class='form-group col-md-6'><label for='day'>Opening Date&#58;</label>
		 <input type='date' id='openingdate' name='openingdate' class='form-control' value='" . date("Y-m-d") . "'/>
		 </div>";

$userhtml .= "<div class='form-group col-md-6'><label for='aa'>Number Of Persons&#58;</label>
<input type='text' id='numbpersons' name='numbpersons' class='form-control' title='Enter number of persons involved.' />
</div>
 </div>";

$userhtml .= "<div class='row'> 
<div class='form-group col-md-6'><label for='location'>Location:</label>
<select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
	$loptions .= "<option selected>HEADOFFICE</option>";
} else {
	$loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
	foreach ($item as $key => $value) {
		if ($_SESSION["location"] != $value) {

			$loptions .= "<option> " . $value . "</option>";
		}
	}
}

$userhtml .= $loptions . "</select>
</div>
<div class='form-group col-md-3'><label for='introducedby'>Introduced By&#58;</label>
<input type='text' id='introducedby' name='introducedby' class='form-control' title='Enter the person that introduced the account holder(s) if any.' />
</div>


<div class='form-group col-md-3'><label for='introduceraccountno'>Introducer Acct No.&#58;</label>
<input type='text' id='introduceraccountno' name='introduceraccountno' class='form-control' title='Enter the number of the introducer if any.' /> 
</div>

 </div>";

$userhtml .= "<div class='row'>
  <div class='form-group col-md-6'><label for='aa'>Mandate&#58;</label>
<input type='text' id='mandate' name='mandate' class='form-control' placeholder='Who to sign' title='Enter the mandate info. Like who and how many to sign' />
</div>
<div class='form-group col-md-6'><label for='aa'>Account Officer&#58;</label>
<select type='text' id='accountofficer' class='custom-select' name='accountofficer' title='Enter account officer.' placeholder='Account Officer'> 
<option value=''>--SELECT&nbsp;ACCOUNT&nbsp;OFFICER--</option>";

$users = getUsers();
if ($users['status'] = true) {
	foreach ($users['data'] as $user) {
		$username = $user['username'];
		$name = $user['lastname'] . " " . $user["firstname"];
		if ($name == $_SESSION['lastname'] . " " . $_SESSION["firstname"]) {
			$userhtml .= "<option value='$name' selected>$name</option>";
		} else {
			$userhtml .= "<option value='$name'>$name</option>";
		}
	}
}
$userhtml .= "</select>
</div>
<div class='col-md-12 mt-2'>
	<h5 align='left' style='color:#003;'>Customer's Commercial Bank Details</h5>
</div>
<div class='form-group col-md-4'>
	<label for='commercialbankname'>Select&nbsp;Commercial&nbsp;bank&#58;</label>
<select type='text' id='commercialbankname' name='commercialbankname' class='custom-select' title='Enter Account Number'>";
$userhtml .= "<option value=''></option>";
$banklist = getBankList();
if (count($banklist) > 0) {
	foreach ($banklist as $bank => $bankname) {
		$userhtml .= "<option value='" . $bankname["bankcode"] . "'>" . $bankname["bankname"] . "</option>";
	}
}
$userhtml .= "</select>
</div>
<div class='form-group col-md-4'>
	<label for='commercialaccountnumber'>Commercial bank Account Number&#58;</label>
<input type='text' id='commercialaccountnumber' name='commercialaccountnumber' class='form-control' placeholder='Enter Account Number' title='Enter Account Number' /><small id='confirmbank' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying...</small>
</div>
<div class='form-group col-md-4'>
<label for='commercialaccountname'>Commercial bank Account Name&#58;</label>
<input type='text' id='commercialaccountname' name='commercialaccountname' class='form-control' placeholder='Enter Account Name' title='Enter Account Name'/>
</div>
</div>";
// $userhtml .= "<div class='row'><div class='col-md-12'>
// 	<h5 align='left' style='color:#003;'>For Joint Accounts Only</h5>
// </div></div>";


$userhtml .= "<div class='row mt-2'><div class='col-md-12'>
	<h5 align='left' style='color:#003;'>Bio Data Info</h5>
</div></div>";

$userhtml .= "<div class='row'>
<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='lastname'>Last Name&#58;</label>
<input type='text' id='lastname' name='lastname' class='form-control' placeholder='Enter last name.' title='Enter last name.' /> 
</div>

<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='firstname'>First Name&#58;</label>
<input type='text' id='firstname' name='firstname' class='form-control'  placeholder='Enter first name.' title='Enter first name.' />
</div>

</div>";

$userhtml .= "<div class='row'>
<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='othernames'>Other Names&#58;</label>
<input type='text' id='othernames' name='othernames' class='form-control' placeholder='Enter other names.' title='Enter other names.' /></div>

<div class='form-group col-md-6'><label for='email'> Email&#58;</label>
<input type='email' id='email' name='email' class='form-control' placeholder='Enter email address.' title='Enter email address.' />
</div>

<div class='form-group col-md-12'><span class='compulsoryformfields text-danger'>*</span><label for='contactaddress'> Contact Address&#58;</label>
<input type='text' id='contactaddress' name='contactaddress' class='form-control' placeholder='Enter contact address.' title='Enter contact address.' />
</div>

</div>";

$userhtml .= "<div class='row'>
<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='telephone'>Telephone&#58;</label>
<input type='text' id='telephone' name='telephone' class='form-control' placeholder='Enter telephone number.' title='Enter telephone number.' /></div>

<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='occupation'> Occupation&#58;</label>
<input type='text' id='occupation' name='occupation' class='form-control' placeholder='Enter occupation.' title='Enter occupation.' />
</div>
</div>";

$userhtml .=
	"<div class='row'>
<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='gender'>Gender&#58;</label>
<select id='gender' name='gender' class='custom-select' title='Select gender.'>
<option value='MALE'>MALE</option>
<option value='FEMALE'>FEMALE</option>
</select>
</div>
<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='maritalstatus'>Marital Status&#58;</label>
<select id='maritalstatus' name='maritalstatus' class='custom-select' title='Select marital status.'>
<option value=''>-- select marital status --</option>
<option value='SINGLE'>SINGLE</option>
<option value='MARRIED'>MARRIED</option>
<option value='WIDOWED'>WIDOWED</option>
<option value='SEPARATED'>SEPARATED</option>
<option value='DIVORCED'>DIVORCED</option>
</select>
</div>
<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='occupation'>Date of Birth&#58;</label>
<input type='date' id='dateofbirth' name='dateofbirth' class='form-control' value='" . date("Y-m-d") .
	"' />
</div>
<div class='form-group col-md-6'><label for='mothermaidenname'>Mother's maiden name&#58;</label>
<input type='text' id='mothermaidenname' name='mothermaidenname' class='form-control' placeholder='Enter mother\"s maiden name' />
</div>";

$states = getStates();

$userhtml .= "<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='stateoforigin'>State Of Origin&#58;</label>
<select id='stateoforigin' name='stateoforigin' class='custom-select' title='state of origin'>
<option value=''>-- select state of origin --</option>";
$userhtml .= "<option value=''>test</option>";
foreach ($states as $state => $value) {
	$userhtml .= "<option value='" . $value["states"] . "'>" . $value["states"] . "</option>";
}
$userhtml .= "</select>
</div>";
$userhtml .= "<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='lga'>LGA of Origin&#58;</label>
<select id='lga' name='lga' class='custom-select' placeholder='Enter LGA of Origin' title='Enter LGA of Origin' />

</select>
<small id='loadingdata' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading lGAs...</small>
<small><span class='text-danger'>*</span> Note: </small>
<ol>
  <small><li>Select a state to see list of LGAs</li></small>
  <small><li>clear preselected to see full list of available LGAs</li></small>
</ol>
</div>";
$userhtml .= "<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='occupation'> Next Of Kin&#58;</label>
<input type='text' id='nextofkin' name='nextofkin' class='form-control' placeholder='Enter next of kin.' title='Enter next of kin.' />
</div>
<div class='form-group col-md-6'><span class='compulsoryformfields text-danger'>*</span><label for='kinaddress'>Kin Address&#58;</label>
<input type='text' id='kinaddress' name='kinaddress' class='form-control' placeholder='Enter next of kin address.' title='Enter next of kin address.' />
</div>";
$userhtml .= "</div>";

// second column
$userhtml .= "<div class='col-md-12 pic' >";

$userhtml .= "<div class='row'><div class='col-md-6'>
	<label for='userphoto'>Customer Passport(s)&#58;</label>
	<div><embed id='userphoto' class='img-fluid border-secondary' name='userphoto' style='height:390px; width:390px;'/></div>
	
	
<label class='' for='userphotoname'>Upload Image</label>
	<div class='input-group' width='100px'>
<input type='file' id='userphotoname' name='userphotoname' title='upload an customer passport'>
</div></div>";

$userhtml .= "<div class='col-md-6'>
	<label for='userphoto'>Customer Signature(s)&#58;</label>
	<div><embed id='userphoto2' class='img-fluid border-secondary' name='userphoto2' style='height:390px; width:390px;' /></div>

<label class='' for='userphotoname2'>Upload Image</label>
	<div class='input-group' width='100px'>
<input type='file' id='userphotoname2' name='userphotoname2' title='upload image signature'>
</div></div></div>";

$userhtml .= "<div class='col-md-12'>";
$userhtml .= "<div align='center' class='m-3'>
	<input type='button' id='partnerbutton' name='partnerbutton' value='Add Partner' class='btn btn-sm btn-primary'
	title='click to add partner info.' />

	<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger' title='click to reset form.'/>

	<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary'
	title='click to view pending bills.' />

	<input type='button' id='removebutton' name='removebutton' value='Remove Partner' class='btn btn-sm btn-primary' style='visibility:hidden;' title='click to remove partner info.'/>";


$userhtml .= "<div>";

$userhtml .= "</div>";
$userhtml .= "<div class='text-left'><small><span class='text-danger'>*</span> Instructions: </small>
<ol>
  <small><li>Click on the Add partner button to Add partners to the account</li></small>
  <small><li>Scroll down to see the fields for adding partner details</li></small>
  <small><li>Ensure to add the same number of partners as specified in the ``number of partners field``</li></small>
  <small><li>For Accounts with partners, please ensure to scan partners document together and upload as a single file</li></small>
</ol></div>";


$userhtml .= "</div>";
$userhtml .= "</div></div></div></div></div></div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
