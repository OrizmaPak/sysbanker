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
$userhtml = '<div class="modal fade" id="logomodal" tabindex="-1" role="dialog">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Change Company Logo</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div>
          <img class="border" src="" alt="" width="100px" height="100px" id="imgpreview" />
        </div>
        <form id="logoform">
          <input type="hidden" name="companyid" id="companyid" class="form-control" value=' . $organisationinfo["company_id"] . ' />
          <input type="file" name="logo" id="logo" class="custom-file" />
        </form>
        <button class="w-100 btn btn-primary" id="savelogo">Save&nbsp;<i class="fa fa-floppy-o"></i></button>
      </div>
    </div>
  </div>
</div>
<div style="width: 120px; height: 100px; margin: 10px auto;">
  <p class="text-center">
    <img src="images/logos/' . $organisationinfo["logo"] . '" width="100px" height="100px" alt="company logo" />&nbsp;<i
      class="fa fa-pencil"
      style="cursor: pointer;"
      data-toggle="modal"
      data-target="#logomodal"
    ></i>
  </p>
</div>
<div class="container-fluid card shadow mt-2 mb-5">
  <div class="d-flex justify-content-end">
    <button class="btn btn-sm btn-info m-2" id="editbtn"><i class="fa fa-pencil"></i>&nbsp;Edit</button>
  </div>
  <h6 class="text-center pb-3">BASIC INFORMATION</h6>
  <div class="list-group">
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1"><i class="fa fa-pencil"></i>&nbsp;Company&nbsp;Name</h6>
        <small>' . $organisationinfo["companyname"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1"><i class="fa fa-at"></i>&nbsp;Email</h6>
        <small>' . $organisationinfo["email"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1"><i class="fa fa-phone"></i>&nbsp;Telephone</h6>
        <small>' . $organisationinfo["telephone"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1"><i class="fa fa-mobile"></i>&nbsp;Mobile</h6>
        <small>' . $organisationinfo["mobile"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1"><i class="fa fa-map-marker"></i>&nbsp;Address</h6>
        <small>' . $organisationinfo["address"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
    <div class="d-flex w-100 justify-content-between flex-wrap">
      <h6 class="mb-1"><i class="fa fa-users"></i>&nbsp;Users&nbsp;Allocation</h6>
      <small><b>' . $organisationinfo["no_of_users"] . '</b></small>
    </div>
  </a>
  <a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1"><i class="fa fa-calendar"></i>&nbsp;Allow&nbsp;Back-Dated&nbsp;Transaction</h6>
    <small><b>' . $organisationinfo["backdated_transaction"] . '</b></small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1"><i class="fa fa-calendar"></i>&nbsp;Allow&nbsp;Future&nbsp;Transaction</h6>
  <small><b>' . $organisationinfo["future_transaction"] . '</b></small>
</div>
</a>
  </div>
  <h6 class="text-center p-3">PRODUCTS INFORMATION</h6>
  <div class="list-group">
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1">Savings&nbsp;Account&nbsp;Prefix</h6>
        <small>' . $organisationinfo["savings_prefix"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1">Isusu&nbsp;Prefix</h6>
        <small>' . $organisationinfo["isusu_prefix"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1">Fixed&nbsp;Account&nbsp;Prefix</h6>
        <small>' . $organisationinfo["fixedaccount_prefix"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1">Personal&nbsp;Current&nbsp;Account&nbsp;Prefix</h6>
        <small>' . $organisationinfo["personalcurrent_prefix"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1">Group&nbsp;Current&nbsp;Account&nbsp;Prefix</h6>
        <small>' . $organisationinfo["groupcurrent_prefix"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1">Loan&nbsp;Account&nbsp;Prefix</h6>
        <small>' . $organisationinfo["loan_prefix"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
      <div class="d-flex w-100 justify-content-between flex-wrap">
        <h6 class="mb-1">GL&nbsp;Transaction&nbsp;Prefix</h6>
        <small>' . $organisationinfo["gl_transaction_prefix"] . '</small>
      </div>
    </a>
    <a  class="list-group-item flex-column align-items-start">
    <div class="d-flex w-100 justify-content-between flex-wrap">
      <h6 class="mb-1">Loan&nbsp;Transaction&nbsp;Prefix</h6>
      <small>' . $organisationinfo["loantransaction_prefix"] . '</small>
    </div>
  </a>
  <a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">OD&nbsp;Transaction&nbsp;Prefix</h6>
    <small>' . $organisationinfo["odtransaction_prefix"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">Customer&nbsp;Transaction&nbsp;Prefix</h6>
  <small>' . $organisationinfo["customertransaction_prefix"] . '</small>
</div>
</a>

<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Account&nbsp;Prefix</h6>
  <small>' . $organisationinfo["gl_account_prefix"] . '</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Asset&nbsp;Prefix</h6>
  <small>' . $organisationinfo["glassetprefix"] . '</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Cash&nbsp;Prefix</h6>
  <small>' . $organisationinfo["glcashprefix"] . '</small>
</div>
</a><a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Expense&nbsp;Prefix</h6>
  <small>' . $organisationinfo["glexpenseprefix"] . '</small>
</div>
</a><a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Equity&nbsp;Prefix</h6>
  <small>' . $organisationinfo["glequityprefix"] . '</small>
</div>
</a><a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Payable&nbsp;Prefix</h6>
  <small>' . $organisationinfo["glpayableprefix"] . '</small>
</div>
</a><a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Recievable&nbsp;Prefix</h6>
  <small>' . $organisationinfo["glrecievableprefix"] . '</small>
</div>
</a><a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Liabilities&nbsp;Prefix</h6>
  <small>' . $organisationinfo["glliabilitiesprefix"] . '</small>
</div>
</a><a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Income&nbsp;Prefix</h6>
  <small>' . $organisationinfo["glincomeprefix"] . '</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">GL&nbsp;Depreciation&nbsp;Prefix</h6>
  <small>' . $organisationinfo["gldepreciationprefix"] . '</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">SMS&nbsp;Sender&nbsp;ID</h6>
  <small>' . $organisationinfo["smssenderid"] . '</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">SMS&nbsp;Charge&nbsp;</h6>
  <small>' . $organisationinfo["smscharge"] . '</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">VAT&nbsp;Rate</h6>
  <small>' . $organisationinfo["vatrate"] . '%</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">Withholding&nbsp;Tax&nbsp;Rate (WHT)</h6>
  <small>' . $organisationinfo["whtrate"] . '%</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">Automate&nbsp;Memorandum</h6>
  <small>' . $organisationinfo["automate_memorandum"] . '</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">Automate&nbsp;SMS&nbsp;Alert&nbsp;Charge&nbsp;<small class="text-muted">(At the end of the month)</small></h6>
  <small>' . $organisationinfo["automate_smscharge"] . '</small>
</div>
</a>
<a  class="list-group-item flex-column align-items-start">
<div class="d-flex w-100 justify-content-between flex-wrap">
  <h6 class="mb-1">Mandatory&nbsp;Savings&nbsp;Account&nbsp;Rate&nbsp;<small class="text-muted">(Charged with every group loan repayment)</small></h6>
  <small>' . $organisationinfo["mandatorysavings_rate"] . '</small>
</div>
</a>
  </div>
<div class="list-group">
<h6 class="text-center p-3">DEFAULT GL ACCOUNTS</h6>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">SMS&nbsp;Charge&nbsp;Account</h6>
    <small>' . $organisationinfo["smschargeaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Loan&nbsp;Provisioning&nbsp;Account</h6>
    <small>' . $organisationinfo["loan_provisioning_account"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Savings&nbsp;Account</h6>
    <small>' . $organisationinfo["default_glsavingsaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Esusu&nbsp;Account</h6>
    <small>' . $organisationinfo["default_glesusu"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Salary&nbsp;Account</h6>
    <small>' . $organisationinfo["default_glstaffaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Asset&nbsp;Account</h6>
    <small>' . $organisationinfo["default_assetaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Cash&nbsp;Account</h6>
    <small>' . $organisationinfo["default_cashaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Current&nbsp;Account</h6>
    <small>' . $organisationinfo["default_glcurrentaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;OD&nbsp;Account</h6>
    <small>' . $organisationinfo["default_glodaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Income&nbsp;Account</h6>
    <small>' . $organisationinfo["default_incomeaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Tax&nbsp;Account</h6>
    <small>' . $organisationinfo["default_taxaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Loan&nbsp;Account</h6>
    <small>' . $organisationinfo["default_glloanaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Fixed&nbsp;Account</h6>
    <small>' . $organisationinfo["default_glfixedaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Fixed&nbsp;Interest&nbsp;Account</h6>
    <small>' . $organisationinfo["default_fixedinterestaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Expense&nbsp;Account</h6>
    <small>' . $organisationinfo["default_glexpenseaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Non&nbsp;Cash&nbsp;(BANK)&nbsp;Account</h6>
    <small>' . $organisationinfo["default_noncashaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start">
  <div class="d-flex w-100 justify-content-between flex-wrap">
    <h6 class="mb-1">Default&nbsp;GL&nbsp;Mandatory&nbsp;Savings&nbsp;Account</h6>
    <small>' . $organisationinfo["default_mandatorysavingsaccount"] . '</small>
  </div>
</a>
<a  class="list-group-item flex-column align-items-start hide">
<h6 class="my-3">API KEY <small class=" text-white bg-secondary p-1 hide" id="copied-alert">copied !</small></h6>
  <div class="row">
    <div class=" col-md-9 d-flex" style="position: relative">
      <input class="form-control w-100" id="apikey" style="outline: 0 !important;" type="password" value="' . $organisationinfo["apikey"] . '" readOnly/>
      <i id="copykey" title="click to copy key" class="fa fa-copy" style="position: absolute; top: -5px; right:12px; cursor: pointer;"></i>
      </div>
      <div class=" col-md-3">
      <i class="fa fa-eye p-2" style="font-size:20px; cursor: pointer" id="keyrevealer"></i>
      <button class="btn btn-sm btn-dark" id="generatekey">Generate&nbsp;New&nbsp;Key&nbsp;<i class="fa fa-cog"></i></button>
    </div>
  </div>
</a>
</div>
</div>';

echo $userhtml;
