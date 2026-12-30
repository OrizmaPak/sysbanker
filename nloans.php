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
$userhtml = $userhtml . "<div class='container-fluid'>";
$userhtml = $userhtml . "<div id='userdiv' name='savingsdiv'>";
$userhtml = $userhtml . "<div id='savingstable' name='savingstable'>

<div id='savingstable1' name='savingstable1'>";

$userhtml = $userhtml . "<h4 align='center'>LOANS</h4>";

$userhtml = $userhtml . "<form id='loanform'><div class='row mb-5' >
<div class='col-lg-12 mb-4 py-3 rounded shadow'>
<h4 align='left'>Account&nbsp;Info</h4>
<hr align='left' width='70%' />";

// $userhtml .= "<div class='form-group'><label for='accountnumber'>Loan&nbsp;Account&nbsp;Number&#58;</label>
// <input type='text' class='form-control' id='accountnumber' name='accountnumber' placeholder='Loan Account Number' title='Input your accountnumber address' />
// </div>";

// $userhtml .= "<div align='right'>
// <input type='button' class='mt-2 btn btn-primary btn-sm mr-3' id='retrieveuser'
// name='retrieveuser' value='Retrieve Loan'
// title='Enter account number, Location and reference, then click retrieve to get account data' />
// </div>";



// $userhtml .= "<div class='form-group' style='display:none;'><label for='accountname'>Account&nbsp;Name&#58;</label>
// <input type='text' class='form-control' id='accountname' name='accountname'
// placeholder='Account Name' title='Enter account name address' />
// </div>";

$userhtml .= "<div class='row'>
  <div class='col-lg-6'>";

$userhtml .=
  "<div class='form-group'><label for='customerids'>Borrower&#58;</label>
<select id='customerids' name='customerids' class='custom-select' title='Select a borrower.' placeholder='Enter Borrower Name' autocomplete='off'>";

// $item1 = getLoanPersonalDetailIDS();
// $item2 = getLoanCompanyDetailIDS();
$item1 = getIndividualBorrowersByLocation($_SESSION["location"]);
$item2 = getGroupBorrower("%", $_SESSION["location"]);
$item3 = getCompanyBorrower($_SESSION["location"]);

if ($item1["result"] == "SUCCESS" && is_array($item1)) {
  for ($i = 0; $i < count($item1["data"]); $i++) {
    if ($item1["data"][$i]["bvn"] != "") {
      $userhtml .= "<option value='" . $item1["data"][$i]["bvn"] . " | " . $item1["data"][$i]["firstname"] . " " . $item1["data"][$i]["lastname"] . "'>" . $item1["data"][$i]["bvn"] . " | " . $item1["data"][$i]["firstname"] . " " . $item1["data"][$i]["lastname"] . "</option>";
    }
  }
}
if ($item2 && $item2["result"] == "SUCCESS" && is_array($item2["data"])) {
  for ($i = 0; $i < count($item2["data"]); $i++) {
    if ($item2["data"][$i]["groupname"] != "") {
      $userhtml .= "<option value='" . $item2["data"][$i]["groupname"] . "'>" . $item2["data"][$i]["groupname"] . "</option>";
    }
  }
}

if ($item3 && $item3["result"] == "SUCCESS" && is_array($item3["data"])) {
  for ($i = 0; $i < count($item3["data"]); $i++) {
    if ($item3["data"][$i]["businessname"] != "") {
      $userhtml .= "<option value='" . $item3["data"][$i]["registrationnumber"] . " | " . $item3["data"][$i]["businessname"] . "'>" . $item3["data"][$i]["registrationnumber"] . " | " . $item3["data"][$i]["businessname"] . "</option>";
    }
  }
}


$userhtml .= "</select></div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='loanproduct'>Select&nbsp;Loan&nbsp;Product&#58;</label>
<select id='loanproduct' name='loanproduct' class='custom-select'
title='Select user role.'>
<option value='' selected='selected'>
--Select&nbsp;Loan&nbsp;Product--&nbsp;</option>
<option value='MICRO-LOANS'>MICRO-LOANS</option>
<option value='HIRE PURCHASE'>HIRE PURCHASE</option>
<option value='MICRO-LEASES'>MICRO-LEASES</option>
<option value='STAFF LOANS'>STAFF LOANS</option>
<option value='SMALL/MEDIUM ENTERPRISES'>SMALL/MEDIUM ENTERPRISES</option>
</select>
</div>";
$userhtml .= "</div></div>";

$userhtml .= "<hr align='right' width='80%' />
<h4 align='left'>Loan&nbsp;Terms</h4>
<hr align='left' width='70%' />";
$userhtml .= "<div class='row'>
  <div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='amount'>Loan&nbsp;Principal&#58;</label>
<input type='text' class='form-control' id='amount' name='amount' placeholder='Principal Amount' title='Enter the principal amount.' autocomplete='off'/>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'>
<label for='day'>Loan&nbsp;Begin&nbsp;Date&#58;</label>
  <input type='date' id='begindate' name='begindate' class='form-control' value='" . date("Y-m-d") . "'/>
</div>
</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='interestmethod'>Interest&nbsp;Method&#58;</label>
<select id='interestmethod' name='interestmethod' class='custom-select' title=''>
<option value='' selected>--Select&nbsp;Interest&nbsp;Method--&nbsp;</option>";
$userhtml .= "<option value='No Interest' selected>No Interest</option>";
$userhtml .= "<option value='Flat Rate'>Flat Rate</option>";
$userhtml .= "<option value='One Off Interest'>One Off Interest</option>";
$userhtml .= "<option value='Interest Only'>Interest Only</option>";
$userhtml .= "<option value='Equal Installments (Reducing Balance)'>Equal Installments (Reducing Balance)</option>";
// $userhtml .= "<option value='Compound Interest'>Compound Interest</option>";
$userhtml .= "</select>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='interesttype'>Interest&nbsp;Type&#58;</label>
<select id='interesttype' name='interesttype' class='custom-select'
title='Select interest type.'>
<option value='' selected>None</option>
<option value='Percentage Based'>Percentage Based (%)</option>
<option value='Fixed Amount Per Cycle'>Fixed Amount Per Cycle</option>
<option value='One Off Amount'>One Off Amount</option>
</select>
</div>";

$userhtml .= "</div></div>";

$userhtml .= "<div class='row'>
  <div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='interestrate'>Interest&#58;</label>
<input type='text' class='form-control' id='interestrate' name='interestrate' value='0' placeholder='Interest (%)' title='Enter interest' autocomplete='off'/>
</div>";

$userhtml .= "<div class='form-group' style='margin-top:-16px;'>
<select id='interestperiod' name='interestperiod' class='custom-select'
title='Select period'>
<option value='' selected>--Select&nbsp;Interest&nbsp;Period--&nbsp;</option>
<option value='Daily'>Daily</option>
<option value='Weekly'>Weekly</option>
<option value='Every 2 Weeks'>Every 2 Weeks</option>
<option value='Monthly'>Monthly</option>
<option value='Every 2 Months'>Every 2 Months</option>
<option value='Quarterly'>Quarterly</option>
<option value='Every 4 Months'>Every 4 Months</option>
<option value='Semi-Annually'>Semi-Annually</option>
<option value='Annually'>Annually</option>
</select>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='loanduration'>Duration&#58;</label>
<input type='text' class='form-control' id='loanduration' name='loanduration' placeholder='Duration' title='Enter duration' autocomplete='off'/>
</div>";

$userhtml .= "<div class='form-group' style='margin-top:-16px;'>
<select id='durationfactor' name='durationfactor' class='custom-select' title='Select Loan Duration'>
<option value='' selected>--Select&nbsp;Loan&nbsp;Duration--&nbsp;</option>
<option value='Day'>Day</option>
<option value='Week'>Week</option>
<option value='Month'>Month</option>
<option value='Year'>Year</option>
</select>
</div>";

$userhtml .= "</div></div>";

$userhtml .= "<div class='row'>
  <div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='frequency'>Repayment&nbsp;Frequency&#58;</label>
<select id='frequency' name='frequency' class='custom-select' title='Select repayment frequency.'>
<option value='' selected>--Select&nbsp;Repayment&nbsp;Frequency--&nbsp;</option>
<option value='Daily'>Daily</option>
<option value='Weekly'>Weekly</option>
<option value='Every 2 Weeks'>Every 2 Weeks</option>
<option value='Monthly'>Monthly</option>
<option value='Every 2 Months'>Every 2 Months</option>
<option value='Quarterly'>Quarterly</option>
<option value='Every 4 Months'>Every 4 Months</option>
<option value='Semi-Annually'>Semi-Annually</option>
<option value='Annually'>Annually</option>
</select>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='totalrepayments'>Number&nbsp;Of&nbsp;Repayments&#58;</label>
<input type='text' class='form-control' id='totalrepayments' name='totalrepayments'placeholder='Number of Repayment' title='Enter number of repayments.' readonly/>
</div>";

$userhtml .= "</div>";

$userhtml .= "<div class='form-group' style='display:none;'><label for='location'>User&nbsp;Location&#58;</label>
<select id='location' name='location' class='custom-select' title='Select user location.'>
<option value='' selected disabled>--Select&nbsp;&nbsp;--&nbsp;</option>";

// $item = getLocationList();
$loptions = "";
$loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
// if ($item != null) {
// foreach($item as $key => $value){
// $loptions .= "<option> ".$value."</option>";			
// }
// }
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>
";

/*$userhtml .= "<tr>";
$userhtml .= "<td align='right'>Select Item:</td>";
$userhtml .= "<td>&nbsp</td>";
$userhtml .= "<td align='left' colspan='2'>";*/
$userhtml .= "<select id='item' name='item' style='width:250px;display:none;' title='Select item if applicable else select NOT APPLICABLE.'>";

//$item = getItemIDList($_SESSION["location"]);
$loptions = "";
//if($item == null){
//$loptions .= "<option selected>ITEMS NOT AVAILABLE</option>";						
//}else{
$loptions .= "<option selected>" . "NOT APPLICABLE" . "</option>";
//foreach($item as $key => $value){
//   $loptions .= "<option> ".$value."</option>";			
//}

//}		
$userhtml .= $loptions . "</select>";

$userhtml .= "<div class='col-lg-4'>";
$userhtml .= "<div class='form-group'><label for='loantype'>Type&nbsp;Of&nbsp;Facility&#58;</label>
<select id='loantype' name='loantype' class='custom-select' title='Select type of facility.'>
<option value='' selected>--Select&nbsp;Facility&nbsp;Type--&nbsp;
</option>
<option value='I-Instalment'>I-Instalment</option>
<option value='R-Revolving Credit'>R-Revolving Credit</option>
<option value='O-Open '>O-Open </option>
<option value='C-Credit Card'>C-Credit Card</option>
<option value='P-Personal Cash'>P-Personal Cash</option>
<option value='H-Home Loan'>H-Home Loan</option>
<option value='S-Short Term Insurance'>S-Short Term Insurance</option>
<option value='L-Long Term Insurance'>L-Long Term Insurance</option>
<option value='G-Garage Card'>G-Garage Card</option>
<option value='E-Single Credit Facility'>E-Single Credit Facility</option>
<option value='U-Utility'>U-Utility</option>
<option value='N-Pension Backed Lending'>N-Pension Backed Lending</option>
<option value='B-Building Loan'>B-Building Loan</option>
<option value='T-Student Loan'>T-Student Loan</option>
<option value='J-Revolving Unsecured Credit'>J-Revolving Unsecured Credit
</option>
<option value='D-Debt Recovery Account'>D-Debt Recovery Account</option>
<option value='F-Open Account Without Credit Limit'>F-Open Account Without
Credit
Limit</option>
<option value='V-Overdraft'>V-Overdraft</option>
<option value='MICRO-LOANS'>MICRO-LOANS</option>
<option value='HIRE PURCHASE'>HIRE PURCHASE</option>
<option value='MICRO-LEASES'>MICRO-LEASES</option>
<option value='STAFF LOANS'>STAFF LOANS</option>
</select>
</div>";
/*$userhtml .= "</td> ";
$userhtml .= "</tr>";*/
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='installmentamount'>Installment&nbsp;Amount&#58;</label>
<input type='text' class='form-control' id='installmentamount' name='installmentamount' placeholder='Installment Amount' title='Installment Amount' readonly/>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='lcurrency'><span class='compulsoryformfields text-danger'>*</span>Currency&#58;</label>
<input type='text' class='form-control' id='lcurrency' name='lcurrency' placeholder='Naira' title='Enter currency' value='NAIRA' readonly/>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='purpose'>Purpose&nbsp;Of&nbsp;Facility&#58;</label>
<select id='purpose' name='purpose' class='custom-select' title='Select purpose of facility.'>
<option value='' selected>
--Select&nbsp;Purpose&nbsp;Of&nbsp;Facility&nbsp;--&nbsp;</option>
<option value='AGRICULTURE'>AGRICULTURE</option>
<option value='CONSUMER/PERSONAL'>CONSUMER/PERSONAL</option>
<option value='COMMERCE'>COMMERCE</option>
<option value='MANUFACTURING'>MANUFACTURING</option>
<option value='REAL ESTATE/CONSTRUCTION'>REAL ESTATE/CONSTRUCTION</option>
<option value='COMMUNICATION'>COMMUNICATION</option>
<option value='HOSPITALITY'>HOSPITALITY</option>
<option value='MEDICAL'>MEDICAL</option>
<option value='EDUCATION'>EDUCATION</option>
<option value='OTHERS'>OTHERS</option>
</select>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='security'>Security&#58;</label>
<input type='text' class='form-control' id='security' name='security' placeholder='Security' title='Enter security for this facility' />
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";
$userhtml .= "<div class='form-group'><label for='previousaccount'>Previous&nbsp;Account&nbsp;Number&#58;</label>
<input type='text' class='form-control' id='previousaccount' name='previousaccount'
placeholder='Previous Account Number' title='Enter Previous Account Number' />
</div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-4'>";
$userhtml .= "<div class='form-group'><label for='previousbranch'>Previous&nbsp;Branch&#58;</label>
<input type='text' class='form-control' id='previousbranch' name='previousbranch'
placeholder='Previous Branch' title='Enter previous branch code.' />
</div>";
$userhtml .= "</div></div>";
$userhtml .= "<div class='row'><div class='col-12'><button id='calculatebtn' class='btn btn-primary'>Calculate</button></div></div>";

$userhtml .= "<hr align='right' width='80%' />
<h4 align='left'>Other&nbsp;Info</h4>
<hr align='left' width='80%' />";

/*$userhtml .= "<tr>"; 
$userhtml .= "<td align='right'>Account Number:</td>";
$userhtml .= "<td>&nbsp</td>";
$userhtml .= "<td align='left' colspan='2'>";
$userhtml .= "<input type='text' id='customeraccount' name='customeraccount' style='width:150px;' title='Enter customers savings or current account number to credit the customer.' /> ";
$userhtml .= "</td> ";
$userhtml .= "</tr>";*/
$loanfees = getLoanFees();
$userhtml .= "<div class='form-group row'>
          <div class='col-md-6'>
        <label for='loanfeename' class='col-form-label'>Loan&nbsp;Fee&nbsp;Name</label>
        <select name='loanfeename[]' id='loanfeename' class='custom-select' title='Loan fee'>
          <option value=''>--Select Loan Fee--</option>";
if (count($loanfees) > 0) {
  for ($i = 0; $i < count($loanfees); $i++) {
    $userhtml .= "<option value='" . $loanfees[$i]["feename"] . "'>" . $loanfees[$i]["feename"] . " | " . $loanfees[$i]["feemethod"] . "</option>";
  }
}
$userhtml .= "</select>
      </div>
      <div class='col-md-6'>
        <label for='loanfeepercent' class='col-form-label'>Loan&nbsp;Fee</label>
        <input type='text' class='form-control' name='loanfeepercent[]' id='loanfeepercent' placeholder='Enter fee' title='Loan fee' autocomplete='off'/>
      </div>
      <div class='col-md-6'>
      <label for='loanfeename' class='col-form-label'>Loan&nbsp;Fee&nbsp;Name 2</label>
      <select name='loanfeename[]' id='loanfeename2' class='custom-select' title='Loan fee'>
        <option value=''>--Select Loan Fee--</option>";
if (count($loanfees) > 0) {
  for ($i = 0; $i < count($loanfees); $i++) {
    $userhtml .= "<option value='" . $loanfees[$i]["feename"] . "'>" . $loanfees[$i]["feename"] . " | " . $loanfees[$i]["feemethod"] . "</option>";
  }
}
$userhtml .= "</select>
    </div>
    <div class='col-md-6'>
      <label for='loanfeepercent' class='col-form-label'>Loan&nbsp;Fee 2</label>
      <input type='text' class='form-control' name='loanfeepercent[]' id='loanfeepercent2' placeholder='Enter fee' title='Loan fee' autocomplete='off'/>
    </div>
    <div class='col-md-6'>
    <label for='loanfeename' class='col-form-label'>Loan&nbsp;Fee&nbsp;Name 3</label>
    <select name='loanfeename[]' id='loanfeename3' class='custom-select' title='Loan fee'>
      <option value=''>--Select Loan Fee--</option>";
if (count($loanfees) > 0) {
  for ($i = 0; $i < count($loanfees); $i++) {
    $userhtml .= "<option value='" . $loanfees[$i]["feename"] . "'>" . $loanfees[$i]["feename"] . " | " . $loanfees[$i]["feemethod"] . "</option>";
  }
}
$userhtml .= "</select>
  </div>
  <div class='col-md-6'>
    <label for='loanfeepercent' class='col-form-label'>Loan&nbsp;Fee 3</label>
    <input type='text' class='form-control' name='loanfeepercent[]' id='loanfeepercent3' placeholder='Enter fee' title='Loan fee' autocomplete='off'/>
  </div>
  <div class='col-md-6'>
  <label for='loanfeename' class='col-form-label'>Loan&nbsp;Fee&nbsp;Name 4</label>
  <select name='loanfeename[]' id='loanfeename4' class='custom-select' title='Loan fee'>
    <option value=''>--Select Loan Fee--</option>";
if (count($loanfees) > 0) {
  for ($i = 0; $i < count($loanfees); $i++) {
    $userhtml .= "<option value='" . $loanfees[$i]["feename"] . "'>" . $loanfees[$i]["feename"] . " | " . $loanfees[$i]["feemethod"] . "</option>";
  }
}
$userhtml .= "</select>
</div>
<div class='col-md-6'>
  <label for='loanfeepercent' class='col-form-label'>Loan&nbsp;Fee 4</label>
  <input type='text' class='form-control' name='loanfeepercent[]' id='loanfeepercent4' placeholder='Enter fee' title='Loan fee' autocomplete='off'/>
</div>
<div class='col-md-6'>
<label for='loanfeename' class='col-form-label'>Loan&nbsp;Fee&nbsp;Name 5</label>
<select name='loanfeename[]' id='loanfeename5' class='custom-select' title='Loan fee'>
  <option value=''>--Select Loan Fee--</option>";
if (count($loanfees) > 0) {
  for ($i = 0; $i < count($loanfees); $i++) {
    $userhtml .= "<option value='" . $loanfees[$i]["feename"] . "'>" . $loanfees[$i]["feename"] . " | " . $loanfees[$i]["feemethod"] . "</option>";
  }
}
$userhtml .= "</select>
</div>
<div class='col-md-6'>
<label for='loanfeepercent' class='col-form-label'>Loan&nbsp;Fee 6</label>
<input type='text' class='form-control' name='loanfeepercent[]' id='loanfeepercent5' placeholder='Enter fee' title='Loan fee' autocomplete='off'/>
</div>
<div class='col-md-6'>
<label for='loanfeename' class='col-form-label'>Loan&nbsp;Fee&nbsp;Name 6</label>
<select name='loanfeename[]' id='loanfeename6' class='custom-select' title='Loan fee'>
  <option value=''>--Select Loan Fee--</option>";
if (count($loanfees) > 0) {
  for ($i = 0; $i < count($loanfees); $i++) {
    $userhtml .= "<option value='" . $loanfees[$i]["feename"] . "'>" . $loanfees[$i]["feename"] . " | " . $loanfees[$i]["feemethod"] . "</option>";
  }
}
$userhtml .= "</select>
</div>
<div class='col-md-6'>
<label for='loanfeepercent' class='col-form-label'>Loan&nbsp;Fee 6</label>
<input type='text' class='form-control' name='loanfeepercent[]' id='loanfeepercent6' placeholder='Enter fee' title='Loan fee' autocomplete='off'/>
</div>
        </div>";

$userhtml .= "<div class='row'><div class='col-lg-6'><div class='form-group'>
<label for='customeraccount' style='font-size: 14px;' class='form-label'>Do you want to link this loan to the customers savings or current account?&#58;</label>
<select id='customeraccount' name='customeraccount' class='custom-select' title='Yes or No'>
<option value='YES'>YES</option>
<option value='NO'>NO</option>
</select>
</div></div>";

$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='loanofficer'>Loan&nbsp;Officer&#58;</label>
<select id='loanofficer' name='loanofficer' class='custom-select'
title='Select loan Officer.'>";
$users = getUsers();
if ($users['status'] = true) {
  foreach ($users['data'] as $user) {
    $username = $user['username'];
    $name = $user['firstname'] . " " . $user["lastname"];
    if ($name == $_SESSION["firstname"] . " " . $_SESSION["lastname"]) {
      $userhtml .= "<option value='$name' selected>$name</option>";
    } else {
      $userhtml .= "<option value='$name'>$name</option>";
    }
  }
}
$userhtml .= "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";
$userhtml .= "<div class='row mb-2' id='connnectaccountcontainer'>
                <div class='col-lg-6'>
                    <label for='customeraccountnumber' class='col-form-label'>Customer&nbsp;Account&nbsp;Number</label>
                    <input type='text' class='form-control' name='customeraccountnumber' id='customeraccountnumber' placeholder='Account Number' title='Enter Account Number to be Linked' />
                </div>
                <div class='col-lg-6'>
                    <label for='customeraccountname' class='col-form-label'>Customer&nbsp;Account&nbsp;Name</label>
                    <input type='text' class='form-control' name='customeraccountname' id='customeraccountname' placeholder='Account Number' readOnly/>
                </div>
              </div>";
$userhtml .= "<div class='row'>
  <div class='col-lg-6'>";

$info = getOrganisationInfo();
$userhtml .= "<div class='form-group'><label for='glcashaccount'>GL&nbsp;Cash&nbsp;Account&#58;</label>
<select id='glcashaccount' name='glcashaccount' class='custom-select'
title='Select GL cash account to credit.'>
<option value='' selected>--Select&nbsp;GL Cash&nbsp;Account--&nbsp;
</option>";

$item = getGLCashAccounts();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>NOT AVAILABLE</option>";
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($info["default_cashaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $loptions .= "<option selected> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . "</option>";
    } else {

      $loptions .= "<option> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='glloanaccount'>GL&nbsp;Loan&nbsp;Account&#58;</label>
<select id='glloanaccount' name='glloanaccount' class='custom-select'
title='Select GL loan account to credit.'>
<option value='' selected>--Select&nbsp;GL Loan&nbsp;Account--&nbsp;
</option>";

$item = getGLRecievableAccounts();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>NOT AVAILABLE</option>";
} else {
  for ($i = 0; $i < count($item); $i++) {
    if ($info["default_glloanaccount"] == $item[$i]['accountnumber'] . " | " . $item[$i]['description']) {
      $loptions .= "<option selected> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . "</option>";
    } else {

      $loptions .= "<option> " . $item[$i]['accountnumber'] . " | " . $item[$i]['description']  . "</option>";
    }
  }
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";

/*$userhtml .= "<tr>"; 
$userhtml .= "<td align='right'>Reference No.:</td>";
$userhtml .= "<td>&nbsp</td>";
$userhtml .= "<td align='left' colspan='2'>";
$userhtml .= "<input type='text' id='reference' name='reference' style='width:150px;' title='Enter reference number for this transaction.' /> ";
$userhtml .= "</td> ";
$userhtml .= "</tr>";*/

$userhtml .= "</div>";

// $users = getUserProfiles("Loan Officer");
// $loptions = "";
// if ($users != null) {
//     foreach ($users as $key => $value) {
//     $loptions .= "<option value='" . $value["username"] . "'> " . $value["firstname"] . " " . $value["lastname"] . "</option>";
//   }
// }
// $userhtml .= "<div class='col-lg-6'>";

// $userhtml .= "<div class='form-group'><label for='authorisingofficer'>Authorising&nbsp;Officer&#58;</label>
// <select id='authorisingofficer' name='authorisingofficer' class='custom-select'
// title='Select loan Officer.'>
// <option value='' selected>--Select&nbsp;Loan&nbsp;Officer--&nbsp;
// </option>";

// $users = getUserProfiles("Operations");
// $loptions = "";
// if ($users == null) {
//   $loptions .= "<option selected>USERS NOT AVAILABLE</option>";
// } else {
//   foreach ($users as $key => $value) {
//     $loptions .= "<option value='" . $value["username"] . "'> " . $value["firstname"] . " " . $value["lastname"] . "</option>";
//   }
// }
// $userhtml .= $loptions . "</select>";
// $userhtml .= "</div></div>";

$userhtml .= "</div>";

$userhtml .= "<div class='form-group'><label for='description'>Description&#58;</label>
<textarea type='text' class='form-control' id='description' name='description'
placeholder='Description' title='Enter description' rows='3'></textarea>
</div>";

$userhtml .= "<hr/>
<h5 align='left' style='color:#003;'>Approve Transaction</h5>";

$userhtml .= "<div class='row mx-auto'>
<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'>
            <label for='approvetransaction'>Approve Transaction&#58;</label>
            <input type='password' id='approvetransaction' class='form-control' name='approvetransaction' placeholder='Authorising Officer Password' title='Enter Supervisor's password to approve transaction above cashier limit' autocomplete='off' />
            </div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6 mt-lg-4'>
<div class='checkbox switcher mt-lg-2'>
<label for='approvelater' class='my-1'>
<input type='checkbox' id='approvelater' value='approvelater'>
<span><small></small></span>
Send for Approval
</label>
</div></div></div>";

$userhtml .= "<div class='d-flex justify-content-center w-100'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' disabled/>

</div>";

$userhtml .= "</div></form>";

//second table
$userhtml .= "<div>
<table id='savingstable2' name='savingstable2'>
<tr>
<td align='center' valign='bottom' style='width:100%'></td>
</tr>
<tr>
<td align='left' valign='bottom' style='width:100%;padding-bottom:20px'>
</td>
</tr>
</table>
</div>";


$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
$userhtml .= "</div>
</div>
</div>
</div></div>";
echo $userhtml;
