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
$userhtml = $userhtml . "<h3 align='center' style='text-transform: uppercase;'>Corporate borrowers</h3>";
$userhtml = $userhtml . "<div class='container-fluid shadow p-2 bg-info text-white'>";
$userhtml = $userhtml . "<div class='row'>";


// $userhtml = $userhtml . "<div class='col-md-6' style='font-family:\'Verdana, Geneva, Tahoma, sans-serif\'>";

$userhtml .= "<div class='col-md-6 form-group'>
<label for='location' class=''>BVN&#58;</label>
<input type='text' id='bvn' class='form-control' name='bvn' title='Enter a BVN, leave blank for all.' placeholder='BVN Number' />
</div>";

$userhtml .= "<div class=' col-md-6 form-group'>
<label for='location' class=''>Location&#58;</label>
<select id='location' name='location' class='custom-select'
title='Select location.'>";
$item = getLocationList();
$loptions = "";
if ($item == null) {
  $userhtml .= "<option selected>HEADOFFICE</option>";
} else {
  $userhtml .= "<option selected>" . $_SESSION["location"] . "</option>";
  foreach ($item as $key => $value) {
    $userhtml .= "<option> " . $value . "</option>";
  }
  if ($_SESSION["userrole"] == "Admin") {
    $userhtml .= "<option> ALL</option>";
  }
}
$userhtml .= "</select>
</div>
</div>";

$userhtml .=
"<div class='d-flex justify-content-center'>

<input type='button' id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary' title='click to view borrowers.' />

<input onclick='window.print();' type='button' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary' title='click to print borrowers.' />

<input type='button' onclick='exportExcel(\"#resultdiv\", \"viewcorperateborrowers\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary' title='click to Export borrowers.' />
</div></div>";

$userhtml .= "<div id='resultdiv' name='resultdiv'></div>";

echo $userhtml;
