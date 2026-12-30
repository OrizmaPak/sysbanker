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
<h4 align='center' style='color:#003;'>CASHIER LIMIT FORM</h4>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12'>";
$userhtml .=
"<h5 align='left' style='color:#003;'>Cashier Info</h5>
<hr width='90%' align='left' /></div>";

$userhtml .= "<div class='form-group col-md-6'><label for='cashierid'>Cashier Username&#58;</label>
<select type='text' id='cashierid' name='cashierid' class='custom-select'>
<option value=''>--SELECT&nbsp;CASHIER&nbsp;--</option>";

$users = getUsers();
if ($users['status'] = true) {
  foreach ($users['data'] as $user) {
    $username = $user['username'];

    $name = $user['lastname'] . " " . $user["firstname"];
    $userhtml .= "<option value='$username'>$name</option>";
  }
}

$userhtml .= "</select>
<div align='right'>
<small id='loadingdata' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
<input type='button' class='m-1 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='Enter cashier and Location, then click retrieve to get data' />
</div>
</div>";
$userhtml .= "<div class='form-group col-md-6 hide'><label for='location'>Location&#58;</label>
<select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>HEADOFFICE</option>";
} else {
  foreach ($item as $key => $value) {
    if($_SESSION["location"]  == $value) {
      $loptions .= "<option value='$value' selected> " . $value . "</option>";
    } else {
      $loptions .= "<option value='$value'> " . $value . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= '<div class="col-md-6">
<div class="form-group">
  <label for="cashiergl">Cashier&nbsp;GL&nbsp;Cash<span class="text-danger">*</span></label>
   <select id="cashiergl" name="cashiergl" class="custom-select" title="Select Default cash account">
   <option value="">--Select Cashier\'s GL--</option>';
$item = getGLCashAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    $gl = $item[$i]['accountnumber'] . " | " . $item[$i]['description'];
    $userhtml .= '<option value="' . $gl . '"> ' . $gl . '</option>';
  }
}
$userhtml .= '</select>';
$userhtml .=
  '</div>
</div>';
$userhtml .= "<div class='form-group col-md-6'><label for='dlimitamount'>Deposit&nbsp;Limit&#58;</label>
<input type='text' id='dlimitamount' class='form-control' name='dlimitamount' placeholder='Enter amount' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='wlimitamount'>Widthrawal&nbsp;Limit&#58;</label>
<input type='text' id='wlimitamount' class='form-control' name='wlimitamount' placeholder='Enter amount' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='supervisor1'><span class='compulsoryformfields text-danger'>*</span>Supervisor&nbsp;1&#58;</label>
<select id='supervisor1' name='supervisor1' class='custom-select' title='Select supervisor.'>";

$users = getSupervisors();
$loptions = "";
$loptions .= "<option value='' selected>--Select Supervisor 1--</option>";
if ($users == null) {
} else {
  foreach ($users as $user) {
    $loptions .= "<option value='" . $user[0] . "'> " . $user[0] . "|" . $user[1] . " " . $user[2] . "</option>";
  }
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";



$userhtml .= "<div class='form-group col-md-6'><label for='supervisor2'><span class='compulsoryformfields text-danger'>*</span>Supervisor&nbsp;2&#58;</label>
<select id='supervisor2' name='supervisor2' class='custom-select' title='Select supervisor.'>";

// $users = getUserList();
$loptions = "";
$loptions .= "<option value='' selected>--Select Supervisor 2--</option>";
if ($users == null) {
} else {
  foreach ($users as $user) {
    $loptions .= "<option value='" . $user[0] . "'> " . $user[0] . "|" . $user[1] . " " . $user[2] . "</option>";
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .=
"<div class='col-12 d-flex justify-content-center w-100'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />

</div>";
$userhtml .= "</div>";
$userhtml .= "</div>";
echo $userhtml;
