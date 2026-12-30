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
$userhtml = $userhtml . "<h4 align='center' style='text-transform: uppercase;'>asset report</h4>";
$userhtml = $userhtml . "<div class='container-fluid shadow p-2 bg-info text-white'>";
$userhtml = $userhtml . "<div class='row'>";

$userhtml .= "<div class=' col-md-6 form-group'>
<label for='location' class=''>Location&#58;</label>
<select id='location' name='location' class='custom-select' title='Select location.'>";
$item = getLocationList();
if ($item == null) {
    $userhtml .= "<option selected>HEADOFFICE</option>";
} else {
    foreach ($item as $key => $value) {
        if ($value == $_SESSION["location"]) {
            $userhtml .= "<option value='$value' selected> " . $value . "</option>";
        } else {
            $userhtml .= "<option value='$value' selected> " . $value . "</option>";
        }
    }
    if ($_SESSION['userrole'] == "Admin") {
        $userhtml .= "<option value='CONSOLIDATED' selected>CONSOLIDATED</option>";
    }
}
$userhtml .=
    "</select>
</div>
<div class='col-md-6 form-group'>
<label for='date' class=''>Report As At&#58;</label>
<input type='date' id='date' class='form-control' name='date' title='Enter a date, leave blank for all.' value='" . date("Y-m-d") . "' />
</div>
</div>";

$userhtml .=
    "<div class='d-flex justify-content-center'>

<input type='button' id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 m-1 btn-primary' title='click to view borrowers.' />

<input onclick='window.print();' type='button' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 m-1 btn-primary' title='click to print borrowers.' />

<input onclick='exportExcel(\"#resultdiv\", \"viewassetreport\");' type='button' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary' title='click to Export borrowers.' />
</div></div>";

$userhtml .= "<div id='resultdiv' name='resultdiv' class='container-fluid'></div>";

echo $userhtml;
