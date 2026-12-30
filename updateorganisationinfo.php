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
$userhtml = '
<div class="modal fade" id="logomodal" tabindex="-1" role="dialog">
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
<div style="width: 70px; height: 70px; margin: 10px auto;">
  <p class="text-center">
    <img src="images/logos/' . $organisationinfo["logo"] . '" width="50px" height="50px" alt="company logo" />&nbsp;<i
      class="fa fa-pencil"
      style="cursor: pointer;"
      data-toggle="modal"
      data-target="#logomodal"
    ></i>
  </p>
</div>
<div class="d-flex flex-wrap justify-content-between">
<h5 class="text-center m-2">ORGANISATION INFORMATION</h5>

<div>';
// $userhtml .= '<button class="btn btn-sm m-2 btn-dark" id="backbtn">&larr;&nbsp;Back</button>';
$userhtml .= '<button class="btn btn-sm m-2 btn-primary" id="savebtn">Save Changes&nbsp;<i class="fa fa-floppy-o"></i></button>
  </div>
</div>
      <ul class="nav nav-tabs" id="myTab" role="tablist">
      <li class="nav-item">
        <a class="nav-link active" id="basicinfo-tab" data-toggle="tab" href="#basicinfo" role="tab" aria-controls="basicinfo" aria-selected="true">Basic Info</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="accountprefix-tab" data-toggle="tab" href="#accountprefix" role="tab" aria-controls="accountprefix" aria-selected="false">Account Prefix</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" id="defaultaccount-tab" data-toggle="tab" href="#defaultaccount" role="tab" aria-controls="defaultaccount" aria-selected="false">Default Accounts</a>
      </li>
    </ul>
      <form id="organisationform">
        <div class="p-1 mb-1 shadow p-3 mb-3 rounded">
        <div class="tab-content" id="myTabContent">
        <div class="tab-pane fade show active" id="basicinfo" role="tabpanel">
        <div class="row">
              <div class="col-md-4">
                <div class="form-group">
                  <input type="hidden" name="companyid" id="companyid" class="form-control form-control-sm" value=' . $organisationinfo["company_id"] . ' />
                  <label for="companyname">Company&nbsp;Name<span class="text-danger">*</span></label>
                  <input type="text" name="companyname" id="companyname" class="form-control form-control-sm" placeholder="Company name" value="' . $organisationinfo["companyname"] . '">
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-group">
                  <label for="smssenderid">SMS&nbsp;Sender&nbsp;ID<span class="text-danger">*</span></label>
                  <input type="text" name="smssenderid" id="smssenderid" class="form-control form-control-sm" placeholder="SENDER NAME" value="' . $organisationinfo["smssenderid"] . '" />
                </div>
              </div>
              <div class="col-md-4">
              <div class="form-group">
                <label for="no_of_users">Number&nbsp;of&nbsp;Users</label>
                <input type="text" name="no_of_users" id="no_of_users" class="form-control form-control-sm" placeholder="SENDER NAME" value="' . $organisationinfo["no_of_users"] . '" disabled/>
              </div>
            </div>
              <div class="col-md-4">
                <div class="form-group">
                  <label for="telephone"><i class="fa fa-phone"></i>&nbsp;Telephone<span class="text-danger">*</span></label>
                  <input type="tel" name="telephone" id="telephone" class="form-control form-control-sm" placeholder="080 XXX XXX XXX" value="' . $organisationinfo["telephone"] . '" />
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-group">
                  <label for="mobile"><i class="fa fa fa-mobile"></i>&nbsp;Mobile</label>
                  <input type="tel" name="mobile" id="mobile" class="form-control form-control-sm" placeholder="080 XXX XXX XXX" value="' . $organisationinfo["mobile"] . '" />
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-group">
                  <label for="email"><i class="fa fa-at"></i>&nbsp;Email<span class="text-danger">*</span></label>
                  <input type="email" name="email" id="email" class="form-control form-control-sm" placeholder="@mail.com" value="' . $organisationinfo["email"] . '" />
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-group">
                  <label for="address"><i class="fa fa-map-marker"></i>&nbsp;Address<span class="text-danger">*</span></label>
                  <input type="text" name="address" id="address" class="form-control form-control-sm" placeholder="No. company street" value="' . $organisationinfo["address"] . '" />
                </div>
              </div>
              <div class="col-md-4">
              <div class="form-group">
                <label for="smscharge"><i class="fa fa-money"></i>&nbsp;SMS Charge<span class="text-danger">*</span></label>
                <input type="text" name="smscharge" id="smscharge" class="form-control form-control-sm" placeholder="4" value="' . $organisationinfo["smscharge"] .
'" />
              </div>
            </div>
            <div class="col-md-4">
              <div class="form-group">
                <label for="smschargeaccount">SMS Charge Account<span class="text-danger">*</span></label>
                <select id="smschargeaccount" name="smschargeaccount" class="custom-select custom-select-sm" title="Select SMS charge account to credit.">';
$item = getGLIncomeAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["smschargeaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .=
'</select>
              </div>
            </div>
            <div class="col-md-4">
            <div class="form-group">
              <label for="vatrate">VAT Rate (%)<span class="text-danger">*</span></label>
              <select id="vatrate" name="vatrate" class="vatrate custom-select custom-select-sm">';
for ($i = 4; $i < 21; $i += 0.5) {
  $val = $i + 0.5;
  if ($organisationinfo["vatrate"] ==  $i) {
    $userhtml .= '<option value="' . $i . '" selected> ' .  $i . '</option>';
  } else {
    $userhtml .= '<option value="' . $i . '"> ' .  $i . '</option>';
  }
}
$userhtml .=
'</select>
            </div>
          </div>
          <div class="col-md-4">
          <div class="form-group">
            <label for="whtrate">WHT Rate (%)<span class="text-danger">*</span></label>
            <select id="whtrate" name="whtrate" class="whtrate custom-select custom-select-sm">';
for ($i = 4; $i < 21; $i += 0.5) {
  if ($organisationinfo["whtrate"] ==  $i) {
    $userhtml .= '<option value="' . $i . '" selected> ' .  $i . '</option>';
  } else {
    $userhtml .= '<option value="' . $i . '"> ' .  $i . '</option>';
  }
}
$userhtml .=
'</select>
          </div>
        </div>
        <div class="col-md-4">
        <div class="form-group">
          <label for="backdated_transaction">Allow&nbsp;Back-Dated&nbsp;Transaction<span class="text-danger">*</span></label>
          <select id="backdated_transaction" name="backdated_transaction" class="custom-select custom-select-sm">';
$bckdate = ["YES", "NO"];
for ($i = 0; $i < 2; $i++) {
  if ($organisationinfo["backdated_transaction"] ==  $bckdate[$i]) {
    $userhtml .= '<option value="' . $bckdate[$i] . '" selected> ' .  $bckdate[$i] . '</option>';
  } else {
    $userhtml .= '<option value="' . $bckdate[$i] . '"> ' .  $bckdate[$i] . '</option>';
  }
}
$userhtml .=
'</select>
        </div>
      </div>
      <div class="col-md-4">
      <div class="form-group">
        <label for="future_transaction">Allow&nbsp;Future&nbsp;Transaction<span class="text-danger">*</span></label>
        <select id="future_transaction" name="future_transaction" class="custom-select custom-select-sm">';
for ($i = 0; $i < 2; $i++) {
  if ($organisationinfo["future_transaction"] ==  $bckdate[$i]) {
    $userhtml .= '<option value="' . $bckdate[$i] . '" selected> ' .  $bckdate[$i] . '</option>';
  } else {
    $userhtml .= '<option value="' . $bckdate[$i] . '"> ' .  $bckdate[$i] . '</option>';
  }
}
$userhtml .= '</select>
      </div>
    </div>
    
    <div class="col-md-4">
    <div class="form-group">
      <label for="automatememoradum">Automate&nbsp;Memorandum<span class="text-danger">*</span></label>';
$option = $organisationinfo["automate_memorandum"] == "YES" ? '<option value="YES">YES</option><option value="NO">NO</option>' : '<option value="NO">NO</option><option value="YES">YES</option>';
$userhtml .= '<select id="automatememorandum" name="automatememorandum" class="custom-select custom-select-sm">';
$userhtml .= $option;
$userhtml .= '</select>
    </div>
  </div>
  <div class="col-md-4">
  <div class="form-group">
    <label for="automate_smscharge">Automate&nbsp;SMS&nbsp;Charges<span class="text-danger">*</span></label>';
$option = $organisationinfo["automate_smscharge"] == "YES" ? '<option value="YES">YES</option><option value="NO">NO</option>' : '<option value="NO">NO</option><option value="YES">YES</option>';
$userhtml .= '<select id="automate_smscharge" name="automate_smscharge" class="custom-select custom-select-sm">';
$userhtml .= $option;
$userhtml .= '</select>
  </div>
</div>
<div class="col-md-4">
<div class="form-group">
  <label for="Accounting_yearend"><i class="fa fa-clock-o"></i>&nbsp;Set&nbsp;Accounting&nbsp;Year&nbsp;End<span class="text-danger">*</span></label>';
$userhtml .= '<div class="d-flex">';
$userhtml .= '<select id="accounting_yearend_date" name="accounting_yearend_date" class="custom-select custom-select-sm">';
$accounting_year_end = explode(" ", $organisationinfo["accounting_yearend"]);
for ($i = 1; $i <= 31; $i++) {
  $count = $i > 9 ? $i : "0" . $i;
  if (intval(trim($accounting_year_end[0])) == $count) {
    $userhtml .= "<option value='$count' selected>$count</option>";
  } else {
    $userhtml .= "<option value='$count'>$count</option>";
  }
}
$userhtml .= '</select>';
$userhtml .= '<select id="accounting_yearend_month" name="accounting_yearend_month" class="custom-select custom-select-sm">';
$months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
for ($i = 0; $i <= 11; $i++) {
  if (trim($accounting_year_end[1]) == $months[$i]) {
    $userhtml .= "<option value='" . $months[$i] . "' selected>" . $months[$i] . "</option>";
  } else {
    $userhtml .= "<option value='" . $months[$i] . "'>" . $months[$i] . "</option>";
  }
}
$userhtml .= '</select>
</div>
</div>
</div>
    </div>
    </div>
    <div class="tab-pane fade" id="accountprefix" role="tabpanel">
    <div class="row">
              <div class="col-md-3">
                <div class="form-group">
                  <label for="savingsprefix">Savings&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
                  <input type="text" name="savingsprefix" id="savingsprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["savings_prefix"] . '" />
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-group">
                  <label for="isusuprefix">Isusu&nbsp;Prefix<span class="text-danger">*</span></label>
                  <input type="text" name="isusuprefix" id="isusuprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["isusu_prefix"] . '" />
                </div>
              </div>
              <div class="col-md-3 hide">
                <div class="form-group">
                  <label for="personalcurrentprefix">Personal&nbsp;Account&nbsp;Current&nbsp;Prefix<span class="text-danger">*</span></label>
                  <input
                    type="text"
                    name="personalcurrentprefix"
                    id="personalcurrentprefix"
                    class="form-control form-control-sm"
                    placeholder="0000"
                    value="' . $organisationinfo["personalcurrent_prefix"] . '"
                  />
                </div>
              </div>
              <div class="col-md-3 hide">
                <div class="form-group">
                  <label for="groupcurrentprefix">Group&nbsp;Current&nbsp;Account&nbsp;Prefix&nbsp;<span class="text-danger">*</span></label>
                  <input type="text" name="groupcurrentprefix" id="groupcurrentprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["groupcurrent_prefix"] . '" />
                </div>
              </div>
              <div class="col-md-3">
                <div class="form-group">
                  <label for="loanprefix">Loan&nbsp;Account&nbsp;Prefix&nbsp;<span class="text-danger">*</span></label>
                  <input type="text" name="loanprefix" id="loanprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["loan_prefix"] . '" />
                </div>
              </div>
            <div class="col-md-3">
              <div class="form-group">
                <label for="loantransactionprefix">Loan&nbsp;Transaction&nbsp;Prefix<span class="text-danger">*</span></label>
                <input type="text" name="loantransactionprefix" id="loantransactionprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["loantransaction_prefix"] . '" />
              </div>
            </div>
            <div class="col-md-3 hide">
              <div class="form-group">
                <label for="odtransactionprefix">OD&nbsp;Transaction&nbsp;Prefix<span class="text-danger">*</span></label>
                <input type="text" name="odtransactionprefix" id="odtransactionprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["odtransaction_prefix"] . '" />
              </div>
            </div>
          <div class="col-md-3">
            <div class="form-group">
              <label for="customertransactionprefix">Customer&nbsp;Transaction&nbsp;Prefix<span class="text-danger">*</span></label>
              <input type="text" name="customertransactionprefix" id="customertransactionprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["customertransaction_prefix"] . '" />
            </div>
            </div>
          <div class="col-md-3">
            <div class="form-group">
              <label for="glprefix">General&nbsp;Ledger&nbsp;Transaction&nbsp;Prefix<span class="text-danger">*</span></label>
              <input type="text" name="glprefix" id="glprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["gl_transaction_prefix"] . '" />
            </div>
          </div>

            <div class="col-md-3">
                <div class="form-group">
                  <label for="fixedaccount">Fixed&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
                  <input type="text" name="fixedaccount" id="fixedaccount" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["fixedaccount_prefix"] . '" />
                </div>
              </div>

                      
          <div class="col-md-3">
          <div class="form-group">
            <label for="glassetprefix">Asset&nbsp;GL&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
            <input type="text" name="glassetprefix" id="glassetprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["glassetprefix"] . '" />
          </div>
        </div>
        <div class="col-md-3">
        <div class="form-group">
          <label for="glcashprefix">Cash&nbsp;GL&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
          <input type="text" name="glcashprefix" id="glcashprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["glcashprefix"] . '" />
        </div>
      </div>
      <div class="col-md-3">
      <div class="form-group">
        <label for="glexpenseprefix">Expense&nbsp;GL&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
        <input type="text" name="glexpenseprefix" id="glexpenseprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["glexpenseprefix"] . '" />
      </div>
    </div>
    <div class="col-md-3">
    <div class="form-group">
      <label for="glequityprefix">Equity&nbsp;GL&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
      <input type="text" name="glequityprefix" id="glequityprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["glequityprefix"] . '" />
    </div>
  </div>
  <div class="col-md-3">
  <div class="form-group">
    <label for="glpayableprefix">Payable&nbsp;GL&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
    <input type="text" name="glpayableprefix" id="glpayableprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["glpayableprefix"] . '" />
  </div>
</div>
<div class="col-md-3">
<div class="form-group">
  <label for="glrecievableprefix">Recievable&nbsp;GL&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
  <input type="text" name="glrecievableprefix" id="glrecievableprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["glrecievableprefix"] . '" />
</div>
</div>
<div class="col-md-3">
<div class="form-group">
  <label for="glliabilitiesprefix">Liabilities&nbsp;GL&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
  <input type="text" name="glliabilitiesprefix" id="glliabilitiesprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["glliabilitiesprefix"] . '" />
</div>
</div>
<div class="col-md-3">
<div class="form-group">
  <label for="glincomeprefix">Income&nbsp;GL&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
  <input type="text" name="glincomeprefix" id="glincomeprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["glincomeprefix"] . '" />
</div>
</div>
<div class="col-md-3">
<div class="form-group">
  <label for="gldepreciationprefix">Depreciation&nbsp;GL&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
  <input type="text" name="gldepreciationprefix" id="gldepreciationprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["gldepreciationprefix"] . '" />
</div>
</div>
<div class="col-md-3">
<div class="form-group">
  <label for="glaccountprefix">General&nbsp;Ledger&nbsp;Account&nbsp;Prefix<span class="text-danger">*</span></label>
  <input type="text" name="glaccountprefix" id="glaccountprefix" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["gl_account_prefix"] .
  '" />
</div>
</div>
            </div>
            </div>
            <div class="tab-pane fade col-12 row" id="defaultaccount" role="tabpanel">
            <div class="row">
        <div class="col-md-4">
              <div class="form-group">
                <label for="incomeaccount">Default&nbsp;GL&nbsp;Income&nbsp;Account<span class="text-danger">*</span></label>
                 <select id="incomeaccount" name="incomeaccount" class="custom-select custom-select-sm" title="Select Default income account to credit.">';
$item = getGLIncomeAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_incomeaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div>
            </div>
            <div class="col-md-4">
            <div class="form-group">
              <label for="assetaccount">Default&nbsp;GL&nbsp;Asset&nbsp;Account<span class="text-danger">*</span></label>
               <select id="assetaccount" name="assetaccount" class="custom-select custom-select-sm" title="Select Default asset account">';
$item = getGLAssetAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_assetaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div>
          </div>
            <div class="col-md-4">
            <div class="form-group">
              <label for="loanprovising">Loan&nbsp;Provisioning&nbsp;Account<span class="text-danger">*</span></label>
               <select id="loanprovising" name="loanprovising" class="custom-select custom-select-sm" title="Select Loan provisioning account.">';
$item = getGLIncomeAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["loan_provisioning_account"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div>
          </div>
              <div class="col-md-4">
                <div class="form-group">
                  <label for="glsavings">Default&nbsp;GL&nbsp;Savings&nbsp;Account<span class="text-danger">*</span></label>
                  <select id="glsavings" name="glsavings" class="custom-select custom-select-sm" title="Select GL savings account to credit.">';

$item = getGLLiabilityAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_glsavingsaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
  '</div></div>

<div class="col-md-4 hide">
<div class="form-group">
  <label for="default_glesusu">Default&nbsp;GL&nbsp;Esusu&nbsp;Account<span class="text-danger">*</span></label>
  <select id="default_glesusu" name="default_glesusu" class="custom-select custom-select-sm" title="Select GL savings account to credit.">';

$item = getGLLiabilityAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_glesusu"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
  '</div></div>
              <div class="col-md-4">
                <div class="form-group">
                  <label for="cashaccount">Default&nbsp;GL&nbsp;Cash&nbsp;Account<span class="text-danger">*</span></label>
                   <select id="cashaccount" name="cashaccount" class="custom-select custom-select-sm" title="Select Default cash account">';
$item = getGLCashAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_cashaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div>
              </div>
              <div class="col-md-4 hide">
                <div class="form-group">
                  <label for="tellercash">Default&nbsp;GL&nbsp;Teller&nbsp;Cash&nbsp;Account<span class="text-danger">*</span></label>
                   <select id="tellercash" name="tellercash" class="custom-select custom-select-sm" title="Select Default cash account">';
$item = getGLCashAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_tellercash"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div>
              </div>
              <div class="col-md-4 hide">
                <div class="form-group">
                  <label for="glodaccount">Default&nbsp;GL&nbsp;OD&nbsp;Account<span class="text-danger">*</span></label>
                  <select id="glodaccount" name="glodaccount" class="custom-select custom-select-sm" title="Select od account to debit.">';
$item = getGLLiabilityAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_glodaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div></div>              
              <div class="col-md-4 hide">
                <div class="form-group">
                  <label for="glcurrentaccount">Default&nbsp;Current&nbsp;Account<span class="text-danger">*</span></label>
                  <select id="glcurrentaccount" name="glcurrentaccount" class="custom-select custom-select-sm" title="Select current account to debit.">';
$item = getGLLiabilityAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_glcurrentaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div></div>
<div class="col-md-4">
<div class="form-group">
  <label for="gltaxaccount">Default&nbsp;GL&nbsp;Tax&nbsp;Account<span class="text-danger">*</span></label>
  <select id="gltaxaccount" name="gltaxaccount" class="custom-select custom-select-sm" title="Select current liability account to debit.">';
$item = getGLLiabilityAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_taxaccountout"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div></div>
<div class="col-md-4">
<div class="form-group">
  <label for="glfixedaccount">Default&nbsp;Fixed&nbsp;Account<span class="text-danger">*</span></label>
  <select id="glfixedaccount" name="glfixedaccount" class="custom-select custom-select-sm" title="Select fixed account.">';
$item = getGLPayableAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_glfixedaccount"] ==  $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' .  $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . '</option>';
    } else {
      $userhtml .= '<option> ' .  $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div></div>
<div class="col-md-4">
<div class="form-group">
  <label for="fixedinterestaccount">Default&nbsp;Fixed&nbsp;Interest&nbsp;Account<span class="text-danger">*</span></label>
  <select id="fixedinterestaccount" name="fixedinterestaccount" class="custom-select custom-select-sm" title="Select fixed account.">';
$item = getGLExpenseAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_fixedinterestaccount"] ==  $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' .  $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . '</option>';
    } else {
      $userhtml .= '<option> ' .  $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div></div>
<div class="col-md-4">
<div class="form-group">
  <label for="glexpenseaccount">Default&nbsp;Expense&nbsp;Account<span class="text-danger">*</span></label>
  <select id="glexpenseaccount" name="glexpenseaccount" class="custom-select custom-select-sm" title="Select expense account">';
$item = getGLExpenseAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_glexpenseaccount"] ==  $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' .  $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . '</option>';
    } else {
      $userhtml .= '<option> ' .  $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
'</div></div>
<div class="col-md-4">
<div class="form-group">
  <label for="glloanaccount">Default&nbsp;Loan&nbsp;Account<span class="text-danger">*</span></label>
  <select id="glloanaccount" name="glloanaccount" class="custom-select custom-select-sm" title="Select current liability account to debit.">';
$item = getGLRecievableAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_glloanaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
  '</div></div>
<div class="col-md-4">
<div class="form-group">
  <label for="default_equityaccount">Default&nbsp;Equity&nbsp;Account<span class="text-danger">*</span></label>
  <select id="default_equityaccount" name="default_equityaccount" class="custom-select custom-select-sm" title="Select default Equity Account">';
$item = getGLEquityAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_equityaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
  '</div></div>
<div class="col-md-4">
<div class="form-group">
  <label for="noncashaccount">Vault&nbsp;GL&nbsp;(Bank)<span class="text-danger">*</span></label>
  <select id="noncashaccount" name="noncashaccount" class="custom-select custom-select-sm" title="Select default non cash account">';
  $item = getGLAssetAccounts();
  if ($item == null) {
    $userhtml .= '<option selected>NOT AVAILABLE</option>';
  } else {
    for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_noncashaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
        $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
      } else {
        $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
      }
    }
  }
$userhtml .= '</select>';
$userhtml .=
  '</div></div>
<div class="col-md-4 hide">
<div class="form-group">
  <label for="mandatorysavingsaccount">Default&nbsp;GL&nbsp;Mandatory&nbsp;Savings&nbsp;Account<span class="text-danger">*</span></label>
  <select id="mandatorysavingsaccount" name="mandatorysavingsaccount" class="custom-select custom-select-sm" title="Select default mandatory savings account">';
$item = getGLLiabilityAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_mandatorysavingsaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .= '</div></div>
<div class="col-md-4 hide">
<div class="form-group">
  <label for="mandatorysavings_rate">Mandatory&nbsp;Savings&nbsp;Account&nbsp;Rate<span class="text-danger">*</span></label>
  <input type="text" name="mandatorysavings_rate" id="mandatorysavings_rate" class="form-control form-control-sm" placeholder="0000" value="' . $organisationinfo["mandatorysavings_rate"] .
'" />
</div>
</div>

<div class="col-md-4 hide">
<div class="form-group">
  <label for="default_glstaffaccount">Default&nbsp;GL&nbsp;Salary&nbsp;Account<span class="text-danger">*</span></label>
  <select id="default_glstaffaccount" name="default_glstaffaccount" class="custom-select custom-select-sm" title="Select GL savings account to credit.">';

$item = getGLLiabilityAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($organisationinfo["default_glstaffaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $userhtml .= '<option selected> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    } else {
      $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
    }
  }
}
$userhtml .= '</select>';
$userhtml .=
  '</div></div>
</div>
</div>
          </div>
          </div>
      </form>';
$userhtml .= '<a  class="list-group-item flex-column align-items-start hide">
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
</a>';

echo $userhtml;
