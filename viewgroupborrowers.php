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
$userhtml = $userhtml . "<div class='container-fluid'>
<h4 align='center' style='color:#003;'>VIEW GROUP BORROWER</h4>
<div class='row shadow p-3 mb-3 rounded bg-info text-white'>";

$userhtml .= "<div class='form-group col-md-6'><label for='groupname'>Group Name&#58;</label>
<input type='text' id='groupname' class='form-control' name='groupname' title='Enter a group, leave blank to view all.' placeholder='Group Name' />
</div>";

$userhtml = $userhtml . "<div class='form-group col-md-6'><label for='location'>Location&#58;</label>
  <select id='location' name='location' class='custom-select' title='Select user location.'>";

$item = getLocationList();
$loptions = "";
if ($item == null) {
  $loptions .= "<option selected>HEADOFFICE</option>";
} else {
  $loptions .= "<option selected>" . $_SESSION["location"] . "</option>";
  foreach ($item as $key => $value) {
    $loptions .= "<option> " . $value . "</option>";
  }
  if ($_SESSION["userrole"] == "Admin") {
    $loptions .= "<option> ALL</option>";
  }
}

$userhtml .= $loptions . "</select>";
$userhtml .= "</div>";

$userhtml .= "<div class='col-12 d-flex justify-content-center'>

<input type='button' id='savebutton' name='savebutton' value='View' class='btn btn-sm m-1 w-25 btn-primary'
title='click to view the data.' />

<input onclick='window.print();' type='button' id='print-button' name='print-button' value='Print' class='btn btn-sm m-1 w-25 btn-primary'
title='click to print borrowers.'/>

<input type='button' onclick='exportExcel(\"#resultdiv\", \"viewgroupborrowers\");' id='export-button' name='export-button' value='Export' class='btn btn-sm m-1 w-25 btn-primary'
title='click to export borrowers.'/>

</div>";
$userhtml .= "</div>";
$userhtml .= "<div id='resultdiv' name='resultdiv'>";
$userhtml .= "</div>";
echo $userhtml;
