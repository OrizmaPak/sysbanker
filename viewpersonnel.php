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


$userhtml =
"<h4 style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\'; class='text-center text-uppercase'>personnels</h4>
        <form class='my-2 shadow p-2 bg-info text-white' id='viewpersonnelform'>
        <div class='row'>
          <div class='form-group col-6 mx-auto'>
            <label for='enddate'>Staff&nbsp;ID</label>
            <input type='text' name='staffid' id='staffid' class='form-control' title='Leave Blank for All' placeholder='Staff ID' title='Leave Blank for All'>
          </div>
          <div class='form-group col-6 mx-auto'>
            <label for='location'>Location</label>
          <select type='text' name='location' id='location' class='custom-select'>";
        $item = getLocationList();

      if ($item != null) {
$userhtml .= "<option value='" . $_SESSION["location"] . "'>" . $_SESSION["location"] . "</option><option value='ALL'>ALL</option>";
        foreach ($item as $key => $value) {
          if ($value != $_SESSION["location"]) {
$userhtml .= "<option value='" . $value . "'>" . $value . "</option>";
          }
        }
          }
$userhtml .= "</select></div></div>
        <div class='d-flex justify-content-center'>
          <button type='submit' id='viewbtn' name='viewbtn' class='btn btn-sm btn-primary w-25 m-1'>View</button>
          <button type='button' onclick='window.print();' type='submit' id='print-btn' name='print-btn' class='btn btn-sm btn-primary w-25 m-1'>Print&nbsp;<i class='fa fa-print' ></i></button>
          <button type='button' onclick='exportExcel(\"#resultdiv\", \"viewpersonnel\");' type='submit' id='export-btn' name='export-btn' class='btn btn-sm btn-primary w-25 m-1'>Export&nbsp;<i class='fa fa-share' ></i></button>
        </div>
          </form>
            <div class='container-fluid' id='resultdiv'></div>";

echo $userhtml;
