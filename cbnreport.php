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


$userhtml = "<h4 style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\'; class='text-center text-uppercase mb-md-4 mb-sm-1'>cbn report</h3>
        <form class='mt-2 mx-auto shadow bg-info text-white p-2' id='cbnreportform'>
        <div class='row'>
          <div class='form-group col-md-3 col-6'>
            <label for='month'>Month</label>
          <select type='text' name='month' id='month' class='custom-select'>";
for ($i = 0; $i < 12; $i++) {
  if (date('F', strtotime(+$i . ' month')) == date('F')) {
    $userhtml .= "<option value='" . date('F', strtotime(+$i . ' month')) . "' selected>" . date('F', strtotime(+$i . ' month')) . "</option>";
  } else {
    $userhtml .= "<option value='" . date('F', strtotime(+$i . ' month')) . "'>" . date('F', strtotime(+$i . ' month')) . "</option>";
  }
}
$userhtml .= "</select>
          </div>
          <div class='form-group col-md-3 col-6'>
            <label for='year'>Year</label>
          <select type='text' name='year' id='year' class='custom-select'>
          <option value='" . date('Y', strtotime('+1 year')) . "' selected>" . date('Y', strtotime('+1 year')) . "</option>
            <option value='" . date('Y') . "' selected>" . date('Y') . "</option>";
for ($i = date('Y') - 1; 2000 < $i; --$i) {
  $userhtml .= "<option value='" . $i . "'>" . $i . "</option>";
}
$userhtml .= "</select>
          </div>
          <div class='form-group col-md-3 col-6'>
            <label for='reporttype'>Report Type</label>
          <select type='text' name='reporttype' id='reporttype' class='custom-select'>
            <option value=''>--SELECT&nbsp;REPORT&nbsp;TYPE--</option>
            <option value='CORPORATE BORROWERS'>CORPORATE BORROWERS</option>
            <option value='CREDIT INFORMATION'>CREDIT INFORMATION</option>
            <option value='GUARANTORS'>GUARANTORS</option>
            <option value='INDIVIDUAL BORROWERS'>INDIVIDUAL BORROWERS</option>
            <option value='PRINCIPAL OFFICERS'>PRINCIPAL OFFICERS</option>
          </select>
          </div>
          <div class='form-group col-md-3 col-6'>
            <label for='location'>Location</label>
          <select type='text' name='location' id='location' class='custom-select'>";
$item = getLocationList();

if ($item != null) {
  $userhtml .= "<option value='GENERAL'>GENERAL</option>
                <option value='" . $_SESSION["location"] . "'>" . $_SESSION["location"] . "</option>";
  foreach ($item as $key => $value) {
    if ($value != $_SESSION["location"]) {
      $userhtml .= "<option value='" . $value . "'>" . $value . "</option>";
    }
  }
}
$userhtml .= "</select>
          </div>
        </div>
        <div class='d-flex justify-content-center'>
          <button type='submit' id='generatebtn' name='generatebtn' class='btn btn-sm w-25 btn-dark m-1'>Generate&nbsp;<i class='fa fa-cog'></i></button>
          <button type='button' onclick='window.print();' id='print-btn' name='print-btn' class='btn btn-sm w-25 btn-primary m-1'>Print&nbsp;<i class='fa fa-print' ></i></button>
          <button type='button' onclick='exportExcel(\"#resultdiv\", \"cbnreport\");' id='export-btn' name='export-btn' class='btn btn-sm w-25 btn-primary m-1'>Export&nbsp;<i class='fa fa-share' ></i></button>
        </div>
          </form>
            <div class='container-fluid' id='resultdiv'></div>";

echo $userhtml;
