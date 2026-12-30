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

$userhtml = "<div class='container-fluid' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>
<h4 align='center' style='color:#003;'>UPLOAD REPAYMENT</h4>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

$userhtml .= "<form id='uploadrepayment'>";

$userhtml .= "<div class='row'>

<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='date'>Date&#58;</label>
<input type='date' id='date' class='form-control' name='date' title='Select Date' value='" . date('Y-m-d') . "'/>
</div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'>
<label for='exceldoc'>Document Upload</label>
<input type='file' class='form-control' id='exceldoc' name='exceldoc' title='upload an excel document' accept='application/vnd.ms-excel'>
</div>
</div>";

$userhtml .= "<div class='col-lg-12'>";
$userhtml .= "<div class='form-group'><label for='description'>Description&#58;</label>
<textarea id='description' name='description' class='form-control' rows='4' cols='50' placeholder='Description'></textarea>   
</div></div>";

$userhtml .= "</div></div>";

$userhtml .= "<div class='my-1 mx-auto d-block'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Submit' class='btn btn-sm btn-primary'
title='click to submit the data.' />";
$userhtml .= "</div></form>";


$userhtml .= "</div></div>";
echo $userhtml;
