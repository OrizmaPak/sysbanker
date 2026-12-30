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

$glaccounts = get_All_GL_Accounts();

$userhtml = "";
$userhtml = $userhtml .
  "<div class='container-fluid'>
<h4 align='center'>INTERNAL TRANSACTION FORM</h4>
<div class='d-flex justify-content-end my-1'>
<div class='modal fade' id='excelmodal' tabindex='-1' role='dialog'>
    <div class='modal-dialog modal-dialog-centered' role='document'>
        <div class='modal-content'>
            <div class='modal-header'>
                <h5 class='modal-title'>Bulk GL Transaction</h5>
                    <button type='button' class='close' data-dismiss='modal' aria-label='Close'>
                        <span aria-hidden='true'>&times;</span>
                    </button>
            </div>
            <div class='modal-body'>
                <form id='excelfileform' class='row'>
                  <div class='form-group col-12'>                 
                    <input type='file' id='excelfile' class='form-control' name='excelfile' accept='.xlsx, .xls'/>                   
            <small class='text-danger'>* select excel file to upload (xls only), please use provided excel template</small><br/>
            <small>If your don't have the template, click <a href='templates/bulkgltransaction_template.xls' download>here</a> to download</small><br/>
                  </div>
                  <div class='form-group col-12'>
                  <label for='datetouse'>Transaction&nbsp;Date</label>
                  <select id='datetouse' class='custom-select' name='datetouse' title='select date to use'>
                  <option value='YES' selected>USE DATE IN SHEET</option>
                    <option value='NO'>USE CURRENT DATE</option>
                  </select>
                </div>
                  <div class='form-group col-9'>
                  <label for='bulkapprovalpassword'>Authorizing officer password</label>
                  <input type='password' id='bulkapprovalpassword' class='form-control' name='bulkapprovalpassword' placeholder='*****'/>
                </div>
                <div class='checkbox switcher col-3 mt-4'>
                <label for='approvebulkgltransaction' class='my-1'>
                <input type='checkbox' id='approvebulkgltransaction' value='approvebulkgltransaction' name='approvebulkgltransaction'>
                <span><small></small></span>
                <small>Approve Later</small>
                </label>
                </div>
                </form>
            <button class='btn btn-sm text-white w-100 btn-primary' id='uploadbtn' disabled>Upload file&nbsp;<i class='fa fa-upload'></i></button>
            <small>Note: 
                <ol>
                  <li>After populating this template with your data.Ensure to remove the headings before uploading</li>
                  <li>This form is for GL Transactions <b>ONLY</b></li>
                </ol>
            </small>
            </div>
        </div>
    </div>
</div>
<button class='btn btn-sm text-white' id='uploadfromexcelbtn' data-toggle='modal' data-target='#excelmodal'>Upload from Excel&nbsp;<i class='fa fa-upload'></i></button>
</div>
<div id='gltransactionform' class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12'>";


$userhtml .= "<h5 align='left'>Transaction Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'>";

$userhtml .= "<div class='col-lg-6 hide'><div class='form-group'><label for='location'>Location:</label>
              <select id='location' name='location' class='custom-select' title='Select user location.'>";
$userhtml .= "<option selected>" . $_SESSION["location"] . "</option>";
$userhtml .= "</select>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='col-lg-6'><div class='form-group'><label for='day'>Date&#58;</label>";
$userhtml .= "<input type='date' class='form-control' id='date' name='date' value='" . date("Y-m-d") . "'/>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='col-lg-6'><div class='form-group'><label for='description'>Description&#58;</label>
<input type='text' id='description' class='form-control' name='description' title='Enter description for this transaction.' placeholder='Description' />
</div></div>";
$userhtml .= "</div>";

//customer section
$userhtml .= "<div class='col-md-6 mt-lg-4'>

<div class='checkbox switcher mt-lg-2'>
<label for='customertogl' class='my-1'>
<input type='checkbox' id='customertogl' value='customertogl' name='customertogl'>
<span><small></small></span>
Customer to GL
</label>
</div>
</div>";

$userhtml .= " <div id='customersection' class='hide'>";
$userhtml .= " <fieldset class='p-2 my-2' style='border: 1px solid #ddd;'>";
$userhtml .= "<legend><small class='m-1'>Customer section</small></legend>";
$userhtml .= "<p class='col-12 text-left text-danger'><small>Note: Only Customer Accounts are excepted in this section</small></p>";
$userhtml .= "<div class='row'><div class='form-group col-md-6'>
<label for='daccountnumber'>Transaction Type&#58;</label>
<select class='custom-select' id='transactiontype' name='transactiontype' title='Select transaction type'>
<option value='DEBIT'>DEBIT</option>
<option value='CREDIT'>CREDIT</option>
</select>
</div></div>";
$userhtml .= "<div id='customer-input-container' class='row'>

<div class='form-group col-md-6'><label for='customeraccountnumber'>Account Number&#58;</label>
<input type='text' class='form-control customeraccountnumber' name='customeraccountnumber[]' value='' title='Enter customer account number' placeholder='Account Number' />
<small class='hide customeraccountname'>verifying...</small>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='customeramount'>Amount&#58;</label>
<div class='d-flex'>
<input type='text' class='form-control customeramount' name='customeramount[]' title='Enter customeramount amount.' placeholder='Amount' />
<button id='adddcustomeramount' class='btn btn-sm btn-outline-success mr-3'>&plus;&nbsp;Add&nbsp;More</button>
</div>
</div>
</div> <button class='mr-3 btn btn-sm btn-primary float-right' id='calculateCustomerTotalBtn'>Calculate Customer Total</button><span class='clearfix'></span>";
$userhtml .= "</fieldset>";
$userhtml .= "</div>";

// End of customer section

$userhtml .= " <fieldset class='p-2 my-2' style='border: 1px solid #ddd;'><legend><small class='m-1'>General Ledger section</small></legend>";
$userhtml .= "<p class='col-12 text-left text-danger'><small>Note: Only GL Accounts are excepted in this section</small></p>";
$userhtml .=
  "<h5 align='left'>Debit Info</h5>
<hr width='100%' align='left' />";

$userhtml .=
  "<div class='row' id='debitsection'>
  <div class='col-12 row mx-auto'><div class='col-md-6'><div class='form-group'><label for='daccountnumber'>Debit Acc. No.&#58;</label>
  <select class='custom-select daccountnumber' name='daccountnumber[]'>
  <option value='' disabled selected>--Select Account--</option>";
if (count($glaccounts) > 0) {
  foreach ($glaccounts as $account) {
    $userhtml .= "<option value='{$account['accountnumber']}'>{$account['accountname']}</option>";
  }
}
$userhtml .= "</select>
<small class='hide daccountname'>verifying...</small>
</div></div>";

$userhtml .= "<div class='col-md-6'><div class='form-group'><label for='debit'>Amount&#58;</label>
<div class='d-flex'>
<input type='text' class='form-control debit' name='debit[]' title='Enter debit amount.' placeholder='Amount' />
<button id='adddebit' class='btn btn-sm btn-outline-success mr-3'>&plus;&nbsp;Add&nbsp;More</button>
</div>
</div></div>";
$userhtml .= "</div></div><button class='mr-3 btn btn-sm btn-primary float-right' id='calculateDebitTotalBtn'>Calculate Debit Total</button><span class='clearfix'></span>";

$userhtml .=
  "<h5 align='left'>Credit Info</h5>
<hr width='100%' align='left' />";

$userhtml .=
  "<div class='row' id='creditsection'>
<div class='col-12 row mx-auto'><div class='form-group col-md-6'><label for='caccountnumber'>Credit Acc. No.&#58;</label>
<select class='custom-select caccountnumber' name='caccountnumber[]'>
<option value='' disabled selected>--Select Account--</option>";
if (count($glaccounts) > 0) {
  foreach ($glaccounts as $account) {
    $userhtml .= "<option value='{$account['accountnumber']}'>{$account['accountname']}</option>";
  }
}
$userhtml .= "</select>
<small class='hide caccountname'>verifying...</small>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='credit'>Amount&#58;</label>
<div class='d-flex'>
<input type='text' class='form-control credit' name='credit[]' title='Enter credit amount.' placeholder='Amount' />
<button id='adddcredit' class='btn btn-sm btn-outline-success mr-3'>&plus;&nbsp;Add&nbsp;More</button>
</div>
</div>";
$userhtml .= "</div></div>
<button class='mr-3 btn btn-sm btn-primary float-right' id='calculateCreditTotalBtn'>Calculate Credit Total</button><span class='clearfix'></span>";
$userhtml .= "</fieldset>";
$userhtml .= "<div class='approval-container'>
<h5 align='left'>Approve Transaction</h5>
<hr/>";

$userhtml .=
  "<div class='row'>
<div class='col-md-6'><div class='form-group'><label for='approvetransaction'>Approve Transaction&#58;</label>
<input type='password' id='approvetransaction' class='form-control' name='approvetransaction' placeholder='Supervisors Password' title='Enter Supervisor's password to approve transaction above cashier limit' autocomplete='off' />
</div></div>";

$userhtml .= "<div class='col-md-6 mt-lg-4'>

<div class='checkbox switcher mt-lg-2'>
<label for='approvelater' class='my-1'>
<input type='checkbox' id='approvelater' value='approvelater' name='approvelater'>
<span><small></small></span>
Send for Approval
</label>
</div>
</div></div></div>";

$userhtml .= "</div>";

$userhtml .= "<div class='col-12 row'>
<div class='form-group col-md-4 customerstotal hide'>
<label for='totaldebit'>Customers Total&#58;</label>
<input type='text' id='customerstotal' class='form-control' name='customerstotal' placeholder='Customers Total' autocomplete='off' readonly />
</div>
<div class='form-group col-md-6 totaldebit'>
<label for='totaldebit'>Total Debit&#58;</label>
<input type='text' id='totaldebit' class='form-control' name='totaldebit' placeholder='Total debit' autocomplete='off' readonly />
</div>
<div class='form-group col-md-6 totalcredit'>
<label for='totalcredit'>Total Credit&#58;</label>
<input type='text' id='totalcredit' class='form-control' name='totalcredit' placeholder='Total credit' autocomplete='off' readonly />
</div>
</div>";
$userhtml .= "<p class='col-12 text-center'><small>Note: This form is for GL Transactions <b>ONLY</b></small></p>";
$userhtml .= "<div class='d-flex justify-content-center w-100'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' disabled/>

</div>";
$userhtml .= "</div>
</div>";

echo $userhtml;
