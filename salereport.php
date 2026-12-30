<?php
session_start();
require_once 'scripts/FunctionsPage.php';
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
$userhtml = $userhtml . "<div class='container-fluid'>
<h4 align='center' style='color:#003;'>SALES REPORT</h4>
<div class='row shadow p-3 mb-3 rounded bg-info text-white'>

<div class='col-lg-12'>";

$userhtml .=
"<div class='row'>
<div class='col-lg-4'>";
$userhtml .= "<div class='form-group'><label for='officer'>Select Loan Officer&#58;</label>
<select id='officer' name='officer' class='custom-select' title='Select item if applicable else select NOT APPLICABLE.'>";

$officers = getLoanOfficers();
$loptions = "<option value='ALL' selected>ALL</option>";
if($officers == null){
$loptions .= "<option selected>ITEMS NOT AVAILABLE</option>";						
}else{			
foreach($officers as $key => $value){
$loptions .= "<option> ".$value."</option>";			
}

}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>"; 
$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-6 hide'>";

$userhtml .= "<div class='form-group'><label for='filter'>Account Number&#58;</label>
<input type='text' id='filter' class='form-control' name='filter' title='Enter aaccount number, leave blank for all.' placeholder='Account Number' />
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='performancestatus'>Performance Status&#58;</label>
<select id='performancestatus' class='custom-select' name='performancestatus' title='Select performance status.'>
<option disabled selected='selected'>--Select&nbsp;Performance Status--</option>
<option value='ALL' selected>ALL</option>
<option value='PERFORMING'>PERFORMING</option>
<option value='PASS AND WATCH'>PASS AND WATCH</option>
<option value='SUB-STANDARD'>SUB-STANDARD</option>
<option value='DOUBTFUL'>DOUBTFUL</option>
<option value='LOST'>LOST</option>
</select>
</div>";

$userhtml .= "</div>";
$userhtml .= "<div class='col-lg-4'>";

$userhtml .= "<div class='form-group'><label for='purpose'>Sector/Purpose&#58;</label>
<select id='purpose' class='custom-select' name='purpose' title='Select sector or purpose of facility.'>
<option disabled selected='selected'>--Select&nbsp;Sector/Purpose--</option>
<option value='ALL' selected>ALL</option>
<option value='AGRICULTURE'>AGRICULTURE</option>
<option value='CONSUMER/PERSONAL'>CONSUMER/PERSONAL</option>
<option value='COMMERCE'>COMMERCE</option>
<option value='MANUFACTURING'>MANUFACTURING</option>
<option value='REAL ESTATE/CONSTRUCTION'>REAL ESTATE/CONSTRUCTION</option>
<option value='COMMUNICATION'>COMMUNICATION</option>
<option value='HOSPITALITY'>HOSPITALITY</option>
<option value='MEDICAL'>MEDICAL</option>
<option value='EDUCATION'>EDUCATION</option>
<option value='OTHERS'>OTHERS</option>";
$userhtml .= "</select>
</div>";

$userhtml .= "</div></div>";
$userhtml .="<div class='row'>

<div class='col-sm-6'>
<div class='form-group'><label for='day'>End Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select' >";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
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
$userhtml.="</div></div></div>" ; 

$userhtml.="<div class='col-sm-6'>
<div class='form-group'>
<label for='day1'>End Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-sm-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day1' id='day1' class='custom-select' >";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
  $loptions .= "<option>" . $i . "</option>"; 
} 
$userhtml.=$loptions . "</select>" ; $userhtml .="</div>" ; 
$userhtml .="<div class='col-sm-4'>
<select select name='month1' id='month1' class='custom-select' >" ; 
$loptions="" ; 
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ; 
$userhtml .="<div class='col-sm-4'>
<select select name='year1' id='year1' class='custom-select' >" ; 
$loptions="" ; 
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
}
$userhtml .=$loptions . "</select>" ; 
$userhtml .="</div>" ; 
$userhtml.="</div></div></div></div>" ; 

$userhtml .= "</div>";

$userhtml .= "<div class='col-12 d-flex justify-content-center'>
<button id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary' title='click to view customers transaction report.'>View</button>
<button onclick='window.print();' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary' title='click to print report'>Print&nbsp;<i class='fa fa-print'></i></button>
<button onclick='exportExcel(\"#resultdiv\", \"salereport\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary' title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>

</div>"; 
$userhtml .= "</div>";
$userhtml .= "<div id='resultdiv' name='resultdiv'>";
$userhtml .= "</div>";
echo $userhtml;