<?php
session_start();
header("Content-Type: text/html; charset=ISO-8859-1");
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

$userhtml = '<div class="confirm-modal hide">
    <div class="confirm-dialog">
    <i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
      <div class="confirm-title">
        <h6>Do you want to save this entry? If you are using an existing Staff ID, the existing staff record will automatically be updated. Do you want to continue?</h6>
      </div>
      <div class="confirm-actions">
        <button onclick="closeConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
        <button onclick="closeConfirm()" class="accept-action" id="profileconfirmbtn">Confirm&nbsp;<i class="fa fa-check"></i></button>
      </div>
    </div>
  </div>';
$userhtml = $userhtml . "<div class='container-fluid' style='font-family: \' Verdana, Geneva, Tahoma,
sans-serif;color:#003;font-size:12px\';'>

<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>

<div id='savingstable1' name='savingstable1'>

<h4 align='center'>PERSONNEL PROFILE FORM</h4>
<div class='row mb-4 p-3 rounded shadow' style='font-family:\' Verdana, Geneva, Tahoma, sans-serif\';'>
<div class='col-lg-6'>
	<h5 align='left'>Bio&nbsp;Data&nbsp;Info</h5>
	<hr align='left' width='80%' />
";


$userhtml .= "<div class='form-group'><label for='staffid'>Staff&nbsp;ID&nbsp;(Leave Blank for new Staff)&#58;</label>
<input type='text' id='staffid' name='staffid' value='' class='form-control' title='Enter Staff Id, Leave Blank for new staff. The system will generate a new staff ID' placeholder='Staff Id' />
</div>

<div align='right' class='my-1'>

<small id='loadingdata' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm'
id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='Enter account number and Location, then click retrieve to get account data' />
</div>";

/*$userhtml .= "<tr>"; 
$userhtml .= "<td align='right'>Job Card No.:</td>";
$userhtml .= "<td>&nbsp</td>";
$userhtml .= "<td align='left' colspan='2'>";
$userhtml .= "<input type='text' id='jobcardno' name='jobcardno' style='width:100px;' title='Enter job card no.' /> ";
$userhtml .= "</td> ";
$userhtml .= "</tr>";*/

$userhtml .= "<div class='form-group'><label for='lastname'><span
class='compulsoryformfields text-danger'>*</span>Last&nbsp;Name&#58;</label>
<input type='text' class='form-control' id='lastname' name='lastname' placeholder='Last Name'
title='Enter last name' />
</div>";

$userhtml .= "<div class='form-group'><label for='firstname'><span
class='compulsoryformfields text-danger'>*</span>First&nbsp;Name&#58;</label>
<input type='text' class='form-control' id='firstname' name='firstname' placeholder='First Name'
title='Enter first name' />
</div>";

$userhtml .= "<div class='form-group'><label for='othernames'><span
class='compulsoryformfields text-danger'>*</span>Other&nbsp;Name&#58;</label>
<input type='text' class='form-control' id='othernames' name='othernames' placeholder='Other Name'
title='Enter other name' />
</div>";

$userhtml .= "<div class='form-group'><label for='gender'><span
class='compulsoryformfields text-danger'>*</span>Gender&#58;</label>
<select id='gender' name='gender' class='custom-select' title='Select gender.'>
<option selected disabled>--Select&nbsp;Gender--</option>
<option value='FEMALE'>FEMALE</option>
<option value='MALE'>MALE</option>
</select>
</div>";

$userhtml .= "<div class='form-group'><label for='maritalstatus'><span
class='compulsoryformfields text-danger'>*</span>Marital&nbsp;Status&#58;</label>
<select id='maritalstatus' name='maritalstatus' class='custom-select' title='Select marital status.'>
<option value='SINGLE'>SINGLE</option>
<option value='MARRIED'>MARRIED</option>
<option value='SEPERATED'>SEPERATED</option>
<option value='DIVORCED'>DIVORCED</option>
<option value='WIDOWER'>WIDOWER</option>
</select>
</div>";

$userhtml .= "<div class='form-group'><label for='nationality'><span
class='compulsoryformfields text-danger'>*</span>Nationality&#58;</label>
<input type='text' class='form-control' id='nationality' name='nationality' placeholder='Nationality'
title='Enter nationality.' />
</div>";

$userhtml .= "<div class='form-group'><label for='city'>City&#58;</label>
<input type='text' class='form-control' id='city' name='city' placeholder='City'
title='Enter city.' />
</div>";

$userhtml .= "<div class='form-group'><label for='state'>State&#58;</label>
<input type='text' class='form-control' id='state' name='state' placeholder='State of Origin'
title='Enter state of origin.' />
</div>";

$userhtml .= "<div class='form-group'><label for='ltelephone'>Local&nbsp;Telephone&#58;</label>
<input type='text' class='form-control' id='ltelephone' name='ltelephone' placeholder='Local Telephone'
title='local telephone number.' />
</div>";

$userhtml .= "<div class='form-group'><label for='htelephone'>House&nbsp;Telephone&#58;</label>
<input type='text' class='form-control' id='htelephone' name='htelephone' placeholder='House Telephone'
title='Enter the house telephone number.' />
</div>";

$userhtml .= "<div class='form-group'><label for='mtelephone'><span
class='compulsoryformfields text-danger'>*</span>Mobile&nbsp;Telephone&#58;</label>
<input type='text' class='form-control' id='mtelephone' name='mtelephone' placeholder='Mobile Telephone'
title='Enter the mobile telephone number.' />
</div>";

$userhtml .= "<div class='form-group'><label for='ftelephone'>Foreign&nbsp;Telephone&#58;</label>
<input type='text' class='form-control' id='ftelephone' name='ftelephone' placeholder='Foreign Telephone'
title='Enter the foreign telephone number.' />
</div>";

$userhtml .= "<div class='form-group'><label for='privateemail'><span
class='compulsoryformfields text-danger'>*</span>Private&nbsp;Email&#58;</label>
<input type='email' class='form-control' id='privateemail' name='privateemail' placeholder='Private Email'
title='Enter the private email address.' />
</div>";

$userhtml .= "<div class='form-group'><label for='companyemail'><span
class='compulsoryformfields text-danger'>*</span>Company&nbsp;Email&#58;</label>
<input type='email' class='form-control' id='companyemail' name='companyemail' placeholder='Company Email'
title='Enter the company email address.' />
</div>";

$userhtml .= "<div class='form-group'><label for='homeaddress'>Home&nbsp;Address&#58;</label>
<input type='text' class='form-control' id='homeaddress' name='homeaddress' placeholder='Home Address'
title='Enter home address.' />
</div>";

$userhtml .= "<div class='form-group'><label for='officeaddress'>Office&nbsp;Address&#58;</label>
<input type='text' class='form-control' id='officeaddress' name='officeaddress' placeholder='Office Address'
title='Enter Office address.' />
</div>";

$userhtml .= "<div class='form-group'><label for='healthstatus'>Health&nbsp;Status&#58;</label>
<input type='text' class='form-control' id='healthstatus' name='healthstatus' placeholder='Health Status'
title='Enter health info.' />
</div>";

$userhtml .= "<hr align='right' width='80%' /><h5 align='left'>Additional&nbsp;Personal&nbsp;Info</h5>
<hr align='left' width='80%' />";


$userhtml .= "<div class='form-group'><label for='birthplace'>Place&nbsp;Of&nbsp;Birth&#58;</label>
<input type='text' class='form-control' id='birthplace' name='birthplace' placeholder='Place of Birth'
title='Enter place of birth.' />
</div>";

$userhtml .= "<div class='form-group'><label for='birthareacode'>Place&nbsp;Of&nbsp;Birth&nbsp;Area&nbsp;Code&#58;</label>
<input type='text' class='form-control' id='birthareacode' name='birthareacode' placeholder='Area Code'
title='Enter place of birth.' />
</div>";

$userhtml .= "<div class='form-group'><label for='marriageregistration'>Local&nbsp;Govt&nbsp;Of&nbsp;Marriage&nbsp;Registration&#58;</label>
<input type='text' class='form-control' id='marriageregistration' name='marriageregistration' placeholder='LGA of Marriage Reg.'
title='select marriage registration info.' />
</div>";

$userhtml .= "<div class='form-group'><label for='marriageregistration'>Marriage&nbsp;Reg.&nbsp;Area&nbsp;Code&#58;</label>
<input type='text' class='form-control' id='mareacode' name='mareacode' placeholder='Marriage Reg. Area Code'
title='select place of marriage registration area code.' />
</div>";

$userhtml .= "<div class='form-group'><label for='motherslastname'>Mother's&nbsp;Lastname&#58;</label>
<input type='text' class='form-control' id='motherslastname' name='motherslastname' placeholder='Mothers Lastname'
title='Enter Mother's LastName.' />
</div>";

$userhtml .= "<div class='form-group'><label for='mothersname'>Mother's&nbsp;Name&#58;</label>
<input type='text' class='form-control' id='mothersname' name='mothersname' placeholder='Mothers Name'
title='Enter Mother's Name.' />
</div>";

$userhtml .= "<div class='form-group'><label for='fatherslastname'>Father's&nbsp;Lastname&#58;</label>
<input type='text' class='form-control' id='fatherslastname' name='fatherslastname' placeholder='Fathers Lastname'
title='Enter Father's LastName.' />
</div>";

$userhtml .= "<div class='form-group'><label for='fathersname'>Father's&nbsp;Name&#58;</label>
<input type='text' class='form-control' id='fathersname' name='fathersname' placeholder='Fathers Name'
title='Enter Father's Name.' />
</div>";

$userhtml .= "<div class='form-group'><label for='fax'>Fax&nbsp;Number&#58;</label>
<input type='text' class='form-control' id='fax' name='fax' placeholder='Fax'
title='Enter Fax Number.' />
</div>";

$userhtml .= "<div class='form-group'><label for='passportnumber'>Passport&nbsp;Number&#58;</label>
<input type='text' class='form-control' id='passportnumber' name='passportnumber' placeholder='Passport Number'
title='Enter Passport Number.' />
</div>";

$userhtml .= "<div class='form-group'><label for='day'>Date&nbsp;of&nbsp;Release&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='dayrel' id='dayrel' class='custom-select'
title='Enter release date.'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . ""))
  . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date(
  "m",
  strtotime($entrydate . "")
), date("Y")); $i++) {
  $loptions
    .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions
  . "</select>";
$userhtml .= "</div>";
$userhtml
  .= "<div class='col-sm-4'>
<select select name='monthrel' id='monthrel' class='custom-select' title='release month.'>";
$loptions = "";
$loptions
  .= "<option selected>" . date("m", strtotime($entrydate . ""))
  . "</option>";
for ($i = 1; $i <= 12; $i++) {
  $loptions .= "<option>" .
    $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml
  .= "</div>";
$userhtml
  .= "<div class='col-sm-4'>
<select select name='yearrel' id='yearrel' class='custom-select' title='release year.'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate
  . "")) . "</option>";
for ($i = 2000; $i <= date("Y") + 1; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions
  . "</select>";
$userhtml .= "</div>";
$userhtml
  .= "</div></div>";




$userhtml .= "</div>";

//second table
$userhtml = $userhtml . "<div class='col-lg-6 mt-lg-2'>";


$userhtml .= "<div class='form-group mt-lg-5'><label for='height'>Height&nbsp;&#58;</label>
<input type='text' class='form-control' id='height' name='height'
title='Enter Height.' />
</div>";

$userhtml .= "<div class='form-group'><label for='eyescolour'>Eyes&nbsp;Colour&#58;</label>
<input type='text' class='form-control' id='eyescolour' name='eyescolour'
title='Enter Eye Color.' />
</div>";

$userhtml .= "<div class='form-group'><label for='taxcode'>Tax&nbsp;Code&#58;</label>
<input type='text' class='form-control' id='taxcode' name='taxcode'
title='Enter Tax Code.' />
</div>";

$userhtml .= "<div class='form-group'><label for='quali'>Qualification</label>
<input id='quali' name='quali' class='custom-select' list='qualificationlist'
title='Select qualification.' />
<datalist id='qualificationlist'>
<option>SSSC</option>
<option>OND</option>
<option>HND</option>
<option>BSc</option>
<option>MSc</option>
<option>PHD</option>
</datalist>
</div>";

$userhtml .= "<div class='form-group'><label for='profession'>Profession&#58;</label>
<input type='text' class='form-control' id='profession' name='profession'
title='Enter Profession.' />
</div>";


$userhtml .= "<div class='form-group'><label for='citizenship'>Other&nbsp;Citizenship&#58;</label>
<select id='citizenship' name='citizenship' class='custom-select' title='Select yes or no.'>
<option selected disabled>--Other&nbsp;Citizenship?--</option>
<option value='YES'>YES</option>
<option value='NO'>NO</option>
</select>
</div>";


$userhtml .= "<hr align='left' width='80%' /><h5 align='right'>Hiring&nbsp;Info</h5>
<hr align='right' width='80%' />";

$userhtml .= "<div class='form-group'><label for='department'>Department&#58;</label>
<input type='text' class='form-control' id='department' name='department'
title='the department where staff works.' />
</div>";


$userhtml .= "<div class='form-group'><label for='day'>Appointmen&nbsp;Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select'
title='select loan begin date'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . ""))
  . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date(
  "m",
  strtotime($entrydate . "")
), date("Y")); $i++) {
  $loptions
    .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions
  . "</select>";
$userhtml .= "</div>";
$userhtml
  .= "<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select' title='select loan begin date'>";
$loptions = "";
$loptions
  .= "<option selected>" . date("m", strtotime($entrydate . ""))
  . "</option>";
for ($i = 1; $i <= 12; $i++) {
  $loptions .= "<option>" .
    $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml
  .= "</div>";
$userhtml
  .= "<div class='col-sm-4'>
<select select name='year' id='year' class='custom-select' title='select loan begin date'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate
  . "")) . "</option>";
for ($i = 1970; $i <= date("Y") + 1; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions
  . "</select>";
$userhtml .= "</div>";
$userhtml
  .= "</div></div>";


$userhtml .= "<div class='form-group'><label for='day1'>Birth&nbsp;Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day1' id='day1' class='custom-select'
title='select loan begin date'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . ""))
  . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date(
  "m",
  strtotime($entrydate . "")
), date("Y")); $i++) {
  $loptions
    .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions
  . "</select>";
$userhtml .= "</div>";
$userhtml
  .= "<div class='col-sm-4'>
<select select name='month1' id='month1' class='custom-select' title='select loan begin date'>";
$loptions = "";
$loptions
  .= "<option selected>" . date("m", strtotime($entrydate . ""))
  . "</option>";
for ($i = 1; $i <= 12; $i++) {
  $loptions .= "<option>" .
    $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml
  .= "</div>";
$userhtml
  .= "<div class='col-sm-4'>
<select select name='year1' id='year1' class='custom-select' title='select loan begin date'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate
  . "")) . "</option>";
for ($i = 1950; $i <= date("Y") + 1; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions
  . "</select>";
$userhtml .= "</div>";
$userhtml
  .= "</div></div>";


$userhtml .= "<div class='form-group'><label for='day2'>Retirement&nbsp;Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day2' id='day2' class='custom-select'
title='select loan begin date'>";
// $loptions .= "<option selected>" . date("d", strtotime($entrydate . ""))
// 	. "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date(
  "m",
  strtotime($entrydate . "")
), date("Y")); $i++) {
  $loptions
    .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions
  . "</select>";
$userhtml .= "</div>";
$userhtml
  .= "<div class='col-sm-4'>
<select select name='month2' id='month2' class='custom-select' title='select loan begin date'>";
$loptions = "";
// $loptions.="<option selected>" . date("m", strtotime($entrydate . "" ))
// 					. "</option>" ; 
for ($i = 1; $i <= 12; $i++) {
  $loptions .= "<option>" .
    $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml
  .= "</div>";
$userhtml
  .= "<div class='col-sm-4'>
<select select name='year2' id='year2' class='custom-select' title='select loan begin date'>";
$loptions = "";
// $loptions .="<option selected>" . date("Y", strtotime($entrydate
// . "" )) . "</option>" ; 
for ($i = 2000; $i <= date("Y") + 1; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions
  . "</select>";
$userhtml .= "</div>";
$userhtml
  .= "</div></div>";

$userhtml .= " <div class='form-group'><label for='location'>Location&#58;</label>
<select id='location' name='location' class='custom-select'
title='Select user location.'>
<option selected disabled>--Select&nbsp;Location--&nbsp;
</option>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>HEADOFFICE</option>";
} else {
  $loptions .= "<option value='" . $_SESSION["location"] . "' selected>" . $_SESSION["location"] . "</option>";
  foreach ($item as $key => $value) {
    if ($value != $_SESSION["location"]) {
      $loptions .= "<option value='" . $value . "'> " . $value . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";

$userhtml .= "<div class='form-group'><label for='officetitle'>Position&#58;</label>
<input type='text' class='form-control' id='officetitle' name='officetitle'
title='Enter the title/position of office held by the staff.' />
</div>";

$userhtml .= "<div class='form-group'><label for='level'>Level&#58;</label>
<input type='text' class='form-control' id='level' name='level'
title='Enter the level. This may determine the pay grade' />
</div>";

$userhtml .= "<div class='form-group'><label for='employeetype'>Employee&nbsp;Type&#58;</label>
<input type='text' class='form-control' id='employeetype' name='employeetype'
title='Enter the type of employee. Could be used to classify staff' />
</div>";

$userhtml .= "<div class='form-group'><label for='overtimerate'>Overtime&nbsp;Rate/Hour&#58;</label>
<input type='text' class='form-control' id='overtimerate' name='overtimerate'
title='Enter the overtime rate per hour.' />
</div>";

$userhtml .= "<div class='form-group'><label for='dailyph'>Total&nbsp;Allowances&#58;</label>
<input type='text' class='form-control' id='dailyph' name='dailyph'
title='Enter the daily PH allowable' />
</div>";

$userhtml .= "<div class='form-group'><label for='amountunit'>Amount&nbsp;Unit&#58;</label>
<input type='text' class='form-control' id='amountunit' name='amountunit'
title='Enter the amount unit.' />
</div>";

$userhtml .= "<div class='form-group'><label for='vacationperiod'>Vacation&nbsp;Period&nbsp;Per&nbsp;Month&#58;</label>
<input type='text' class='form-control' id='vacationperiod' name='vacationperiod'
title='Enter the vacation period per month, eg, 2.5' />
</div>";

$userhtml .= "<hr align='left' width='80%' /><h5 align='left'>Next&nbsp;Of&nbsp;Kin</h5>
<hr align='right' width='80%' />";

$userhtml .= "<div class='form-group'><label for='nextofkin'>Next&nbsp;Of&nbsp;Kin&#58;</label>
<input type='text' class='form-control' id='nextofkin' name='nextofkin'
title='Enter name of next of kin.' />
</div>";

$userhtml .= "<div class='form-group'><label for='kintelephone'>Kin&nbsp;Telephone&#58;</label>
<input type='text' class='form-control' id='kintelephone' name='kintelephone'
title='Enter next of kin telephone number.' />
</div>";

$userhtml .= "<div class='form-group'><label for='kinemail'>Kin&nbsp;Email&#58;</label>
<input type='text' class='form-control' id='kinemail' name='kinemail'
title='Enter next of kin email.' />
</div>";

$userhtml .= "<div class='form-group'><label for='relationship'>Kin&nbsp;Relationship&#58;</label>
<input type='text' class='form-control' id='relationship' name='relationship'
title='Enter next of kin relationship, eg, Mother.' />
</div>";


$userhtml .= "<div class='form-group'><label for='kinaddress'>Kin&nbsp;Contact&nbsp;Address&#58;</label>
<input type='text' class='form-control' id='kinaddress' name='kinaddress'
title='Enter next of kin address.' />
</div>";
$userhtml .= "<h5 align='left'>Profile&nbsp;Info</h5>
<hr align='right' width='80%' />";
$userhtml = $userhtml . "<div id='savingstable2' name='savingstable2'>";

$userhtml .= "<div style='height:375px' align='center'><div align='center' style='width:395px;'><img id='userphoto' name='userphoto' height='350' width='390' /></div></div>";
$userhtml .= "<div class='custom-file'>
<input type='file' class='custom-file-input' id='userphotoname' name='userphotoname'>
<label class='custom-file-label' for='userphotoname'>Choose file</label>
</div>";


$userhtml .= "</div>";



$userhtml .= "</div>";

$userhtml .= "<div class='my-4 mx-auto d-block' align='center'>
<input type='button' id='deletebutton' name='deletebutton'
value='Delete' class='btn btn-sm btn-danger'
title='click to delete staff profile.' />

<input type='button' id='resetbutton' name='resetbutton'
value='Reset' class='btn btn-sm btn-danger mx-3'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary'
title='click to save the data.' />
</div>";

$userhtml .= "</div></div></div></div></div>";


$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
