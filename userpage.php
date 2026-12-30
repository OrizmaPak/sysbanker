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

$userhtml = '<div class="confirm-modal deleteconfirm hide">
    <div class="confirm-dialog">
    <i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
      <div class="confirm-title">
        <h6>Are you sure you want to perform this operation ?</h6>
      </div>
      <div class="confirm-actions">
        <button onclick="closeConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
        <button  class="accept-action" id="deleteconfirm">Confirm&nbsp;<i class="fa fa-check"></i></button>
      </div>
    </div>
  </div>';
$userhtml .= "<div class='container-fluid'>";
$userhtml .= "<div id='userdiv' name='userdiv' class='allformdiv'>";
$userhtml .= "<div id='usertable' name='usertable'>";
$userhtml .= "<div id='usertable1' name='usertable'>";


$userhtml .= "<h5 align='center'>USER REGISTRATION FORM</h5>";

$userhtml .= "<div class='row shadow py-3'>";

$userhtml .= "<div class='col-lg-12'>";
$userhtml .= "<h4 align='left'>Login&nbsp;Info</h4>";
$userhtml .= "<div class='form-group'><label for='email'
>Email&#58;</label>

<input type='email' class='form-control' id='email' name='email' value=''
placeholder='Email' title='Input your email address' />
</div>

<div align='right' class='ml-auto d-block'>
<small id='loadinguser' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
<input type='button' class='mt-2 btn btn-primary btn-sm' id='retrieveuser'
name='retrieveuser' value='Retrieve User'
title='Enter your email and Location, then click retrieve to get user data' />

<input type='button' id='deleteuser' name='deleteuser' value='Delete User'
class='mt-2 mr-4 btn btn-danger btn-sm'
title='Enter Login Name and Location, the click to delete the user data' />
</div>";


$userhtml .= "<div class='row'><div class='col-lg-6'>";

$userhtml .= "<div class='form-group' style='position: relative'><label for='loginpassword'>Password&#58;</label>
<input type='password' class='form-control' id='loginpassword' name='loginpassword'
placeholder='Password' title='Input your password' />
<i class='fa fa-eye reveal' style='position: absolute; right: 10px; top: 40px; cursor: pointer;'></i>
</div>";

$userhtml .= "</div><div class='col-lg-6'>";

$userhtml .= "<div class='form-group' style='position: relative'><label for='confirmpassword'
>Confirm&nbsp;Password&#58;</label>
<input type='password' class='form-control' id='confirmpassword'
name='confirmpassword' placeholder='Confirm Password'
title='Confirm your password.' />
<i class='fa fa-eye reveal' style='position: absolute; right: 10px; top: 40px; cursor: pointer;'></i>
</div>";

$userhtml .= "</div></div>";

$roles = getRoles();
$userhtml .= "<div class='row'>
    <div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='userrole'
>User&nbsp;Role&#58;</label>
<select id='userrole' name='userrole' class='custom-select' title='Select user role.'>
<option value=''>--Select&nbsp;User&nbsp;Role--&nbsp;</option>";

$hasMarketer = false;
foreach ($roles as $role) {
  $role = $role['role'];
  if (strcasecmp(trim($role), 'Marketer') === 0) {
    $hasMarketer = true;
  }
  $userhtml .= "<option value='$role'>$role</option>";
}
if (!$hasMarketer) {
  $userhtml .= "<option value='Marketer'>Marketer</option>";
}

$userhtml .= "</select>
</div>";
$userhtml .= "</div>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'>
<label for='location' >Location&#58;</label>

<select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>HEADOFFICE</option>";
} else {
  foreach ($item as $key => $value) {
    $loptions .= "<option> " . $value . "</option>";
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div>
</div>";

$userhtml .= "<h5 align='left'>Bio&nbsp;data&nbsp;Info</h5>";

$userhtml .= "<div class='row'>

<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='lastname'
>Last&nbsp;Name&#58;</label>
<input type='text' class='form-control' id='lastname' name='lastname' placeholder='last name' title='Enter user last name' />
</div>
</div>";

$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='firstname'
>First&nbsp;Name&#58;</label>

<input type='text' class='form-control' id='firstname' name='firstname'
placeholder='first name' title='Enter user first name' />
</div>";
$userhtml .= "</div>
<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='othernames'>Other&nbsp;Name&#58;</label>
<input type='text' class='form-control' id='othernames' name='othernames'
placeholder='other name' title='Enter user other name' />
</div>";
$userhtml .= "</div>
<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='telephone'
>Telephone&#58;</label>

<input type='text' class='form-control' id='telephone' name='telephone'
placeholder='Telephone Number' title='Enter user telephone number' />
</div>";
$userhtml .= "</div>
<div class='col-lg-12'>";
$userhtml .= "<div class='form-group'><label for='contactaddress'>Contact&nbsp;Address&#58;</label>

    <input type='text' class='form-control' id='contactaddress' name='contactaddress' placeholder='contact address'
        title='Enter user contact address' />
</div></div></div>";


$userhtml .= "<h5 align='left'>Supervisor&nbsp;Info</h5>";

$supervisors = listAllDepartmentHeads($_SESSION["location"]);

$userhtml .=
"<div class='form-group'><label for='adminhead'>Department&nbsp;Head&#58;</label>
<select id='adminhead' name='adminhead' class='custom-select'
title='Enter admin head.'><option value='' selected>--SELECT ADMIN HEAD--</option>";
for ($i = 0; $i < count($supervisors["data"]); $i++) {
  if ($supervisors["data"][$i]["email"]) {
    $userhtml .= "<option value='" . $supervisors["data"][$i]["email"] . "'>" . $supervisors["data"][$i]["firstname"] . " " . $supervisors["data"][$i]["middlename"] . " " . $supervisors["data"][$i]["lastname"] . "</option>";
  }
}
$userhtml .= "</select> ";
$userhtml .= "</div>";



$userhtml .= "<div id='usertable1' name='usertable' align='center'>";
// $userhtml .= "<h5 align='left'>Upload&nbsp;Image</h5>";

$userhtml .= "<div class='row'>
<div class='col-12 my-2'>";
$userhtml .= "<embed id='userphoto' class='shadow mx-auto' name='userphoto' height='350' width='290' />
Select User Image : <input type='file' id='userphotoname' name='userphotoname' title='upload an image' />";
$userhtml .= "</div></div>";

$userhtml .= "<div class='d-flex justify-content-center'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>
<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />
</div>";
$userhtml .= "</div></div>";

$userhtml .= "</div></div></div></div></div>";

$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";

echo $userhtml;
