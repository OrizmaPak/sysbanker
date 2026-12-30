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

$userhtml = "";
$userhtml = $userhtml . "<div class='container-fluid' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>
<h4 align='center' style='color:#003;'>PAYMENT SCHEDULE FORM</h4>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";


$userhtml .= "<h5 align='left' style='color:#003;'>Pay Info</h5>
<hr width='90%' align='left' />";
$userhtml .= "<div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='description'>Description&#58;</label>
<input type='text' id='description' class='form-control' name='description' title='Enter description' placeholder='Description' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='day'>Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select'>";
// $loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "")), date("Y")); $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select'>";
$loptions = "";
// $loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for ($i = 1; $i <= 12; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='year' id='year' class='custom-select'>";
$loptions = "";
// $loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for ($i = 2020; $i <= date("Y") + 1; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";
$userhtml .= "</div></div>";
$userhtml .= "<h5 align='left' style='color:#003;'>Document Info</h5>
<hr width='90%' align='left' />";


$userhtml .= "<div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='documenttitle'>Document Title&#58;</label>
<input type='text' id='documenttitle' class='form-control' name='documenttitle' title='Enter the title of the document.' placeholder='Document Title' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='custom-file my-2 mt-lg-4'>
<input type='file' class='custom-file-input' id='userphotoname' name='userphotoname' accept='.xlsx, .xls'>
<label class='custom-file-label mt-lg-2' for='userphotoname'>Select File</label>
</div>";
$userhtml .= "</div>";

$userhtml .= "</div></div>";





$userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>";
$userhtml .= "</div>";
$userhtml .= "</div></div></div></div>";

//second table


$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
