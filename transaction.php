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
$cashierlimit = getCashierLimit($_SESSION["username"]);
$transactions = getCashierDailyTransaction($_SESSION["username"]);
$userhtml = "";
$userhtml = $userhtml .
"<div class='container-fluid'>
<h4 align='center'>TRANSACTION FORM</h4>
<div class='row shadow p-3 mb-3 rounded'>";
$userhtml .= "<div class='col-12 my-2 row'>
<div class='col-md-8'>
  <h6><span class='text-danger'>*</span> Instructions: </h6>
  <ol>
    <small><li>Input customer Account Number (Account Name will auto-populate)</li></small>
    <small><li>This form is for transactions on savings and current account only</li></small>
    <small><li>Transaction can either be debit (withdrawal) or credit (deposit) not both at the same time</li></small>
    <small><li>If credit i.e deposit, leave the debit column blank</li></small>
    <small><li>If debit i.e withdrawal, leave the credit column blank</li></small>
    <small><li>For customer deposits and withdrawals, the default GL liability account selected under organisation setting is credited and debited respectively</li></small>
    <small><li>For savings account, the default Liability account set for Savings is used</li></small>
    <small><li>For Current account, the default Liability account set for Current is used</li></small>
    <small><li>
      For cash transactions where you want to specify the cash denomination so as to have an impact on the cashier's tills,
      Toggle the `Specify cash Denomination` switch.<br/>Then:
        <ul>
          <li>specify the transaction type</li>
          <li>fill the count of each denomination</li>
          <li>And credit or debit field will auto-populate the final sum</li>
        </ul>
    </li></small>
  </ol>
  </div>
<div class='col-md-4'>
<div class='bg-info text-white p-1 my-1 rounded shadow' style='max-width: 500px'>
<h6 class='text-center font-weight-bold'>DAILY TRANSACTION STATS</h6>
  <div class='d-flex w-100 justify-content-between flex-wrap'>
    <h6>Withdrawal&nbsp;Count</h6>
  <div class='font-weight-bold'>" . $transactions['debitcount'] . "</div>
</div>
  <div class='d-flex w-100 justify-content-between flex-wrap'>
    <h6>Withdrawal&nbsp;Amount</h6>
  <div class='font-weight-bold'>" . number_format($transactions['totalwithdrawal'], 2) . "</div>
</div>
<hr/>
<div class='d-flex w-100 justify-content-between flex-wrap'>
  <h6>Deposit&nbsp;Count</h6>
<div class='font-weight-bold'>" . $transactions['creditcount'] . "</div>
</div>
<div class='d-flex w-100 justify-content-between flex-wrap'>
  <h6>Deposit&nbsp;Amount</h6>
<div class='font-weight-bold'>" . number_format($transactions['totaldeposit'], 2) . "</div>
</div>
</div>
</div>
</div>";
$userhtml .= "<div class='col-lg-12'>";

$userhtml .= "<h5 align='left'>Account Info</h5>";

$userhtml .= "<form id='transactionform'><div class='row'><div class='form-group col-md-6'><label for='accountnumber'>Account Number&#58;</label>
<input type='hidden' id='cashierdlimit' name='cashierdlimit' class='form-control cashierdlimit' value='" . $cashierlimit["dlimitamount"] . "'/>
<input type='hidden' id='cashierwlimit' name='cashierwlimit' class='form-control cashierwlimit' value='" . $cashierlimit["wlimitamount"] . "'/>
<input type='text' id='accountnumber' name='accountnumber' class='form-control'
title='Enter account number and Location, then click retrieve to get account data.' placeholder='Account Number' />
<small id='confirmaccount' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying...</small>
</div>";
// $userhtml .="<div align='right'>
// <input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account' title='Enter account number and Location, then click retrieve to get account data' />
// </div>";

$userhtml .= "<div class='form-group col-md-6'><label for='accountnumber'>Account Name&#58;</label>
<input type='text' id='accountname' name='accountname' class='form-control'
title='Enter account name.' placeholder='Account Name' />";
$userhtml .= "</div>
<div class='col-12'>
  <h6 id='accountstatus' class='text-left'></h6>
</div>
<div class='col-md-6 mx-auto'>
  <embed id='userphoto' class='img-fluid border-secondary' name='userphoto' style='height:390px; width:390px;'/>
</div>
<div class='col-md-6 mx-auto'>
  <embed id='usersignature' class='img-fluid border-secondary' name='usersignature' style='height:390px; width:390px;'/>
</div>
</div>";

$userhtml .= "<h5 align='left'>Transaction Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'>
<div class='col-lg-6'>";

$userhtml .=
"<div class='form-group'><label for='reference'>Transaction Number&#58;</label>
<input type='text' id='reference' name='reference' class='form-control' title='Enter transaction or voucher number.' placeholder=''  value='" . $info["customertransaction_prefix"] . "-" . date("YmdHms") . "-" . rand(0, 1000) . "'/>";
$userhtml .= "</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='day'>Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select' title='Enter release date.'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select' title='release month.'>";
$loptions = "";
$loptions .= "<option selected>" . date("m", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 12; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-sm-4'>
<select select name='year' id='year' class='custom-select' title='release year.'>";
$loptions = "";
$loptions .= "<option selected>" . date("Y", strtotime($entrydate . "")) . "</option>";
for ($i = 2000; $i <= date("Y") + 1; $i++) {
  $loptions .= "<option>" . $i . "</option>";
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='location'>Location</label>
<select id='location' name='location' class='custom-select' title='Select user location'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>HEADOFFICE</option>";
} else {
  foreach ($item as $key => $value) {
    if ($_SESSION["location"] == $value) {
      $loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
    } else {
      $loptions .= "<option> " . $value . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>
</div>";


$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='paymethod'>Pay Method&#58;</label>
<select id='paymethod' class='custom-select' name='paymethod' title='select pay method.'>
<option value='Cash' selected>Cash</option>
<option value='Non-Cash'>Non-Cash</option>
<option value='Cheque'>Cheque</option>";
$userhtml .= "<option value='Transfer'>Transfer</option>";
$userhtml .= "</select>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-12'>
<div id='setdenomination-container'>
<div class='checkbox switcher m-2'>
<label for='setdenomination' class='my-1'>
<input type='checkbox' id='setdenomination' value='setdenomination' name='setdenomination'>
<span><small></small></span>
Specify cash Denomination  
</label>
</div>
</div>
<div id='denomination-container' class='row'>";
$userhtml .= "<div class='my-2'>
  <h6><span class='text-danger'>*</span> Instructions: </h6>
  <ol>
    <small><li>Fill in denomination pieces (fill in the count i.e number of note pieces)</li></small>
    <small><li>Ensure to select type of transaction</li></small>
  </ol>
</div>";

$userhtml .= "<div class='col-12 row'><div class='col-md-6'>
<label for='transactiontype'><small class='text-danger'>*</small>Transaction Type&#58;</label>
<select type='text' id='transactiontype' class='custom-select' name='transactiontype'>
<option value='DEPOSIT'>DEPOSIT</option>
<option value='WITHDRAWAL'>WITHDRAWAL</option>
</select>
</div></div>";

$userhtml .= "<div class='col-12 my-2'>
<h5 align='center'>Denominations</h5>
<hr width='90%' align='left' />
</div>";

$userhtml .= "<div class='input-group mb-3 col-md-6'>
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
  </div></div>";

$userhtml .= "<div class='input-group mb-3 col-md-6'>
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
</div>";

$userhtml .= "<div class='input-group mb-3 col-md-6'>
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
</div>";

$userhtml .= "<div class='input-group mb-3 col-md-6'>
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
</div>";

$userhtml .= "<div class='input-group mb-3 col-md-6'>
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
</div>";

$userhtml .= "</div></div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='debit'>Debit&#58;</label>
<input type='text' id='debit' name='debit' class='form-control'
title='Enter debit amount.' placeholder=''/>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='credit'>Credit&#58;</label>
<input type='text' id='credit' name='credit' class='form-control'
title='Enter credit amount.' placeholder=''/>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-12'>";

$userhtml .= "<div class='form-group'><label for='description'>Description&#58;</label>
<input type='text' id='description' name='description' class='form-control'
title='Enter description for this transaction.' placeholder='Enter Transaction description'/>
</div>";

$userhtml .= "</div></div>";

$userhtml .= "<div id='check-container' class='hide'><h5 align='left'>For Credit Transactions Only</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'>
<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='chequeleafnumber'> Cheque Leaf/Transfer Number&#58;</label>
<input type='text' id='chequeleafnumber' name='chequeleafnumber' class='form-control'
title='Enter the number on the cheque leaf or the number for the transfer.' placeholder=''/>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='chequeaccountnumber'> Cheque/Transfer Account Number&#58;</label>
<input type='text' id='chequeaccountnumber' name='chequeaccountnumber' class='form-control'
title='Enter cheque account number or the account number for the transfer.' placeholder=''/>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='chequeaccountname'> Cheque/Transfer Account Name&#58;</label>
<input type='text' id='chequeaccountname' name='chequeaccountname' class='form-control'
title='Enter cheque account name or account name for the transfer.' placeholder=''/>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='bankname'> Bank Name&#58;</label>
<input type='text' id='bankname' name='bankname' class='form-control'
title='Enter bank name only when it is an external cheque.' placeholder='' autocomplete='off'/>
</div>";

$userhtml .= "</div></div></div>";

$userhtml .= "<h5 align='left'>GL Accounts</h5>
<hr width='90%' align='left' />";

$userhtml .=
"<div class='row'>
<div class='col-lg-6 hide'>";
$userhtml .= "<div class='form-group'><label for='glaccount'>Select GL Account:</label>
<select id='glaccount' name='glaccount' class='custom-select' title='Select GL account to credit on deposit or debit on withdrawal.'>";

$item = getGLLiabilityAccounts();
$loptions = "";
if ($item == null) {
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($info["default_glsavingsaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $loptions .= "<option selected> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . "</option>";
    } else {

      $loptions .= "<option> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-12'>";

$userhtml .= "<div class='form-group'><label for='cashaccount'>Select GL Cash Account:</label>
<select id='cashaccount' name='cashaccount' class='custom-select' title='Select GL Cash account to credit on withdrawal or debit on deposit.'>";
$loptions = "<option> " . $cashierlimit["cashier_gl"] . "</option>";

// $item = getGLCashAccounts();
// $loptions = "";
// if ($item == null) {
//   $loptions .= "<option selected>NOT AVAILABLE</option>";
// } else {
//   for ($i = 0; $i < count($item); $i++) {
//     if ($info["default_cashaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
//       $loptions .= "<option selected> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . "</option>";
//     } else {

//       $loptions .= "<option> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . "</option>";
//     }
//   }
// }

$userhtml .= $loptions . "</select>
</div>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='approval-container hide'>
                <hr width='90%' align='right' />
<h5 align='left'>Approve Transaction</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'>
<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'>
            <label for='approvetransaction'>Approve Transaction&#58;</label>
            <input type='password' id='approvetransaction' class='form-control' name='approvetransaction' placeholder='Supervisors Password' title='Enter Supervisor's password to approve transaction above cashier limit' autocomplete='off' />
            </div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-6 mt-lg-4'>

<div class='checkbox switcher mt-lg-2'>
<label for='approvelater' class='my-1'>
<input type='checkbox' id='approvelater' value='approvelater' name='approvelater'>
<span><small></small></span>
Approve Later
</label>
</div>

</div></div></div>";



$userhtml .=
"<div align='center' class='my-3'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm w-25 btn-danger'
title='click to reset form.'/>

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm w-25 btn-primary'
title='Save Transaction' />


</div>";
echo $userhtml;
