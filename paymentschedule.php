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
$userhtml .= "<div class='form-group'><label for='date'>Date&#58;</label>";
$userhtml .= "<input type='date' id='date' class='form-control' name='date' value='" . date("Y-m-d") . "' /></div></div></div>";
$userhtml .= "<h5 align='left' style='color:#003;'>Document Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='documenttitle'>Document Title&#58;</label>
<input type='text' id='documenttitle' class='form-control' name='documenttitle' title='Enter the title of the document.' placeholder='Document Title' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='date'>Select file to upload</label>
<input type='file' id='userphotoname' class='form-control' name='userphotoname' accept='.xlsx, .xls'/>
<small class='text-danger'>* select excel file to upload (xls only), please use provided excel template</small><br/>
<small>If your don't have the template, click <a href='templates/paymentschedule_template.xls' download>here</a> to download</small><br/>
<small>Note: After populating this template with your data.Ensure to remove the headings before uploading</small>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='loanaccount'>Select GL Loans/Sales Account&#58;</label>
<select id='loanaccount' name='loanaccount' class='custom-select' title='Select GL Loans/Sales Account.'>";

$item = getGLAccountNames();
$loptions = "";
if ($item == null) {
  $loptions .= "<option value='' selected>NOT AVAILABLE</option>";
} else {
  for ($i = 0; $i < count($item); $i++) {
    $loptions .= "<option value='" . $item[$i][0] . " | " . $item[$i][1] . "'> " . $item[$i][0] . " | " . $item[$i][1] . "</option>";
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='cashaccount'>Select GL Cash Account&#58;</label>
<select id='cashaccount' name='cashaccount' class='custom-select'  title='Select GL cash account to debit.'>";

$item = getGLAccountNames();
$loptions = "";
if ($item == null) {
  $loptions .= "<option value='' selected>NOT AVAILABLE</option>";
} else {
  for ($i = 0; $i < count($item); $i++) {
    $loptions .= "<option value='" . $item[$i][0] . " | " . $item[$i][1] . "'> " . $item[$i][0] . " | " . $item[$i][1] . "</option>";
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-12 my-2 d-flex justify-content-center'>
<button type='button' id='resetbutton' name='resetbutton'  class='btn btn-sm m-1 btn-danger w-25'
title='click to reset form.' onclick='resetForm()' >Reset</button>

<button type='button' id='savebutton' name='savebutton' class='btn btn-sm m-1 btn-primary w-25'
title='click to submit the data.' >Submit</button>

</div>";
$userhtml .= "</div>";
$userhtml .= "</div></div></div></div>";

//second table


$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
