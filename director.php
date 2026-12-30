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
<h3 align='center' style='color:#003;'>DIRECTORS FORM</h3>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>";





$userhtml .= "<div class='col-lg-12 row'>";

$userhtml .= "<div class='col-12'><h5 align='left' style='color:#003;'>Bio Info</h5>
<hr width='90%' align='left' /></div>";



$userhtml .= "<div class='form-group col-md-6'><label for='idnumber'>ID Number&#58;</label>
<input type='text' id='idnumber' name='idnumber' class='form-control'
title='p' placeholder='ID Number' />
<div align='right'>
<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='Enter account number and Location, then click retrieve to get account data' />
</div>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='idtype'>ID Type&#58;</label>
<select id='idtype' class='custom-select' name='idtype' title='Select type of id.'>
<option disabled selected='selected'>--Select&nbsp;ID&nbsp;Type--</option>
<option value='Drivers Licence'>Drivers Licence</option>
<option value='National ID Card'>National ID Card</option>
<option value='International Passport'>International Passport</option>
<option value='Pencom ID'>Pencom ID</option>
<option value='Other ID'>Other ID</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='registrationnumber'>Business Reg. Number&#58;</label>
<input type='text' id='registrationnumber' class='form-control' name='registrationnumber' title='Enter business registration number of the company.' placeholder='Reg. Number' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='nametitle'>Title&#58;</label>
<input type='text' id='nametitle' class='form-control' name='nametitle' title='Enter title' placeholder='Title' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='lastname'>Last Name&#58;</label>
<input type='text' id='lastname' class='form-control' name='lastname' title='Enter last name' placeholder='Last Name' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='firstname'>First Name&#58;</label>
<input type='text' id='firstname' class='form-control' name='firstname' title='Enter first name' placeholder='First Name' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='othernames'>Other Name&#58;</label>
<input type='text' id='othernames' class='form-control' name='othernames' title='Enter other names' placeholder='Other Name' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='maritalstatus'>Marital Status&#58;</label>
<select id='maritalstatus' class='custom-select' name='maritalstatus' title='Select type of id.'>
<option disabled selected='selected'>--Select&nbsp;Marital&nbsp;Status--</option>
  <option value='Married'>Married</option>
	      <option value='Single'>Single</option>
	      <option value='Widow'>Widow</option>
	      <option value='Seperated'>Seperated</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='sharesalloted'>Shares Alloted&#58;</label>
<input type='text' id='sharesalloted' class='form-control' name='sharesalloted' title='Enter shares alloted to director.' placeholder='Shares Alloted' />
</div>";

$userhtml .= "
<div class='form-group col-md-6'><label for='day'>Date Of Birth&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select' title='select day'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select' title='select month'>";
$loptions = "";
$loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='year' id='year' class='custom-select' title='select year.'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate . "")) . "</option>";
for ($i = date("Y") - 1; $i >= 1900; $i--) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";

$userhtml .= "
<div class='form-group col-md-6'>
<label for='day'>Date Of Appointment&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day1' id='day1' class='custom-select' title='select date.'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month1' id='month1' class='custom-select' title='select month.'>";
$loptions = "";
$loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
	$loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='year1' id='year1' class='custom-select' title='select year.'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate . "")) . "</option>";
for ($i = 2000; $i <= date("Y") + 1; $i++) {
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


$userhtml .=
"<div class='form-group col-md-6'><label for='gender'>Gender&#58;</label>
<select id='gender' class='custom-select' name='gender' title='Select gender.'>
<option disabled selected='selected'>--Select&nbsp;Gender--</option>
 <option value='FEMALE'>FEMALE</option>
	      <option value='MALE'>MALE</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='htelephone'>Home Telephone&#58;</label>
<input type='text' id='htelephone' class='form-control' name='htelephone' title='Enter home telephone number' placeholder='Home Telephone' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='wtelephone'>Work Telephone&#58;</label>
<input type='text' id='wtelephone' class='form-control' name='wtelephone' title='Enter work telephone number' placeholder='Work Telephone' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='mtelephone'>Mobile Telephone&#58;</label>
<input type='text' id='mtelephone' class='form-control' name='mtelephone' title='Enter mobile telephone number' placeholder='Mobile Telephone' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='email'>Email&#58;</label>
<input type='text' id='email' class='form-control' name='email' title='Enter email address' placeholder='Email' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='occupation'>Occupation&#58;</label>
<input type='text' id='occupation' class='form-control' name='occupation' title='Enter Occupation' placeholder='Occupation' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='nationality'>Nationality&#58;</label>
<input type='text' id='nationality' class='form-control' name='nationality' title='Enter Nationality' placeholder='Nationality' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='ownertenant'>Owner-tenant Info&#58;</label>
<select id='ownertenant' class='custom-select' name='ownertenant' title='Select housing info.'>
<option disabled selected='selected'>--Select&nbsp;Owner-tenant Info--</option>
    <option value='Owner'>Owner</option>
	      <option value='Tenant'>Tenant</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='residentialaddress'>Residential Address&#58;</label>
<input type='text' id='residentialaddress' class='form-control' name='residentialaddress' title='Enter residential address' placeholder='Residential Address' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='postaladdress'>Postal Address&#58;</label>
<input type='text' id='postaladdress' class='form-control' name='postaladdress' title='Enter Postal Address' placeholder='Postal Address' />
</div>";
$userhtml .= "</div>";

$userhtml .= "<div class='d-flex justify-content-center w-100 my-2'>
	<input type='button' id='resetbutton' name='resetbutton' value='Reset'
	class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>
	
	<input type='button' id='savebutton' name='savebutton' value='Save'
	class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />
	
	</div>";
$userhtml .= "</div>";

//second table
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr ><td align='center' valign='bottom' style='width:395px;'>&nbsp</td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp</td></tr>";
$userhtml .= "</table>";

$userhtml .= "</div></div></div></div></div></div>";

$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
