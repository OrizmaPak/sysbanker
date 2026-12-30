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
$info = getOrganisationInfo();
$userhtml = "";
$userhtml = $userhtml . "<div class='container-fluid mt-4'>

<h4 align='center'>PAYROLL CALCULATION FORM</h4>



<div class='row mb-5'>
<div class='col-lg-12 mb-4 py-3 rounded shadow'>
<h5 align='left'>Pay&nbsp;Info</h5>
<hr align='left' width='80%' />";

$userhtml .= "<div class='form-group'><label for='description'>Description&#58;</label>
<input type='text' class='form-control' id='description' name='description'
placeholder='Description' title='Enter description' />
</div>";

$userhtml .= "<div class='form-group'><label for='day'>Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select' title='select loan begin date'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select' title='select loan begin date'>";
$loptions = "";
$loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";


$userhtml .= "<div class='col-sm-4'>
<select select name='year' id='year' class='custom-select' title='select loan begin date'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate . "")) . "</option>";
for ($i = 2020; $i <= date("Y") + 1; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";

$userhtml .= "</div></div>";


$userhtml .= "<h5 align='left'>Document&nbsp;Info</h5>
<hr align='left' width='80%' />";

$userhtml .= "<div class='row'>
";
$userhtml .= "<div class='col-md-6'>
<div class='form-group'><label for='documenttitle'>Attendance&nbsp;File&#58;</label>
<input type='text' class='form-control' id='documenttitle'
name='documenttitle' title='Enter the title of the document.'
value='Staff Attendance Month - " . date("M") . "' />
</div>
</div>";

$userhtml .= "<div class='col-md-6'>
<label class='' for='userphotoname'>Select&nbsp;File&#58;</label>
<div class='form-group'>
<input type='file' name='userphotoname' id='userphotoname' class='form-control'>
<small class='text-danger'>* select excel file to upload (xls only), please use provided excel template</small><br/>
<small>If your don't have the template, click <a href='templates/payroll_template.xlsx' download>here</a> to download</small>
</div>
</div>";

$userhtml .= "<div class='col-md-6'>
<div class='form-group'><label for='glaccount'>Select&nbsp;GL&nbsp;Account&#58;</label>
<select id='glaccount' name='glaccount' class='custom-select'
title='Select GL account to debit.'>
<option value='' selected disabled>--Select&nbsp;GL&nbsp;Account--&nbsp;
</option>";

$item = getGLAccountNames();
$loptions = "";
if ($item == null) {
} else {
  for ($i = 0; $i < count($item); $i++) {
    $loptions .= "<option> " . $item[$i][0] . " | " . $item[$i][1] . "</option>";
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>
</div>";

$userhtml .= "<div class='col-md-6'>
<div class='form-group'><label for='cashaccount'>Select&nbsp;GL&nbsp;Cash&nbsp;Account&#58;</label>
<select id='cashaccount' name='cashaccount' class='custom-select'
title='Select GL cash account to credit or debit.'>
<option value='' selected disabled>
--Select&nbsp;GL&nbsp;Cash&nbsp;Account--&nbsp;
</option>";

$item = getGLCashAccounts();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>NOT AVAILABLE</option>";
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($info["default_cashaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $loptions .= "<option selected> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . "</option>";
    } else {

      $loptions .= "<option> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>
</div>";

$userhtml .= "<div class='col-md-6'>
<div class='form-group'><label for='taxaccount'col-form-label'>Select&nbsp;GL&nbsp;Tax&nbsp;Account&#58;</label>
<select id='taxaccount' name='taxaccount' class='custom-select'
title='Select GL Tax account to credit.'>
<option value='' selected disabled>
--Select&nbsp;GL&nbsp;Tax&nbsp;Account--&nbsp;
</option>";

$item = getGLAccountNames();
$loptions = "";
if ($item == null) {
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($info["default_taxaccountin"] == $item[$i][0] . " | " . $item[$i][1]) {
      $loptions .= "<option selected> " . $item[$i][0] . " | " . $item[$i][1]  . "</option>";
    } else {

      $loptions .= "<option> " . $item[$i][0] . " | " . $item[$i][1]  . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>
</div>";

$userhtml .= "<div class='col-md-6'>
<div class='form-group'><label for='deductionsaccount'>Select&nbsp;GL&nbsp;For&nbsp;Reductions&#58;</label>
<select id='deductionsaccount' name='deductionsaccount'
class='custom-select'
title='Select GL account to credit the deductions.'>
<option value='' selected disabled>
--Select&nbsp;GL&nbsp;For&nbsp;Reductions--&nbsp;
</option>";

$item = getGLAccountNames();
$loptions = "";
if ($item == null) {
} else {
  for ($i = 0; $i < count($item); $i++) {
    $loptions .= "<option> " . $item[$i][0] . " | " . $item[$i][1] . "</option>";
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>
</div></div>";

$userhtml .= "<div class='d-flex justify-content-center' align='center'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm w-25 m-1 btn-danger' title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm w-25 m-1 btn-primary' title='click to save the report.' />
</div>";

$userhtml .= "</div></div></div></div></div>";


$userhtml .= "</div>";
echo $userhtml;
