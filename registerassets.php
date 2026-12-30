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

$organisationinfo = getOrganisationInfo();

$userhtml = "";
// $userhtml = $userhtml . "<div class='container-fluid'>";
$userhtml = $userhtml . "<h4 align='center'>ASSET REGISTRATION FORM</h4>";
$userhtml .=
"<div class='shadow p-3 mb-3 rounded'>
<form id='assetregisterform' class='row'>
<div class='form-group col-md-6'>
    <label for='name'>Asset Name</label>
    <input type='text' class='form-control-sm form-control' name='name' id='name' placeholder='Enter name of assets'>
    <small class='text-danger hide'>Asset name is invalid</small>
</div>
<div class='form-group col-md-6'>
    <label for='rate'>Depreciation Rate</label>
    <input type='text' class='form-control-sm form-control' name='rate' id='rate' placeholder='Enter depreciation rate'>
    <small class='text-danger hide'>Asset depreciation rate is invalid</small>
</div>
<div class='form-group col-md-6'>
    <label for='cost'>Asset&nbsp;Cost</label>
    <input type='text' class='form-control-sm form-control' name='cost' id='cost' placeholder='Enter name of assets'>
    <small class='text-danger hide'>Asset cost is invalid</small>
</div>
<div class='form-group col-md-6'>
    <label for='usefullife'>Useful Life <small class='text-muted'>(in years)</small></label>
    <select type='text' class='custom-select custom-select-sm' name='usefullife' id='usefullife'>";
for ($i = 1; $i <= 100; $i++) {
    $userhtml .= "<option value='$i'>$i</option>";
}
$userhtml .=
"</select>
</div>
<div class='form-group col-md-6'>
    <label for='depreciationtype'>Depreciation&nbsp;Method</label>
    <select type='text' class='custom-select custom-select-sm' name='depreciationtype' id='depreciationtype'>
    <option value='NONE'>NONE</option>    
    <option value='STRAIGHT LINE METHOD' selected>STRAIGHT LINE METHOD</option>    
    <option value='DECLINING BALANCE METHOD'>DECLINING BALANCE METHOD</option>    
    </select>
</div>
<div class='form-group col-md-6'>
    <label for='depreciationperiod'>Depreciation&nbsp;Cycle</label>
    <select type='text' class='custom-select custom-select-sm' name='depreciationperiod' id='depreciationperiod'>
        <option value='NONE'>NONE</option>
        <option value='MONTHLY' selected>MONTHLY</option>
        <option value='YEARLY'>YEARLY</option>
    </select>
</div>
<div class='form-group col-md-6'>
    <label for='amotize'>Amotize&nbsp;Asset ?</label>
    <select type='text' class='custom-select custom-select-sm' name='amotize' id='amotize'>
    <option value='NO' selected>NO</option>    
    <option value='YES'>YES</option>       
    </select>
</div>
<div class='form-group col-md-6'>
    <label for='amotizationperiod'>Amotization&nbsp;Period <small class='text-muted'>(in months)</small></label>
    <select type='text' class='custom-select custom-select-sm' name='amotizationperiod' id='amotizationperiod' disabled>";
for ($i = 1; $i <= 100; $i++) {
    $userhtml .= "<option value='$i'>$i</option>";
}
$userhtml .=
"</select>
</div>
<div class='form-group col-12'>
    <label for='description'>Description</label>
    <input class='form-control-sm form-control' name='description' id='description' placeholder='Enter Description ...'/>
    <small class='text-danger hide'>Description is invalid</small>
</div>
<div class='col-md-6'>
<div class='form-group'>
  <label for='assetaccount'>Asset&nbsp;GL&nbsp;Account<span class='text-danger'>*</span></label>
   <select id='assetaccount' name='assetaccount' class='custom-select custom-select-sm' title='Select Default cash account'>";
$item = getGLAssetAccounts();
if ($item == null) {
    $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
    for ($i = 0; $i < count($item); $i++) {
        if ($organisationinfo["default_assetaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
            $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
        } else {
            $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
        }
    }
}
$userhtml .= "</select>";
$userhtml .= "<small class='text-danger hide'>please select an asset account</small>";
$userhtml .=
"</div>
</div>
<div class='col-md-6'>
<div class='form-group'>
  <label for='cashaccount'>Cash&nbsp;GL&nbsp;Account<span class='text-danger'>*</span></label>
   <select id='cashaccount' name='cashaccount' class='custom-select custom-select-sm' title='Select Default cash account'>";
$item = getGLCashAccounts();
if ($item == null) {
    $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
    for ($i = 0; $i < count($item); $i++) {
        if ($organisationinfo["default_cashaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
            $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
        } else {
            $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
        }
    }
}
$userhtml .= "</select>";
$userhtml .= "<small class='text-danger hide'>please select a cash account</small>";
$userhtml .=
"</div>
</div>
<div class='col-md-6'>
<div class='form-group'>
  <label for='date'>Commencement&nbsp;Date<small class='text-muted'> (to be used for depreciation)</small><span class='text-danger'>*</span></label>
    <input type='date' id='date' name='date' class='form-control-sm form-control' value='" . date("Y-m-d") . "'/>";
$userhtml .= "<small class='text-danger hide'>please specify depreciation commencement date</small>";
$userhtml .=
    "</div>
</div>
<div class='col-md-6'>
<div class='form-group'>
  <label for='expenseaccount'>Expense&nbsp;GL&nbsp;Account <small class='text-muted'>(to be used for depreciation)</small><span class='text-danger'>*</span></label>
   <select id='expenseaccount' name='expenseaccount' class='custom-select custom-select-sm' title='Select expense account for depreciation'>";
$item = getGLExpenseAccounts();
if ($item == null) {
    $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
    for ($i = 0; $i < count($item); $i++) {
        if ($organisationinfo["default_glexpenseaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
            $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
        } else {
            $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
        }
    }
}
$userhtml .= "</select>";
$userhtml .= "<small class='text-danger hide'>please select an expense account</small>";
$userhtml .=
"</div>
</div>
</form>
<div class='d-flex justify-content-center w-100'>
<button id='resetbutton' name='resetbutton' class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.'>Reset</button>
<button id='savebutton' name='savebutton' class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.'>Submit</button>
</div>
</div>";
echo $userhtml;
