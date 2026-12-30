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
<h4 align='center' style='color:#003;'>SALES REPAYMENT FORM</h4>
<div class='row shadow p-3 mb-3 rounded'>
<div class='form-group col-md-6'><label for='reference'>Reference&#58;</label>
<input type='text' id='reference' class='form-control' name='reference' placeholder='Enter sales reference' title='Enter the reference number of the loan account and press tab key.' />
</div>
<div class='form-group col-md-6'><label for='accountnumber'>Account Number&#58;</label>
<input type='text' id='accountnumber' class='form-control' name='accountnumber' title='Enter account number' placeholder='Account Number' />
</div>
<div class='col-12 d-flex justify-content-end my-2'>
  <button id='retrievebtn' class='btn btn-primary btn-sm w-25' title='Enter Account number or Reference to retrieve sale detail'>Retrieve</button>
</div>
<div class='col-lg-6' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

$userhtml .= "<h5 align='left' style='color:#003;'>Account Info</h5>
<hr width='90%' align='left' />";
$userhtml .= "<form id='salesrepaymentform'>";
$userhtml .= "<div class='form-group'><label for='accountname'>Account Name&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' title='Enter account name.' placeholder='Account Name' />
</div>";

$userhtml .= "<div class='form-group'><label for='saleamount'>Sale Amount&#58;</label>
<input type='text' id='saleamount' class='form-control' name='saleamount' placeholder='sale Amount' disabled/>
</div>";

$userhtml .= "<div class='form-group'><label for='interestrate'>Interest Rate&#58;</label>
<input type='text' id='interestrate' class='form-control' name='interestrate' placeholder='Interest Rate' />
</div>";

$userhtml .= "<div class='form-group'><label for='day'>Opening Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-12'><input type='text' id='openingdate' class='form-control' name='openingdate'  placeholder='Opening Date' disabled />";
$userhtml .= "</div></div></div";

$userhtml .= "<div class='form-group'><label for='daym' class='mt-3'>Maturity Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-12'><input type='text' id='maturitydate' class='form-control' name='maturitydate' placeholder='maturity date' disabled />";
$userhtml .= "</div></div></div>";

$userhtml .= "<div class='form-group'><label for='balance'>Outstanding Balance (Debt)&#58;</label>
<input type='text' id='balance' class='form-control' name='balance' placeholder='Outstanding Balance' />
</div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-6'>";


$userhtml .= "
<h5 align='left' style='color:#003;'>Transfer Account Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='form-group'><label for='tnumber'>Transaction Number&#58;</label>
<input type='text' id='tnumber' class='form-control' name='tnumber' title='Enter transaction or voucher number.' placeholder='Transaction Number' />
</div>";



$userhtml .= "<div class='form-group'><label for='day1'>Date&#58;</label>
<input type='date' id='date' class='form-control' name='date' value='" . date("Y-m-d") . "' />
</div>";

$userhtml .= "<div class='form-group'><label for='credit'>Credit&#58;</label>
<input type='text' id='credit' class='form-control' name='credit' title='Enter credit amount.' placeholder='Credit' />
</div>";

$userhtml .= "<div class='form-group'><label for='debit'>Debit[Penalty]&#58;</label>
<input type='text' id='debit' class='form-control' name='debit' title='Enter debit amount. This could be a penalty or other fees charged on the facility' placeholder='Debit[Penalty]' />
</div>";

$userhtml .= "<div class='form-group'><label for='description'>Description&#58;</label>
<input type='text' id='description' class='form-control' name='description' title='Enter description for this transaction.' placeholder='Description' />
</div>";


$userhtml .= "<h5 align='left' style='color:#003;'>Transfer Account Info</h5>";
$userhtml .= "<div class='row'>
  <div class='col-12'>";
$userhtml .= "<div class='form-group'><label for='customeraccountnumber'>Customer Account Number&#58;</label>
<input type='text' id='customeraccountnumber' class='form-control' name='customeraccountnumber' title='Enter the customers current or savings account number to debit the customer.' placeholder='Account Number' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-12'>";
$userhtml .= "<div class='form-group'><label for='customeraccountname'>Customer Account Name&#58;</label>
<input type='text' id='customeraccountname' class='form-control' name='customeraccountname' placeholder='Account Name' />
</div>";
$userhtml .= "</div></div>";



$userhtml .= "</div>";
$userhtml .= "</form>";
$userhtml .= "<div class='col-12 d-flex justify-content-center'>
<input onclick='resetForm()' type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger w-25 m-2' title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary w-25 m-2' title='click to save the data.' />

</div>";
$userhtml .= "</div>";


//second table
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'>&nbsp<input type='hidden' id='laccountname' name='laccountname' /><input type='hidden' id='lstatus' name='lstatus' /></td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp<input type='hidden' id='haccountname' name='haccountname' /> </td></tr>";
$userhtml .= "</table>";

$userhtml .= "</div>";

$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
