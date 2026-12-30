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

$cashiers =  getCashierWithAssignedGL();
$info = getOrganisationInfo();

$userhtml = "";
$userhtml .= "<div class='container-fluid'>
			<h4 align='center'>CASHIER TILL/TREASURY FORM</h4>
			<div class='row shadow p-3 mb-3 rounded'>

			<div class='col-lg-12'>";

$userhtml .= "<div class='row'>
<div class='form-group col-md-12'><label for='from'><small class='text-danger'>*</small>FROM&#58;</label>
<select id='from' class='custom-select' name='from' title='Enter VAULT or a Cashier Id'>";
$userhtml .= "<option value=''>--SELECT CASH SOURCE--</option>";
$userhtml .= "<option value='VAULT'>VAULT > " . $info["default_noncashaccount"] . "</option>";
if (count($cashiers) > 0) {
  foreach ($cashiers as $cashier) {
    $cashierdetail = $cashier["lastname"] . " " . $cashier["firstname"] . " > " . $cashier["cashier_gl"];
    $userhtml .= "<option value='" . $cashier["username"] . "'>" . $cashierdetail . "</option>";
  }
}
$userhtml .= "</select>
<small id='fromloader' class='hide'>Loading balance ...</small><small id='frombal'></small>
</div>
<div class='form-group col-md-12'><label for='to'><small class='text-danger'>*</small>TO&#58;</label>
<select type='text' id='to' class='custom-select' name='to' title='Select Reciever'>";
$userhtml .= "<option value=''>--SELECT CASH DESTINATION--</option>";
$userhtml .= "<option value='VAULT'>VAULT > " . $info["default_noncashaccount"] . "</option>";
if (count($cashiers) > 0) {
  foreach ($cashiers as $cashier) {
    $cashierdetail = $cashier["lastname"] . " " . $cashier["firstname"] . " > " . $cashier["cashier_gl"];
    $userhtml .= "<option value='" . $cashier["username"] . "'>" . $cashierdetail . "</option>";
  }
}
$userhtml .= "</select>
<small id='toloader' class='hide'>Loading current balance ...</small><small id='tobal'></small>
</div>";

$userhtml .= "<div class='form-group col-md-4'><label for='date'>Date&#58;</label>
<input type='date' id='date' class='form-control' name='date' value='" . date("Y-m-d") . "'/>
</div>
<div class='form-group col-md-8'><label for='description'>Description&#58;</label>
<input type='text' id='description' class='form-control' name='description' title='Enter Description' placeholder='Enter Description' />
</div>
</div>";




$userhtml .= "<h5 align='center'>Denominations</h5>";

$userhtml .= "<div class='row'> <div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;1000</span>
  </div>
  <input type='text' id='thousands' name='thousands' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 1000 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
<div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;500</span>
  </div>
  <input type='text' id='fivehundreds' name='fivehundreds' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 500 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
</div>";

$userhtml .= "<div class='row'> <div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;200</span>
  </div>
  <input type='text' id='twohundreds' name='twohundreds' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 200 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
<div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;100</span>
  </div>
  <input type='text' id='onehundreds' name='onehundreds' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 100 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
</div>";

$userhtml .= "<div class='row'> <div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;50</span>
  </div>
  <input type='text' id='fiftys' name='fiftys' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 50 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
<div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;20</span>
  </div>
  <input type='text' id='twentys' name='twentys' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 20 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
</div>";

$userhtml .= "<div class='row'> <div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;10</span>
  </div>
  <input type='text' id='tens' name='tens' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 10 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
<div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;5</span>
  </div>
  <input type='text' id='fives' name='fives' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 5 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
</div>";

$userhtml .= "<div class='row'> <div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;10</span>
  </div>
  <input type='text' id='tens' name='tens' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 10 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
<div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;5</span>
  </div>
  <input type='text' id='fives' name='fives' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 5 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
</div>";

$userhtml .= "<div class='row'> <div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;2</span>
  </div>
  <input type='text' id='twos' name='twos' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 2 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
<div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>&#8358;1</span>
  </div>
  <input type='text' id='ones' name='ones' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 1 naira notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div>
</div>";

$userhtml .= "<div class='row'> <div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>KB</span>
  </div>
  <input type='text' id='kobos' name='kobos' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of 1 kobo notes.'>
  <div class='input-group-append'>
    <span class='input-group-text'></span>
  </div>
</div>
<div class='input-group mb-3 col-md-6'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>IOU</span>
  </div>
  <input type='text' id='ious' name='ious' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter number of IOU notes.'>
 
</div>
</div>";

$userhtml .= "<div class='row'> <div class='input-group mb-3 col-md-12'>
  <div class='input-group-prepend'>
    <span class='input-group-text'>Grand Total</span>
  </div>
  <input type='text' id='total' name='total' class='form-control' aria-label='Amount (to the nearest dollar)' title='Enter grand total'>
  <div class='input-group-append'>
    <span class='input-group-text'>.00</span>
  </div>
</div></div>";

$userhtml .= "<div class='col-12 d-flex justify-content-center'>
<input onclick='resetForm()' type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger w-25 m-2' title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary w-25 m-2' title='click to save the data.' />

</div>";

$userhtml .= "</div></div></div></div></div></div>";

//second table

$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='cqaccountname' name='cqaccountname' /></td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
$userhtml .= "</table>";

$userhtml .= "</td></tr>";
$userhtml .= "</table>";


$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
