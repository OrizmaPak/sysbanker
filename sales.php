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
$userhtml = $userhtml .
"<div class='container-fluid'>
<h4 align='center'>SALES FORM</h4>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12'>";

$userhtml .= "<h5 align='left'>Account Info</h5>
<hr width='90%' align='left' />";
$userhtml .= "<form id='salesform'>";
$userhtml .= "<div class='form-group'><label for='accountnumber'>Sale Account Number <small class='text-muted'>(if blank, the system will generate a unique Account number for you)</small>&#58;</label>
<input type='text' id='accountnumber' name='accountnumber' class='form-control'
title='Enter account number' placeholder='Account Number' />
</div><div align='right'>
<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='Enter account number, Location and reference, then click retrieve to get account data' />
</div>";
$userhtml .= "<div class='row'>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='accountname'>Sale Account Name&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' placeholder='Account Name' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='customerids'>Customer IDs:</label>
<select id='customerids' name='customerids' class='custom-select' title='Select a customer Id.'>";

$item1 = getLoanPersonalDetailIDS();
$item2 = getLoanCompanyDetailIDS();
$loptions = "";

$loptions .= "<option value=''>--SELECT CUSTOMER ID--</option>";
if ($item1 == null && $item2 == null) {
  $loptions .= "<option selected>No Existing Customer ID</option>";
} else if ($item1) {
  foreach ($item1 as $key => $value) {
    $loptions .= "<option value='" . explode("|", $value)[0] . "'> " . $value . "</option>";
  }
}
if ($item2) {
  foreach ($item2 as $key => $value) {
    $loptions .= "<option value='" . explode("|", $value)[0] . "'> " . $value . "</option>";
  }
}
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='day'>Opening Date&#58;</label>
<input type='date' id='openingdate' name='openingdate' class='form-control' value='" . date("Y-m-d") . "' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='location'>Location:</label>
<select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>HEADOFFICE</option>";
} else {
  $loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
  foreach ($item as $key => $value) {
    if ($value != $_SESSION["location"]) {
      $loptions .= "<option> " . $value . "</option>";
    }
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";

$userhtml .= "</div></div>";
$userhtml .= "<h5 align='left'>Sales Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'><div class='form-group col-md-4'><label for='item'>Select Item:</label>
<select id='item' name='item' class='custom-select' title='Select item if applicable else select NOT APPLICABLE.'>";

// $item = getItemIDList($_SESSION["location"]);
$item = getInventory();
$loptions = "";
$loptions .= "<option value='' selected>--SELECT SALES ITEM--</option>";
if ($item == null) {
  // $loptions .= "<option selected>ITEMS NOT AVAILABLE</option>";
} else {
  foreach ($item as $key => $value) {
    $loptions .= "<option value='" . $value["itemid"] . "'> " . strtoupper($value["itemdescription"]) . "</option>";
  }
}

$userhtml .= $loptions . "</select>
<small id='verifyitem' class='px-2 hide'>
  <span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;getting price and stock quantity...
  </small>";
$userhtml .= "</div>
<div class='form-group col-md-4'><label for='item'>Unit&nbsp;Price</label>
<input class='form-control' id='unitprice' readonly/>
</div>
<div class='form-group col-md-4'><label for='item'>Remaining&nbsp;Quantity</label>
<input class='form-control' id='remainingqty' readonly/>
</div>
</div>";

$userhtml .= "<div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='amount'>Amount&#58;</label>
<input type='number' min='1' id='amount' class='form-control' name='amount' placeholder='Amount' title='Enter the amount approved.'/>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='interestrate'>Interest Rate&#58;</label>
<input type='text' id='interestrate' class='form-control' name='interestrate' placeholder='Interest Rate' title='Enter interest rate for the facility.' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='quantity'>Quantity&#58;</label>
<input type='number' min='1' id='quantity' class='form-control' name='quantity' title='Enter quantity of item.' placeholder='Quantity' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'>
<label for='loanduration'>Duration&#58;</label>
  <div class='row px-3'>
    <input type='number' min='1' id='loanduration' class='form-control col-7' name='loanduration' placeholder='Duration' title='Enter duration.'/>
    <select type='text' id='durationfactor' class='custom-select col-5' name='durationfactor'>
    <option value='DAY'>DAY(S)</option>
    <option value='WEEK'>WEEK(S)</option>
    <option value='MONTH'>MONTH(S)</option>
    <option value='YEAR' selected>YEAR(S)</option>
    </select>
  </div>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='instalmentamount'>Instalment Amount&#58;</label>
<input type='text' id='instalmentamount' class='form-control' name='instalmentamount' placeholder='Instalment Amount' title='Enter instalment amount.'/>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='frequency'>Repayment Frequency&#58;</label>
<select id='frequency' class='custom-select' name='frequency' title='Select repayment frequency.'>
<option value='Daily'>Daily</option>
<option value='Weekly'>Weekly</option>
<option value='Monthly' selected>Monthly</option>
<option value='Quarterly'>Quarterly</option>
<option value='Bi-Annually'>Bi-Annually</option>
<option value='Annually'>Annually</option>
</select>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='lcurrency'>Currency&#58;</label>
<select type='text' id='lcurrency' class='custom-select' name='lcurrency' placeholder='Currency' title='Enter currency, eg, NAIRA.'>
<option value='NAIRA' selected>NAIRA</option>
<option value='DOLLAR'>DOLLAR</option>
<option value='EUROS'>EUROS</option>
<option value='POUNDS'>POUNDS</option>
</select>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='maturitydate'>Maturity Date&#58;</label>
<input type='date' id='maturitydate' name='maturitydate' class='form-control'/>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6 hide'>";
$userhtml .= "<div class='form-group'><label for='category'>Category&#58;</label>
<select id='category' class='custom-select' name='category' title='Select category of facility.'>
<option value='' selected>--Select&nbsp;Category--</option>
<option value='MICRO-LOANS'>MICRO-LOANS</option>
<option value='HIRE PURCHASE'>HIRE PURCHASE</option>
<option value='MICRO-LEASES'>MICRO-LEASES</option>
<option value='STAFF LOANS'>STAFF LOANS</option>
<option value='SMALL/MEDIUM ENTERPRISES'>SMALL/MEDIUM ENTERPRISES</option>
</select>
</div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='loantype'>Type Of Facility&#58;</label>
<select id='loantype' class='custom-select' name='loantype' title='Select type of facility.'>
<option value='-'>--Select&nbsp;Type Of Facility--</option>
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
<option value='J-Revolving Unsecured Credit'>J-Revolving Unsecured Credit</option>
<option value='D-Debt Recovery Account'>D-Debt Recovery Account</option>
<option value='F-Open Account Without Credit Limit'>F-Open Account Without Credit Limit</option>
<option value='V-Overdraft'>V-Overdraft</option>
<option value='MICRO-LOANS'>MICRO-LOANS</option>
<option value='HIRE PURCHASE'>HIRE PURCHASE</option>
<option value='MICRO-LEASES'>MICRO-LEASES</option>
<option value='STAFF LOANS'>STAFF LOANS</option>
</select>
</div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='loanownership'>Ownership Type&#58;</label>
<select id='loanownership' name='loanownership' class='custom-select' title='Select the type of loan ownership.'>
<option value='Sole (Only One Person)' selected>Sole (Only one person)</option>
<option value='Joint (More than one person)'>Joint (More than one person)</option>
<option value='Company'>Company</option>
</select>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='purpose'>Purpose Of Facility&#58;</label>
<select id='purpose' class='custom-select' name='purpose' title='Select purpose of facility.'>
<option value='-'>--Select&nbsp;Purpose Of Facility--</option>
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
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='security'>Security&#58;</label>
<select type='text' id='security' class='custom-select' name='security' title='Enter security info.' placeholder='Security'>
  <option value='SALARY' selected>SALARY</option>
  <option value='CONTRIBUTION'>CONTRIBUTION</option>
</select>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6 hide'>";
$userhtml .= "<div class='form-group'><label for='previousbranch'>Previous Branch&#58;</label>
<input type='text' id='previousbranch' class='form-control' name='previousbranch' title='Enter previous branch code.' placeholder='Previous Branch' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6 hide'>";
$userhtml .= "<div class='form-group'><label for='previousaccount'>Previous Account Number&#58;</label>
<input type='text' id='previousaccount' class='form-control' name='previousaccount' title='Enter previous account number.' placeholder='Previous Account Number' />
</div>";
$userhtml .= "</div>";
$userhtml .= "</div>";

$userhtml .= "<h5 align='left'>Customers Savings/Current Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='customeraccount'>Account Number&#58;</label>
<input type='text' id='customeraccount' class='form-control' name='customeraccount' title='Enter customers savings or current account number to credit the customer.' placeholder='Account Number' />
<small id='confirmcustomeraccount' class='px-2 hide'>
  <span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying...
  </small>
  <small class='hide' id='customeraccountname'></small>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='glloanaccount'>GL&nbsp;Loan&nbsp;Account&#58;</label>
<select id='glaccount' class='custom-select' name='glaccount' placeholder='GL Account' title='Enter gl account number for loans or OD.'>";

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
$userhtml .= "</div>";
$userhtml .= "</div>";

$userhtml .= "<h5 align='left'>Other Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='row'>
<div class='col-lg-12'>";
$userhtml .= "<div class='form-group'><label for='reference'>Reference No.&#58;</label>
<input type='text' id='reference' class='form-control' name='reference' placeholder='Reference No.' title='Enter reference number for this transaction.'/>
</div>";
$userhtml .= "</div>";
// $userhtml .= "<div class='col-lg-6'>";

// $userhtml .= "<div class='form-group'><label for='interestrate'>Interest Rate&#58;</label>
// <input type='text' id='interestrate' class='form-control' name='interestrate' placeholder='Interest Rate' title='Enter interest rate for the facility.' />
// </div>";
// $userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='loanofficer'>Select Sales Officer</label>
<select id='loanofficer' name='loanofficer' class='custom-select' title='Select the Loan officer.'>";
$users = getUsers();
if ($users['status'] = true) {
  foreach ($users['data'] as $user) {
    $username = $user['username'];
    $name = $user['lastname'] . " " . $user["firstname"];
    if ($name == $_SESSION['lastname'] . " " . $_SESSION["firstname"]) {
      $userhtml .= "<option value='$name' selected>$name</option>";
		} else {
      $userhtml .= "<option value='$name'>$name</option>";
    }
	}
}
// $users = getUserList();
// $loptions = "";
// if ($users == null) {
//   $loptions .= "<option selected>USERS NOT AVAILABLE</option>";
// } else {
//   foreach ($users as $key => $value) {
//     $loptions .= "<option> " . $value . "</option>";
//   }
// }

$userhtml .= "</select>";
$userhtml .= "</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='authorisation'>Select Authorizing Officer</label>
<select id='authorisation' name='authorisation' class='custom-select' title='Select the authorisating officer.'>";

if ($users['status'] = true) {
  foreach ($users['data'] as $user) {
    $username = $user['username'];
    $name = $user['lastname'] . " " . $user["firstname"];
    if ($name == $_SESSION['lastname'] . " " . $_SESSION["firstname"]) {
      $userhtml .= "<option value='$name' selected>$name</option>";
		} else {
      $userhtml .= "<option value='$name'>$name</option>";
    }
	}
}

$userhtml .=  "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='form-group'><label for='description'>Other Descriptions&#58;</label>
<input type='text' id='description' class='form-control' name='description' placeholder='Other Descriptions' />
</div>";

$userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm w-25 btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm w-25 btn-primary'
title='click to save the data.' />

</div>";

$userhtml .= "</div></form></div>";

//second table
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>";
$userhtml .= "<tr ><td align='center' valign='bottom' style='width:395px;'>&nbsp</td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp</td></tr>";
$userhtml .= "</table>";
$userhtml .= "</div></div></div></div>";


$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
