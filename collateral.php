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

$userhtml = '<h3 class="text-center">COLLATERAL ENTRY FORM</h3>
<form id="collateralform">
<div class="row">
  <div class="col-md-10 mx-auto">
	<div class="row">
	  <div class="col-md-6 mx-auto">
		  <label class="px-2">Account Number</label>
		<div class="input-group m-1">
		  <input type="text" class="form-control" name="accountnumber" id="accountno" placeholder="Enter Account No." />
		</div>
		  <label class="px-2">Account Name</label>
		<div class="input-group m-1">
		  <input type="text" class="form-control" name="accountname" id="accountname" placeholder="Enter Account Name" />
		  <input type="hidden" class="form-control" name="haccountname" id="haccountname" />
		</div>
	</div>
	  <div class="col-md-6 mx-auto">
		<div class="row">
			<div class="col-10 mx-auto">
				<div id="files-container" class="border border-muted">
					<div class="d-flex flex-column">
						<embed width="100%" height="350px" class="docpreview" alt=""/>
						<input type="file" class="collateraldoc" name="collateraldoc[]" />
							<input type="text" class="documenttitle form-control" name="documenttitle[]" placeholder="Enter Document title">
					</div>
				</div>
			</div>
		</div>
	  </div>
	</div>
</div>
</div>
<div class="d-flex justify-content-center action-btn-container">
<button class="btn btn-sm btn-info m-2 adddocuments">Add&nbsp;Document&nbsp;<i class="fa fa-plus-circle"></i></button>
  <button class="btn btn-sm btn-danger m-2" id="resetbtn">Reset&nbsp;<i class="fa fa-refresh"></i></button>
  <button class="btn btn-sm btn-primary m-2" id="savebtn">Save&nbsp;<i class="fa fa-floppy-o"></i></button>
</div>
</form>';

echo $userhtml;
