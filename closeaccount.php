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
$userhtml .= "<div class='container-fluid'>";
$userhtml .= "<h4 align='center' style='color:#003;'>TOGGLE ACCOUNT STATUS FORM</h4>";
$userhtml .= "<div class='row shadow p-3 mb-3 rounded'>
<div class='col-lg-12'>";


$userhtml .= "<h5 align='left' style='color:#003;'>Account Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='form-group'><label for='category'>Category&#58;</label>
<select id='category' class='custom-select' name='category' title='Select Category.'>
<option value='' selected>--Select&nbsp;Category--</option>
<option value='SAVINGS'>SAVINGS</option>
<option value='PERSONAL CURRENT'>PERSONAL CURRENT</option>
<option value='GROUP CURRENT'>GROUP CURRENT</option>
<option value='LOANS'>LOANS</option>
</select>
</div>";

$userhtml .= "<div class='form-group'><label for='accountnumber'>Account Number&#58;</label>
<input type='text' id='accountnumber' name='accountnumber' class='form-control'
title='Enter account number' placeholder='Account Number' />
</div>";

// $userhtml .= "<div align='right'>
// <input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
// title='Enter account number and Location, then click retrieve to get account data ' />
// </div>";


$userhtml .= "<div class='form-group'><label for='accountname'>Account Name&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' title='Enter account name.' placeholder='Account Name' />
</div>";

$userhtml .= "<div class='form-group'><label for='status'>Status&#58;</label>
<select id='status' class='custom-select' name='status' title='Select status.'>
<option value='' selected>--Select&nbsp;Status--</option>
<option value='CLOSE'>CLOSE</option>
<option value='OPEN'>OPEN</option>
<option value='BLOCK'>BLOCK</option>
<option value='UNBLOCK'>UNBLOCK</option>
</select>
</div>";


$userhtml .= "<div class='d-flex justify-content-center w-100'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />

</div>";

//second table
$userhtml .= "<div id='savingstable2' name='savingstable2' class='container-fluid'
style='font-family: \' Verdana, Geneva, Tahoma, sans-serif;\';'>
<p align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden'
id='cqaccountname' name='cqaccountname' /></p>
<p align='left' valign='bottom'>&nbsp<input type='hidden' class='form-control'
id='haccountname' name='haccountname' /> </p>
</div>";
$userhtml .= "</div></div></div></div></div></div>";
echo $userhtml;
