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


$userhtml = '<div class="confirm-modal hide">
    <div class="confirm-dialog">
    <i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
      <div class="confirm-title">
        <h6>Saving this entry will over-write existing borrower detail if the BVN already exist. Do you want to continue?</h6>
      </div>
      <div class="confirm-actions">
        <button onclick="closeConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
        <button onclick="closeConfirm()" class="accept-action" id="personaldetailconfirmbtn">Confirm&nbsp;<i class="fa fa-check"></i></button>
      </div>
    </div>
  </div>';
$userhtml = $userhtml . "<div class='container-fluid'>";
$userhtml = $userhtml . "<h4 align='center'>PERSONAL DETAIL FORM</h4>";
$userhtml .= "<div class='shadow p-3 mb-3 rounded'>
<div class='row'>";

$userhtml .=
"<div class='col-lg-12 row'>
<div class='col-12'>
<h5 align='left'>Bio Data</h5>
<hr width='90%' align='center' style='background-color:#003;' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='idnumber'>BVN&#58;</label>
<div class='input-group mb-3'>
<input type='text' id='idnumber' name='idnumber' class='form-control' title='Enter customer Bank Verification Number.' />
<div class='input-group-append'>
<button class='btn btn-primary btn sm' id='verifybvnbtn'>Verify&nbsp;Bvn</button>
</div>
</div>
<small id='confirmbvn' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying...</small>
<div class='d-flex justify-content-end'>
<small id='loadingdata' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
<input type='button' class='btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account' title='Enter BVN and Location, then click retrieve to get account data' />
</div>
</div>";

// $userhtml .= "<div class='form-group col-md-6'><label for='idnumber'><span
// class='compulsoryformfields text-danger'>*</span>BVN&#58;</label>
// <input type='text' id='idnumber' name='idnumber' class='form-control'
// title='Enter customer Bank verification code' placeholder='BVN number' />
// <small id='confirmbvn' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying...</small>
// <div class='d-flex justify-content-end'>
// <small id='loadingdata' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
// <input type='button' class='mt-1 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account' title='Enter BVN and Location, then click retrieve to get account data' />
// </div>
// </div>";
$userhtml .= "<div class='form-group col-md-6'><label for='accountnumber'>Account Number&#58;</label>
<input type='text' id='accountnumber' name='accountnumber' class='form-control'
title='Enter customer Account Number' placeholder='Enter Account number to retrieve borrower details' />
<div class='d-flex justify-content-end'>
<small id='loadingdetail' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
<input type='button' class='mt-1 btn btn-primary btn-sm' id='retrievedetails' name='retrievedetails' value='Auto Fill' title='Auto Fill with customer data' />
</div>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='idtype'>ID&nbsp;Type&#58;</label>
<select id='idtype' class='custom-select' name='idtype'
title='Select type of id.'>
<option disabled selected>--Select ID Type--</option>
<option value='Drivers Licence'>Drivers Licence</option>
<option value='National ID Card'>National ID Card</option>
<option value='International Passport'>International Passport</option>
<option value='Pencom ID'>Pencom ID</option>
<option value='Voters Card'>Voters Card</option>
<option value='Other ID'>Other ID</option>
</select>
</div>";
$userhtml .= " <div class='form-group col-md-6'><label for='identitynumber'>ID&nbsp;Number&#58;</label>
<input type='text' id='identitynumber' class='form-control'
name='identitynumber' title='Enter ID number.' placeholder='ID number' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='nametitle'>Title&#58;</label>
<input type='text' id='nametitle' class='form-control' name='nametitle'
title='Enter title.' placeholder='Title' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='lastname'><span
class='compulsoryformfields text-danger'>*</span>Last&nbsp;Name&#58;</label>
<input type='text' id='lastname' class='form-control' name='lastname'
title='Enter last name.' placeholder='Last Name' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='firstname'><span
class='compulsoryformfields text-danger'>*</span>First&nbsp;Name&#58;</label>
<input type='text' id='firstname' class='form-control' name='firstname'
title='Enter first name.' placeholder='First Name' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='othernames'><span
class='compulsoryformfields text-danger'>*</span>Other&nbsp;Names&#58;</label>
<input type='text' id='othernames' class='form-control' name='othernames'
title='Enter other names.' placeholder='Other Names' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='maritalstatus'><span
class='compulsoryformfields text-danger'>*</span>&nbsp;Marital&nbsp;Status&#58;</label>
<select id='maritalstatus' class='custom-select' name='maritalstatus'
title='Select type of id.'>
<option disabled selected>--Select Marital Status--</option>
<option value='SINGLE'>SINGLE</option>
<option value='MARRIED'>MARRIED</option>
<option value='WIDOWED'>WIDOWED</option>
<option value='SEPARATED'>SEPARATED</option>
<option value='DIVORCED'>DIVORCED</option>
</select>
</div>";


$userhtml .= "<div class='form-group col-md-6'>
  <label for='day'>Date&nbsp;of&nbsp;Birth&#58;</label>
  <input type='date' id='dateofbirth' class='form-control' name='dateofbirth' value='2000-01-01' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='gender'><span
class='compulsoryformfields text-danger'>*</span>&nbsp;Gender&#58;</label>
<select id='gender' class='custom-select' name='gender'
title='Select type of id.'>
<option disabled selected>--Select Gender--</option>
<option value='FEMALE'>FEMALE</option>
<option value='MALE'>MALE</option>
</select>
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='htelephone'>Home&nbsp;Telephone&#58;</label>
<input type='text' id='htelephone' class='form-control' name='htelephone'
title='Enter home telephone number.' placeholder='Telephone number' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='wtelephone'>Work&nbsp;Telephone&#58;</label>
<input type='text' id='wtelephone' class='form-control' name='wtelephone'
title='Enter work telephone number.' placeholder='Work Telephone number' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='mtelephone'><span
class='compulsoryformfields text-danger'>*</span>Mobile&nbsp;Telephone&#58;</label>
<input type='text' id='mtelephone' class='form-control' name='mtelephone'
title='Enter mobile telephone number.'
placeholder='Mobile Telephone number' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='email'>Email&nbsp;Address&#58;</label>
<input type='email' id='email' class='form-control' name='email'
title='Enter email address.' placeholder='Enter Email Address.' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='occupation'>Occupation&#58;</label>
<input type='text' id='occupation' class='form-control' name='occupation'
title='Enter Occupation.' placeholder='Enter Occupation' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='nationality'>Nationality&#58;</label>
<input type='text' id='nationality' class='form-control' name='nationality'
title='Enter nationality.' placeholder='Enter Nationality' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='employer'>Employer&#58;</label>
<input type='text' id='employer' class='form-control' name='employer'
title='Enter employer name.' placeholder='Enter Employer name' />
</div>";
$userhtml .= "<div class='form-group col-md-6'>
<label for='ownertenant'>Owner&#8722;Tenant&nbsp;Info&#58;</label>
<select id='ownertenant' class='custom-select' name='ownertenant' title='Select housing info.'>
<option value='' selected>--Select&nbsp;Owner&#8722;Tenant&nbsp;Info--</option>
<option value='Owner'>Owner</option>
<option value='Tenant'>Tenant</option>
</select>
</div>";
$userhtml .= "</div>";



$userhtml .= "<div class='col-lg-12 row'>
<div class='col-12'>
<h5 align='left'>Address&nbsp;Info</h5>
<hr width='90%' align='center' style='background-color:#003;'/>
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='residentialaddress'>Residential&nbsp;Address&#58;</label>
<input type='text' id='residentialaddress' class='form-control'
name='residentialaddress' title='Enter Residential Address.'
placeholder='Enter Residential Address' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='postaladdress'>Postal&nbsp;Address&#58;</label>
<input type='text' id='postaladdress' class='form-control' name='postaladdress'
title='Enter Postal Address.' placeholder='Enter Postal Address' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='employeraddress'>Employer&nbsp;Address&#58;</label>
<input type='text' id='employeraddress' class='form-control'
name='employeraddress' title='Enter Employer Address.'
placeholder='Enter Employer Address' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='nguarantors''>Number&nbsp;of&nbsp;Guarantors&#58;</label>
<input type='text' id='nguarantors' class='form-control' name='nguarantors'
title='Enter number of guarantors.' placeholder='Number of guarantors' />
</div>";
$userhtml .= "<div class='col-12 row' align='center'>
<div class='col-md-6'>
<embed id='userphoto1' name='userphoto1'
style='border:2px solid #ccc;height: 200px;width:200px;'
class='rounded shadow' /><br />

<input type='file' id='userphotoname1' name='userphotoname1' class='form-control'
style='height: 25px; border-radius: 2px; display: none;' />
<button type='button' id='buttonuserphotoname' name='buttonuserphotoname'
class='btn btn-sm btn-primary mt-1'>Load
Borrower Photo</button>
</div>";
$userhtml .= "<div class='col-md-6' align='center' style='overflow: auto;'>
<embed id='userphoto2' name='userphoto2' height='250' width='300'
class='rounded shadow' style='border: 2px solid #cccccc;' /><br />

<input type='file' id='userphotoname2' name='userphotoname2'
style='height: 25px; border-radius: 2px; display: none;' />
<button type='button' id='buttonuserphotoname2' name='buttonuserphotoname2'
class='btn btn-sm btn-primary mt-1'>Load
Borrower Documents</button>


</div>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='d-flex justify-content-center w-100 mt-3'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.'/>

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />

</div>";
$userhtml .= "<div id='documentdiv' name='documentdiv'>

</div>";
$userhtml .= "</div></div></div></div></div></div>";
echo $userhtml;
