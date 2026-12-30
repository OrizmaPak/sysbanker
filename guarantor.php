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
<h4 align='center' style='color:#003;'>GUARANTORS FORM</h4>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12 row'>";

$userhtml .= "<div class='col-12'><h5 align='left' style='color:#003;'>Bio Data</h5>
<hr width='90%' align='left' /></div>";

$userhtml .= "<div class='form-group col-md-6'><label for='idnumber'>ID Number&#58;</label>
<input type='text' id='idnumber' name='idnumber' class='form-control' title='Enter id number' placeholder='idnumber' />
<div align='right'>
<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='title='Enter account number and Location or BVN and location, then click retrieve to get account data' />
</div>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='idtype'>ID Type&#58;</label>
<select id='idtype' class='custom-select' name='idtype' title='Select type of id.'>
<option disabled selected='selected'>--Select&nbsp;IDType--</option>
	      <option value='Drivers Licence'>Drivers Licence</option>
	      <option value='National ID Card'>National ID Card</option>
	      <option value='International Passport'>International Passport</option>
	      <option value='Pencom ID'>Pencom ID</option>
	      <option value='Other ID'>Other ID</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='nametitle'>Title&#58;</label>
<input type='text' id='nametitle' name='nametitle' class='form-control'
title='Enter title.' placeholder='Title' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='lastname'>Last Name&#58;</label>
<input type='text' id='lastname' class='form-control' name='lastname' title='Enter last name.' placeholder='Last Name' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='firstname'>First Name&#58;</label>
<input type='text' id='firstname' class='form-control' name='firstname' title='Enter first name.' placeholder='First Name' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='othernames'>Other Names&#58;</label>
<input type='text' id='othernames' class='form-control' name='othernames' title='Enter last name.' placeholder='Other Names' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='maritalstatus'>Marital Status&#58;</label>
<select id='maritalstatus' class='custom-select' name='maritalstatus' title='Select type of id.'>
<option disabled selected='selected'>--Select&nbsp;Marital Status--</option>
	      <option value='Married'>Married</option>
	      <option value='Single'>Single</option>
	      <option value='Widow'>Widow</option>
	      <option value='Seperated'>Seperated</option>
</select>
</div>";


$userhtml .= "<div class='form-group col-md-6'><label for='day'>Date of Birth&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select'>";
$loptions = "";
$loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='year' id='year' class='custom-select'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate . "")) . "</option>";
for ($i = 1900; $i <= date("Y") + 1; $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";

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

$userhtml .= "<div class='form-group col-md-6'><label for='gender'>Gender&#58;</label>
<select id='gender' class='custom-select' name='gender' title='Select gender.'>
<option disabled selected='selected'>--Select&nbsp;Gender--</option>
	     <option value='FEMALE'>FEMALE</option>
	     <option value='MALE'>MALE</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='htelephone'>Home Telephone&#58;</label>
<input type='text' id='htelephone' class='form-control' name='htelephone' title='Enter Home telephone number.' placeholder='Home Telephone' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='telephone'>Work Telephone&#58;</label>
<input type='text' id='wtelephone' class='form-control' name='wtelephone' title='Enter work telephone number.' placeholder='Work Telephone' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='telephone'>Mobile Telephone&#58;</label>
<input type='text' id='mtelephone' class='form-control' name='mtelephone' title='Enter Mobile telephone number.' placeholder='Mobile Telephone' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='email'>Email&#58;</label>
<input type='text' id='email' class='form-control' name='email' title='Enter email address.' placeholder='Email' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='occupation'>Occupation&#58;</label>
<input type='text' id='occupation' class='form-control' name='occupation' title='Enter occupation.' placeholder='Occupation' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='nationality'>Nationality&#58;</label>
<input type='text' id='nationality' class='form-control' name='nationality' title='Enter nationality.' placeholder='Nationality' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='employer'>Employer&#58;</label>
<input type='text' id='employer' class='form-control' name='employer' title='Enter employer name' placeholder='Employer' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='ownertenant'>owner-tenant Info&#58;</label>
<select id='ownertenant' class='custom-select' name='ownertenant' title='Select owner-tenant Info.'>
<option disabled selected='selected'>--Select&nbsp;Type--</option>
	     <option value='Owner'>Owner</option>
	     <option value='Tenant'>Tenant</option>
</select>
</div>";

$userhtml .= "<div class='col-12'><h5 align='left' style='color:#003;'>Address Info</h5>
<hr width='90%' align='left' /></div>";

$userhtml .= "<div class='form-group col-md-6'><label for='residentialaddress'>Residential Address&#58;</label>
<input type='text' id='residentialaddress' class='form-control' name='residentialaddress' title='Enter residential address' placeholder='Residential Address' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='postaladdress'>Postal Address&#58;</label>
<input type='text' id='postaladdress' class='form-control' name='postaladdress' title='Enter postal address' placeholder='Postal Address' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='employeraddress'>Employer Address&#58;</label>
<input type='text' id='employeraddress' class='form-control' name='employeraddress' title='Enter employer address' placeholder='Employer Address' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='customeridnumber'>Customer BVN <small class='text-muted'>(BVN of customer being guaranteed)</small>&#58;</label>
<input type='text' id='customeridnumber' class='form-control' name='customeridnumber' title='EnterBVN of the customer that is being guaranteed. ' placeholder='Customer BVN' />
</div>";

$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-12 row'>";

$userhtml = $userhtml . "<div class='col-md-6' id='savingstable2' name='savingstable2'>";
$userhtml .= "<h5 align='left' style='color:#003;'>Guarantor(s) Passport(s)</h5>
<hr width='90%' align='left' /> <br /> <img id='userphoto' name='userphoto' class='shadow'  height='200' width='390' />";

$userhtml .=
	"<div class='custom-file mt-2'>
<input type='file' class='custom-file-input' id='userphotoname' name='userphotoname' title='upload an image'>
<label class='custom-file-label' for='userphotoname'>Upload Image</label>
</div></div>";

$userhtml .= "<div class='col-md-6'><h5>Guarantor(s) Signature(s)</h5>
<hr width='90%' align='left' /> <br /> <img id='userphoto2' name='userphoto2' class='shadow' height='200' width='390' />";

$userhtml .= "<div class='custom-file mt-2'>
<input type='file' class='custom-file-input' id='userphotoname2' name='userphotoname2' title='upload an image'>
<label class='custom-file-label' for='userphotoname2'>Upload Image</label>
</div>";

$userhtml .= "</div></div>";

$userhtml .= "<div class='d-flex justify-content-center w-100 my-3'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />

</div>";

$userhtml .= "</div></div>";
$userhtml .= "</div></div></div></div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
