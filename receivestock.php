<?php
	session_start();
	include 'scripts/FunctionsPage.php';
	//require_once 'scripts/genericfun.php';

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
	
	//$tdata = getAllTariffCodesByCategory("HOSPITAL","GOLDEN CROSS","","DRUGS");
	$tdata = getItemListInStock($_SESSION["location"]);
	
	$userhtml = "";
	$userhtml = $userhtml . "<div class='container-fluid' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>
<h3 align='center' style='color:#003;'>RECEIVE/PURCHASES FORM</h3>
<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>
<div class='row shadow p-3 mb-3 rounded'>

<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

	    $userhtml .= "<h5 align='left' style='color:#003;'>Supplier Info</h5>
<hr width='90%' align='left' />";

	   $userhtml .= "<div class='form-group'><label for='supplier'>Supplier&#58;</label>
<input type='text' id='supplier' class='custom-select' name='supplier' list='suppliers' title='Enter supplier code.' placeholder='select supplier or fill supplier name' />
</div>";

$suppliers = getAllSupplierID();
	   $userhtml .= "<datalist id='suppliers'>";
	  for($i=0;$i<count($suppliers);$i++){
	   $userhtml .= "<option>" . $suppliers[$i] . "</option>";
	  }
	   $userhtml .= "</datalist>";

	   $userhtml .= "<hr width='90%' align='right' />
<h5 align='left' style='color:#003;'>Transaction Info</h5>
<hr width='90%' align='left' />"; 
	
$userhtml .= "<div class='row'>
  <div class='col-lg-6'>";

	   $userhtml .= "<div class='form-group'><label for='reference'>Ref No./Voucher No.&#58;</label>
<input type='text' id='reference' class='form-control' name='reference' title='Enter the reference number for this transaction. This should not be duplicated' placeholder='Ref No./Voucher No.' />
</div>";

   $userhtml .= "</div>";
	$userhtml .= "<div class='col-lg-6'>";
	
$userhtml.="<div class='form-group'><label for='day'>Date&#58;</label>
<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='day' id='day' class='custom-select'>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .="<div class='col-lg-4'>
<select select name='month' id='month' class='custom-select'>" ; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .="<div class='col-lg-4'>
<select select name='year' id='year' class='custom-select'>" ; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";
$userhtml .= "</div></div>";

 $userhtml .= "<div class='row'>
	<div class='col-lg-4'>";
	
	   $userhtml .= "<div class='form-group'><label for='department'>Department&#58;</label>
<input type='text' id='department' class='form-control' name='department' title='Enter the department' placeholder='Department' />
</div>";

     $userhtml .= "</div>";
    $userhtml .= "<div class='col-lg-4'>";

	    $userhtml .= "<div class='form-group'><label for='supplystatus'>Supply Status&#58;</label>
<select id='supplystatus' class='custom-select' name='supplystatus' title='Select the supply status. SALE OR RETURN or no'>
<option disabled selected='selected'>--Select&nbsp;Supply Status--</option>
<option value='SALE ONLY'>SALE ONLY</option>
<option value='SALE OR RETURN'>SALE OR RETURN</option>
</select>
</div>";

     $userhtml .= "</div>";
	$userhtml .= "<div class='col-lg-4'>";
	
	   $userhtml .= "<div class='form-group'><label for='tdetail'>Other Transaction Detail&#58;</label>
<input type='text' id='tdetail' class='form-control' name='tdetail' title='Enter any other information or description for this sale' placeholder='Other Transaction Detail' />
</div>";

	$userhtml .= "</div></div></div>";

	//TABLE
	
	$userhtml .= "<div class='col-lg-12 shadow mt-5'>";
	   $userhtml .= "<hr width='90%' align='right' />
<h4 align='center' style='color:#003;'>Item(s) Details</h4>
<hr width='90%' align='left' />"; 

	   $userhtml .= "<div class='table-responsive' align='center'><table class='table'>
	   <thead class='shadow bg-white' align='center'><tr>";
	    $userhtml .= "<th scope='col'>Item&nbsp;Description</th>";
	    $userhtml .= "<th scope='col'>Quantity</th>";
	    $userhtml .= "<th scope='col'>Unit&nbsp;Cost</th>";
	    $userhtml .= "<th scope='col'>Amount</th>";
	    $userhtml .= "<th scope='col'>SN/BN</th>";
	    $userhtml .= "<th scope='col'>Expiry&nbsp;Date</th>";
	   $userhtml .= "</tr>";
	   $userhtml .= "</thead>";
	   

	   $userhtml .= "<datalist id='idescr'>";
	  for($i=0;$i<count($tdata);$i++){
	   $userhtml .= "<option>" . $tdata[$i] . "</option>";
	  }
	   $userhtml .= "</datalist>";

  $userhtml .= "<tbody>";

	   $userhtml .= "<tr>";
	    $userhtml .= "<td data-label='Item Description' align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center' data-label='Qty'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center' data-label='Unit Cost'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center' data-label='Amount'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center' data-label='SN/BN'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 

 $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";

	   //2

	 	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";

	   //3

	 	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";

	   //4

	 	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";

	   //5

	 	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";

	  	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	 	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";



	  	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";  

	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";


	  	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";

	  	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";

	  	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";

	  	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

	   $userhtml .= "</td></tr>";

	 	   $userhtml .= "<tr>";
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='itemdescription[]' name='itemdescription[]' class='form-control' list='idescr' title='select the item description' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='qty[]' name='qty[]' class='form-control' title='Enter quantity received' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='unitcost[]' name='unitcost[]' class='form-control' title='Enter the unit cost' /></td>"; 
	    $userhtml .= "<td align='center'>";
	     $userhtml .= "<input type='text' id='amount[]' name='amount[]' class='form-control' title='Amount' /></td>"; 
	    $userhtml .= "<td align='center'>";
		 $userhtml .= "<input type='text' id='serialnumber[]' name='serialnumber[]' class='form-control' title='Enter the serial number' /></td>"; 
		 
	    $userhtml .= "<td align='center'>";
	    $userhtml.="<div class='form-group'><label for='sday[]' class='sr-only'>&#58;</label>
		<div class='row'>";

$userhtml .= "<div class='col-lg-4'>";
$loptions = "";
$entrydate = date("Y-m-d") . "";
$userhtml .= "<select name='sday[]' id='sday[]' class=''>";
$loptions .= "<option selected>" . date("d", strtotime($entrydate . "")) . "</option>";
for ($i = 1; $i <= 31; $i++) {
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='smonth[]' id='smonth[]' class=''>"; 
  $loptions="" ;
$loptions.="<option selected>" . date("m", strtotime($entrydate . "" )) . "</option>" ; 
for($i=1; $i <=12; $i++){ 
  $loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml.=$loptions . "</select>" ; 
$userhtml .="</div>" ;
$userhtml .= "<div class='col-lg-4'>
<select select name='syear[]' id='syear[]' class=''>"; 
$loptions="" ;
$loptions.="<option selected>" . date("Y", strtotime($entrydate . "" )) . "</option>" ; 
for($i=2000; $i <=date("Y") + 1; $i++) { 
$loptions .="<option>" . $i . "</option>" ; 
} 
$userhtml .=$loptions . "</select>" ;
$userhtml .="</div>" ; 
$userhtml.="</div></div>";

$userhtml .= "</td></tr>"; 
$userhtml .= "</tbody>";

$userhtml .= "<tfoot>";
	   $userhtml .= "<tr><div class='form-group'><td colspan='3' align='right'><label for='totalamount' class='mt-1'>Total Amount&#58;</label></td><td colspan='3'>
<input type='text' id='totalamount' class='form-control' name='totalamount' title='Total Amount' style='width:60%' /></td>
</div>";
$userhtml .= "</tr></tfoot></table></div>";
$userhtml .= "</div>";

	   $userhtml .= "<div align='center' class='my-2 mx-auto d-block'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm btn-danger'
title='click to reset form.' />

<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm btn-primary'
title='click to save the data.' />

</div>";
$userhtml .= "</div>";
	 //second table
	  $userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:195px;color:#030;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>"; 
	    $userhtml .= "<tr><td align='center' valign='bottom' style='width:195px;'></td></tr>";
	    $userhtml .= "<tr><td align='left' valign='bottom' style='width:195px;padding-bottom:20px'>";
	    $userhtml .= "</td></tr>";
	  $userhtml .= "</table>";
	
	  $userhtml.="</div></div></div></div>";

	$userhtml .= "<script type='text/javascript'>";
	$userhtml .= "</script>";
	echo $userhtml;
