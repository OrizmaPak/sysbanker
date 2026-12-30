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
$userhtml = $userhtml . "<h4 align='center'>COMPANY DETAIL FORM</h4>";
$userhtml .= "<div class='shadow p-3 mb-3 rounded'>
<div class='row'>";

$userhtml .=
"<div class='col-lg-12 row'>
<div class='col-12'>
<h5 align='left'>Company&nbsp;Profile</h5>
<hr width='90%' align='center' style='background-color:#003;' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='idnumber'><span
class='compulsoryformfields text-danger'>*</span>Business&nbsp;Registration&nbsp;Number&#58;</label>

<input type='text' id='registrationnumber' name='registrationnumber' value='' class='form-control'
title='Enter business registration number' placeholder='Registration number' />
<div class='d-flex justify-content-end'>
<small id='loadingdata' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm'
id='retrievebutton' name='retrievebutton' value='Retrieve Account'
title='Enter account number and Location, then click retrieve to get account data' />
</div>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='businessname'><span
class='compulsoryformfields text-danger'>*</span>Name&nbsp;Of&nbsp;Business&#58;</label>
<input type='text' id='businessname' name='businessname' value='' class='form-control'
title='Enter business name.' placeholder='Business Name' />
</div>";


$userhtml .= "	<div class='form-group col-md-6'><label for='bvn'>BVN&#58;</label>
<div class='input-group mb-3'>
<input type='text' id='bvn' name='bvn' class='form-control' title='Enter customer Bank Verification Number.' />
<div class='input-group-append'>
<button class='btn btn-primary btn sm' id='verifybvnbtn'>Verify&nbsp;Bvn</button>
</div>
</div>
<small id='confirmbvn' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;verifying...</small>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='businesstype'><span class='compulsoryformfields text-danger'>*</span>Type&nbsp;Of&nbsp;Business&#58;</label>
<select id='businesstype' class='custom-select' name='businesstype'
title='Select the type of business.'>
<option disabled selected>--Select Corporation Type--</option>
    <option value='Corporation'>Corporation</option>
	      <option value='Limited Company'>Limited Company</option>
	      <option value='Sole Proprietorship'>Sole Proprietorship</option>
	      <option value='Govt Agency'>Govt Agency</option>
	      <option value='Partnership'>Partnership</option>
	      <option value='Church'>Church</option>
	      <option value='NGO'>NGO</option>
</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='industrysector'>Industry&nbsp;Sector&#58;</label>
<select id='industrysector' class='custom-select' name='industrysector'
title='Select industry sector'>
<option disabled selected>--Select Industry Sector--</option>
  <option value='Legal/Law Practice'>Legal and Law Practice</option>
	     <option value='Pharmaceuticals'>Pharmaceuticals</option>
	     <option value='Agro and Chemicals'>Agro and Chemicals</option>
	     <option value='Banking'>Banking</option>
	     <option value='Insurance'>Insurance</option>
	     <option value='ICT'>ICT</option>
	     <option value='Agric and Farming Equipment'>Agric and Farming Equipment</option>
	     <option value='Academics and Schools'>Academics and Schools</option>
	     <option value='Mining'>Mining</option>
	     <option value='Trading'>Trading</option>
	     <option value='Fishing'>Fishing</option>
	     <option value='Import and Export'>Import and Export</option>
	     <option value='Arts and Painting'>Arts and Painting</option>
	     <option value='Building and Constructions'>Building and Constructions</option>
	     <option value='Properties and Real Estate'>Properties and Real Estate</option>
	     <option value='Manufacturing'>Manufacturing</option>
	     <option value='Hospital and Medical Research'>Hospital and Medical Research</option>
</select>
</div>";


$userhtml .= " <div class='form-group col-md-6'><label for='tradingname'>Trading&nbsp;Name&#58;</label>
<input type='text' id='tradingname' class='form-control'
name='tradingname' title='Enter trading name.' placeholder='Trading Name' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='taxnumber'>Tax&nbsp;ID&nbsp;Number&#58;</label>
<input type='text' id='taxnumber' class='form-control' name='taxnumber'
title='Enter tax id number.' placeholder='Tax ID Number' />
</div>";


$userhtml .= "<div class='form-group col-md-6'><label for='vatnumber'>Vat&nbsp;Number&#58;</label>
<input type='text' id='vatnumber' class='form-control' name='vatnumber'
title='Enter vat number.' placeholder='Vat Number' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='website'>Website&#58;</label>
<input type='text' id='website' class='form-control' name='website'
title='Enter Website name.' placeholder='Website Name' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='initialsharecapital'>Initial&nbsp;Share&nbsp;Capital&#58;</label>
<input type='text' id='initialsharecapital' class='form-control' name='initialsharecapital'
title='Enter initial share capital.' placeholder='Initial Share Capital' />
</div>";


$userhtml .= "<div class='form-group col-md-6'>
	<label for='day'>Date&nbsp;of&nbsp;Incorporation&#58;</label>
	<input type='date' id='incorporationdate' class='form-control' name='incorporationdate' value='' />
</div>";


$userhtml .= "<div class='form-group col-md-6'>
	<label for='day'>Date&nbsp;of&nbsp;Commencement&#58;</label>
	<input type='date' id='commencementdate' class='form-control' name='commencementdate' value='' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='location'><span
class='compulsoryformfields text-danger'>*</span>&nbsp;Location&#58;</label>
<select id='location' class='custom-select' name='location'
title='Select user location.'>
<option disabled selected>--Select User Location--</option>";
$item = getLocationList();
$loptions = "";
if ($item == null) {
	$loptions .= "<option selected>HEADOFFICE</option>";
} else {
	foreach ($item as $key => $value) {
		if ($value == $_SESSION["location"]) {
			$loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
		} else {
			$loptions .= "<option> " . $value . "</option>";
		}
	}
}
$userhtml .= $loptions . "</select>
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='telephone'><span class='compulsoryformfields text-danger'>*</span>Telephone&#58;</label>
<input type='text' id='telephone' class='form-control' name='telephone'
title='Enter telephone number.' placeholder='Telephone number' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='email'>Email&nbsp;Address&#58;</label>
<input type='email' id='email' class='form-control' name='email'
title='Enter email address.' placeholder='Enter Email Address.' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='fax'>Office&nbsp;Fax&#58;</label>
<input type='text' id='fax' class='form-control' name='fax'
title='Enter fax.' placeholder='Enter fax' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='currentshare'>Current&nbsp;Share&nbsp;Capital&#58;</label>
<input type='text' id='currentshare' class='form-control' name='currentshare'
title='Enter current share capital.' placeholder='Current Share Capital' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='sharecurrency'>Currency&nbsp;Of&nbsp;Share&nbsp;Capital&#58;</label>
<input type='text' id='sharecurrency' class='form-control' name='sharecurrency'
title='Entercurrency of share capital. eg, Naira.' placeholder='Share Currency' />
</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='directors'>Number&nbsp;Of&nbsp;Directors&#58;</label>
<input type='text' id='directors' name='directors' class='form-control' title='Enter number of directors.' placeholder='Number of Directors' /> 
</div>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-lg-12 row'>
<div class='col-12'>
<h5 align='left'>Address&nbsp;Info</h5>
<hr width='90%' align='center' style='background-color:#003;'/>
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='officeaddress'>Office&nbsp;Address&#58;</label>
<input type='text' id='officeaddress' class='form-control'
name='officeaddress' title='Enter Office Address.'
placeholder='Office Address' />
</div>";
$userhtml .= "<div class='form-group col-md-6'><label for='postaladdress'>Postal&nbsp;Address&#58;</label>
<input type='text' id='postaladdress' class='form-control' name='postaladdress'
title='Enter Postal Address.' placeholder='Enter Postal Address' />
</div>";

$userhtml .= "<div class='col-md-6 mx-auto' style='overflow: auto;'>
<img id='userphoto1' name='userphoto1' height='250' width='300'
class='rounded shadow' style='border: 2px solid #cccccc;' /><br />

<input type='file' id='userphotoname1' name='userphotoname1'
style='height: 25px; border-radius: 2px; display: none;' />
<button type='button' id='buttonuserphotoname1' name='buttonuserphotoname1'
class='btn btn-sm btn-primary mt-1'>Load
Company Documents</button>
</div>";
$userhtml .= "</div></div>";
$userhtml .= "<div class='mt-5 d-flex justify-content-center w-100'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.'/>

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />

</div>";
$userhtml .= "<div>
<div id='savingstable2' name='savingstable2' align='left' valign='bottom' style='width:395px;padding-bottom:20px'>
&nbsp;
</div>
</div>";
$userhtml .= "</div></div></div></div></div>";



$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
