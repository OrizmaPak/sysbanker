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
<h3 align='center' style='color:#003;'>LOANS/OD/SALES FORM</h3>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

$userhtml .= "<h5 align='left' style='color:#003;'>Account Info</h5>
<hr width='90%' align='left' />";

$userhtml .= "<div class='form-group'><label for='accountnumber'>Loan/OD/Sales Account Number&#58;</label>
<input type='text' id='accountnumber' name='accountnumber' class='form-control'
title='Enter account number' placeholder='Account Number' />
</div>

<div align='right'>
<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='Enter account number, Location and reference, then click retrieve to get account data' />
</div>";
$userhtml .="<div class='row'>";
$userhtml .="<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='accountname'>Account Name&#58;</label>
<input type='text' id='accountname' class='form-control' name='accountname' placeholder='Account Name' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='customerids'>Customer IDs:</label>
<select id='customerids' name='customerids' class='custom-select' title='Select a customer Id.'>";

$item1 = getLoanPersonalDetailIDS();
$item2 = getLoanCompanyDetailIDS();
$loptions = "";	
if($item1 == null && $item2 == null){
$loptions .= "<option selected>No Existing Customer ID</option>";						
}else if($item1){			
foreach($item1 as $key => $value){
$loptions .= "<option> ".$value."</option>";			
}

}
if($item2){			
foreach($item2 as $key => $value){
$loptions .= "<option> ".$value."</option>";			
}

}		
$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml.="<div class='form-group'><label for='day'>Date Of Opening Account&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "" )), date("Y")); $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .="<div class='col-sm-4'>
<select select name='month' id='month' class='custom-select'>" ; 
$loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .="<div class='col-sm-4'>
<select select name='year' id='year' class='custom-select'>" ; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='location'>Location:</label>
<select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";	
if($item == null){
$loptions .= "<option selected>HEADOFFICE</option>";						
}else{
  foreach($item as $key => $value){
  if($value == $_SESSION["location"]) {
    $loptions .= "<option selected>".$_SESSION["location"]."</option>";
  }else {
    $loptions .= "<option> ".$value."</option>";			
  }
}

}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";

$userhtml .= "</div></div>";
$userhtml .= "<hr width='90%' align='right' />
<h5 align='left' style='color:#003;'>Loan Info</h5>
<hr width='90%' align='left' />"; 

$userhtml .= "<div class='form-group'><label for='item'>Select Item:</label>
<select id='item' name='item' class='custom-select' title='Select item if applicable else select NOT APPLICABLE.'>";

$item = getItemIDList($_SESSION["location"]);
$loptions = "";	
if($item == null){
$loptions .= "<option selected>ITEMS NOT AVAILABLE</option>";						
}else{
$loptions .= "<option selected>"."NOT APPLICABLE"."</option>";
foreach($item as $key => $value){
$loptions .= "<option> ".$value."</option>";			
}

}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "<div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='amount'>Amount&#58;</label>
<input type='text' id='amount' class='form-control' name='amount' placeholder='Amount' title='Enter the amount approved.'/>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml.="<div class='form-group'><label for='day'>Maturity Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day1' id='day1' class='custom-select'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= cal_days_in_month(CAL_GREGORIAN, date("m", strtotime($entrydate . "" )), date("Y")); $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .="<div class='col-sm-4'>
<select select name='month1' id='month1' class='custom-select'>" ; 
$loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .="<div class='col-sm-4'>
<select select name='year1' id='year1' class='custom-select'>" ; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='loanownership'>Ownership Type&#58;</label>
<select id='loanownership' name='loanownership' class='custom-select' title='Select the type of loan ownership.'>
<option disabled selected='selected'>--Select&nbsp;Ownership Type--</option>
<option value='Sole (Only One Person)'>Sole (Only one person)</option>
<option value='Joint (More than one person)'>Joint (More than one person)</option>
<option value='Company'>Company</option>
</select>
</div>";    
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='participants'>Quantity&#58;</label>
<input type='text' id='participants' class='form-control' name='participants' title='Enter quantity of item.' placeholder='Quantity' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='loantype'>Type Of Facility&#58;</label>
<select id='loantype' class='custom-select' name='loantype' title='Select type of facility.'>
<option disabled selected='selected'>--Select&nbsp;Type Of Facility--</option>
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

$userhtml .= "<div class='form-group'><label for='loanduration'>Duration&#58;</label>
<input type='text' id='loanduration' class='form-control' name='loanduration' placeholder='Duration' title='Enter duration.'/>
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
<option disabled selected='selected'>--Select&nbsp;Repayment Frequency--</option>
<option value='Daily'>Daily</option>
<option value='Weekly'>Weekly</option>
<option value='Fortnightly'>Fortnightly</option>
<option value='Monthly'>Monthly</option>
<option value='Quarterly'>Quarterly</option>
<option value='Bi-Annually'>Bi-Annually</option>
<option value='Annually'>Annually</option>
</select>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='lcurrency'>Currency&#58;</label>
<input type='text' id='lcurrency' class='form-control' name='lcurrency' placeholder='Currency' title='Enter currency, eg, NAIRA.' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='category'>Category&#58;</label>
<select id='category' class='custom-select' name='category' title='Select category of facility.'>
<option disabled selected='selected'>--Select&nbsp;Category--</option>
<option value='MICRO-LOANS'>MICRO-LOANS</option>
<option value='HIRE PURCHASE'>HIRE PURCHASE</option>
<option value='MICRO-LEASES'>MICRO-LEASES</option>
<option value='STAFF LOANS'>STAFF LOANS</option>
<option value='SMALL/MEDIUM ENTERPRISES'>SMALL/MEDIUM ENTERPRISES</option>
</select>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='purpose'>Purpose Of Facility&#58;</label>
<select id='purpose' class='custom-select' name='purpose' title='Select purpose of facility.'>
<option disabled selected='selected'>--Select&nbsp;Purpose Of Facility--</option>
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
<input type='text' id='security' class='form-control' name='security' title='Enter security info.' placeholder='Security' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='previousbranch'>Previous Branch&#58;</label>
<input type='text' id='previousbranch' class='form-control' name='previousbranch' title='Enter previous branch code.' placeholder='Previous Branch' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='previousaccount'>Previous Account Number&#58;</label>
<input type='text' id='previousaccount' class='form-control' name='previousaccount' title='Enter previous account number.' placeholder='Previous Account Number' />
</div>";
$userhtml .= "</div>";
$userhtml .= "</div>";

$userhtml .= "<hr width='90%' align='right' />
<h5 align='left' style='color:#003;'>Customers Savings/Current Info</h5>
<hr width='90%' align='left' />"; 

$userhtml .= "<div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='customeraccount'>Account Number&#58;</label>
<input type='text' id='customeraccount' class='form-control' name='customeraccount' title='Enter customers savings or current account number to credit the customer.' placeholder='Account Number' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='glaccount'>GL Account&#58;</label>
<input type='text' id='glaccount' class='form-control' name='glaccount' placeholder='GL Account' title='Enter gl account number for loans or OD.' />
</div>";
$userhtml .= "</div>";
$userhtml .= "</div>";

$userhtml .= "<hr width='90%' align='right' />
<h5 align='left' style='color:#003;'>Other Info</h5>
<hr width='90%' align='left' />"; 

$userhtml .= "<div class='row'>
<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='reference'>Reference No.&#58;</label>
<input type='text' id='reference' class='form-control' name='reference' placeholder='Reference No.' title='Enter reference number for this transaction.'/>
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";

$userhtml .= "<div class='form-group'><label for='interestrate'>Interest Rate&#58;</label>
<input type='text' id='interestrate' class='form-control' name='interestrate' placeholder='Interest Rate' title='Enter interest rate for the facility.' />
</div>";
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='loanofficer'>Select Loan Officer</label>
<select id='loanofficer' name='loanofficer' class='custom-select' title='Select the Loan officer.'>";

$users =getUserList();
$loptions = "";	
if($users == null){
$loptions .= "<option selected>USERS NOT AVAILABLE</option>";						
}else{			
foreach($users as $key => $value){
$loptions .= "<option> ".$value."</option>";			
}

}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";	
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6'>";
$userhtml .= "<div class='form-group'><label for='authorisation'>Select Authorizing Officer</label>
<select id='authorisation' name='authorisation' class='custom-select' title='Select the authorisating officer.'>";

$users2 =getUserList();
$loptions = "";	
if($users == null){
$loptions .= "<option selected>USERS NOT AVAILABLE</option>";						
}else{			
foreach($users as $key => $value){
$loptions .= "<option> ".$value."</option>";			
}

}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";
$userhtml .= "</div></div>";

$userhtml .= "<div class='form-group'><label for='description'>Other Descriptions&#58;</label>
<input type='text' id='description' class='form-control' name='description' placeholder='Other Descriptions' />
</div>";

$userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>"; 

$userhtml .= "</div></div>";

//second table
$userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>"; 
$userhtml .= "<tr ><td align='center' valign='bottom' style='width:395px;'>&nbsp</td></tr>";
$userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
$userhtml .= "&nbsp</td></tr>";
$userhtml .= "</table>";
$userhtml.="</div></div></div></div>";


$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
