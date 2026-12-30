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
			<h3 align='center' style='color:#003;'>SUPPLIER REGISTRATION FORM</h3>
			<div id='userdiv' name='savingsdiv'>
			<div id='savingstable' name='savingstable'>
			<div id='savingstable1' name='savingstable1'>
			<div class='row shadow p-3 mb-3 rounded'>";


$userhtml .= "<div class='col-12'><h5 align='left' style='color:#003;'>Supplier Info&nbsp;</h5></div>";

$userhtml .= "<div class='form-group col-md-6'><label for='supplierid'>Supplier ID &#58;</label>
			<input type='text' id='supplierid' name='BB' class='form-control'
			title='Enter supplier id. The id must not be duplicated' />
			<div align='right'>
			<input type='button' class='mt-2 mr-3 btn btn-primary btn-sm' id='retrievebutton' name='retrievebutton' value='Retrieve Account'
				title='Enter supplier id and click retrieve to get data' />
			</div>
			</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='companyname'>Company Name &#58;</label>
				<input type='text' id='companyname' class='form-control' name='companyname' 	title='Enter the company name. This should not be duplicated' placeholder='' />
				</div>";


$userhtml .= "<div class='form-group col-md-6'><label for='contactperson'>Contact Person&nbsp;&#58;</label>
			<input type='text' id='contactperson' class='form-control' name='contactperson' title='Enter the contact person.' placeholder='' />
			</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='telephone'>Telephone&#58;</label>
		<input type='text' id='telephone' class='form-control' name='telephone' title='Enter the telephone number.' placeholder='' />
		</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='email'>Email&#58;</label>
		<input type='text' id='email' class='form-control' name='email' title='Enter the email.' placeholder='' />
		</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='address'>Address&#58;</label>
		<input id='address' class='form-control' name='address' title='Enter the address.' />
		</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='nationality'>Nationality&#58;</label>
		<input type='text' id='nationality' class='form-control' name='nationality' title='Enter the nationality.' />
		</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='state'>State&#58;</label>
			<input id='state' class='form-control' name='state' title='Select the state.' list='states' placeholder='Enter state'>";
$userhtml .= "<datalist id='states'>
		<option>Abia</option>
		<option>Abuja</option>
		<option>Adamawa</option>
		<option>Akwa-Ibom</option>
		<option>Anambra</option>
		<option>Bauchi</option>
		<option>Bayelsa</option>
		<option>Benue</option>
		<option>Borno</option>
		<option>Cross River</option>
		<option>Delta</option>
		<option>Ebonyi</option>
		<option>Edo</option>
		<option>Ekiti</option>
		<option>Enugu</option>
		<option>Gombe</option>
		<option>Imo</option>
		<option>Jigawa</option>
		<option>Kaduna</option>
		<option>Kano</option>
		<option>Katsina</option>
		<option>Kebbi</option>
		<option>Kogi</option>
		<option>Kwara</option>
		<option>Lagos</option>
		<option>Nassarawa</option>
		<option>Niger</option>
		<option>Ogun</option>
		<option>Ondo</option>
		<option>Osun</option>
		<option>Oyo</option>
		<option>Plateau</option>
		<option>Rivers</option>
		<option>Sokoto</option>
		<option>Taraba</option>
		<option>Yobe</option>
		<option>Zamfara</option>
	    </datalist> 
		</div>";

$userhtml .= "<div class='form-group col-md-6'><label for='city'>City&#58;</label>
			<input type='text' id='city' class='form-control' name='city' title='Enter the city.' />
			</div>";


$userhtml .= "<div class='form-group col-md-6'><label for='suppliertype'>Type Of Supplier&nbsp;&#58;</label>
			<select id='suppliertype' class='custom-select' name='suppliertype' title='Select the type of supplier.'>
			<option disabled selected='selected'>--Select&nbsp;&nbsp;--</option>
			<option value='SERVICE PROVIDER'>SERVICE PROVIDER</option>
			<option value='OTHER EQUIPMENT SUPPLIER'>OTHER EQUIPMENT SUPPLIER</option>
			<option value='GENERAL GOODS SUPPLIER'>GENERAL GOODS SUPPLIER</option>
			</select>
			</div>";

$userhtml .= "<div class='col-12 d-flex justify-content-center'>
		<input type='button' id='resetbutton' name='resetbutton' value='Reset' class='btn btn-sm w-25 m-1 btn-danger'
		title='click to reset form.'/>

		<input type='button' id='savebutton' name='savebutton' value='Save' class='btn btn-sm w-25 m-1 btn-primary'
		title='click to save the data.' />

		</div>";
$userhtml .= "<td align='center' colspan='4' style='padding-top:10px;padding-bottom:10px;'><input type='hidden' 		id='hstaffname' name='hstaffname' />";


		
		$userhtml .= "</div></div></div></div></div></div>";
		 //second table
	  $userhtml = $userhtml . "<table id='savingstable2' name='savingstable2' cellspacing='0' cellpadding='0' border='0' style='width:395px;color:#030;font-family:tahoma,verdana;font-size:12px;font-weight:normal;'>"; 
	    $userhtml .= "<tr><td align='center' valign='bottom' style='width:395px;'></td></tr>";
	    $userhtml .= "<tr><td align='left' valign='bottom' style='width:395px;padding-bottom:20px'>";
	    $userhtml .= "</td></tr>";
	  $userhtml .= "</table>";

	    $userhtml .= "</td></tr>"; 
	  $userhtml .= "</table>";
	$userhtml .= "<script type='text/javascript'>";
	$userhtml .= "</script>";
	echo $userhtml;
