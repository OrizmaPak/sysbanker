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
<h4 align='center'>CHARGES AND COMMISSIONS FORM</h4>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12'>";
$userhtml .= "<h5 align='fa-pull-left'>Accounts</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='form-group'><label for='category'>Category&#58;</label>
<select id='category' class='custom-select' name='category' title='Select category of account.'>
<option disabled selected>--Select&nbsp;Category--</option>
<option value='INDIVIDUAL SAVINGS'>INDIVIDUAL SAVINGS</option>";
// $userhtml .= "<option value='Normal Savings'>Normal Savings</option>
// <option value='ISUSU Savings'>ISUSU Savings</option>
// <option value='Current'>Current</option>
// <option value='User-Selected'>User-Selected</option>";
$userhtml .= "</select>
</div>";

$userhtml .= "<div class='row'><div class='form-group col-md-6'><label for='date'>Date&#58;</label>
<input type='date' id='date' class='form-control' name='date' title='Date' value='" . date("Y-m-d") . "' />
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
$userhtml .= "</div></div>";

$userhtml .= "<hr width='90%' align='right' />
<h5 align='left' style='color:#003;'>Transactions Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='form-group'><label for='description'>Description&#58;</label>
<input type='text' id='description' class='form-control' name='description' title='Enter description for this transaction.' placeholder='Description' />
</div>";
$userhtml .= "<div class='row'>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='creditgl'>Credit GL Account&#58;</label>
<select id='creditgl' name='creditgl' class='custom-select' title='Select the gl account to credit with charges/commissions.'>";

$item = getGLIncomeAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_incomeaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option value="' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '" selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option value="' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '"> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}

$userhtml .= "</select>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='commission'>Charge Commission (Flat Fee)&#58;</label>
<input type='text' id='commission' class='form-control' name='commission' title='Enter the charge/commission.' placeholder='Charge/Commission' />";
$userhtml .= "</div></div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='minbalance'>Min Balance&#58;</label>
<input type='text' id='minbalance' class='form-control' name='minbalance' title='Enter minimum balance to apply.' placeholder='Min Balance' />";
$userhtml .= "</div></div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='maxbalance'>Max Balance&#58;</label>
<input type='text' id='maxbalance' class='form-control' name='maxbalance' title='Enter maximum balance to apply.' placeholder='Max Balance' />";
$userhtml .= "</div></div></div>";


$userhtml .=
"<div align='center' class='mt-2'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm w-25 btn-danger'
title='click to reset form.' />

<input type='button' id='comsavebutton' name='comsavebutton' value='Save' class='btn btn-sm w-25 btn-primary'
title='click to save the data.' />

</div>";

//second table
$userhtml .= "<div class='container-fluid'>";
$userhtml .= "<div id='savingstable2' name='savingstable2' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif;\';'>
<p align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden'
id='hfield' name='hfield' /></p>
<p align='left' valign='bottom'>&nbsp<input type='hidden' class='form-control'
id='haccountname' name='haccountname' /> </p>
</div>

<div id='resultdiv' name='resultdiv' style='visibility:hidden;'>
</div>";

$userhtml .= "<div id='userselected' name='userselected' align='center' valign='bottom' style='visibility:hidden;'>
<input type='text' class='form-control' id='accountnumber' name='accountnumber' title='Enter the account number and click add.' /></br >
<input type='button' id='addbutton' name='addbutton' class='btn btn-primary btn-sm' value='Add' title='click to add the data.' />
<input type='button' id='clearbutton' name='clearbutton' class='btn btn-danger btn-sm' value='Clear' title='click to clear the data.' /></br ></br >";

$userhtml .= "<div align='left' id='listview' name='listview' style='width:390px;height:350px;padding-left:8px;background:#fff;border-radius:8px 0 0 8px;overflow:auto;'></div>";

$userhtml .= "<input type='hidden' id='haccountname' class='form-control' name='haccountname' />";
$userhtml .= "</div></div>";


$userhtml .= "</div></div></div></div></div></div>";

$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
