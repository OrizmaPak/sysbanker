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


$userhtml = "<h4 style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\'; class='text-center text-uppercase'>Collections report</h4>
        <form class='shadow p-2 card bg-info text-white' id='collectionsreportform'>
        <div class='row'>
          <div class='form-group col-6'>
            <label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
            <input type='date' name='startdate' id='startdate' class='form-control' value=''>
          </div>
          <div class='form-group col-6'>
            <label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
            <input type='date' name='enddate' id='enddate' class='form-control' value=''>
          </div>
          <div class='form-group col-md-4'>
            <label for='location'>Location</label>
          <select type='text' name='location' id='location' class='custom-select'>";
$item = getLocationList();

if ($item != null) {
  $userhtml .= "<option value='" . $_SESSION["location"] . "'>" . $_SESSION["location"] . "</option>";
  foreach ($item as $key => $value) {
    if ($value != $_SESSION["location"]) {
      $userhtml .= "<option value='" . $value . "'>" . $value . "</option>";
    }
  }
}
$userhtml .= "</select>
          </div>
          <div class='form-group col-md-4'>
            <label for='reporttype'>Report Type</label>
          <select type='text' name='reporttype' id='reporttype' class='custom-select'>
            <option value='ALL'>ALL</option>
            <option value='COLLECTOR'>SPECIFIC COLLECTOR</option>
          </select>
          </div>
          <div class='form-group col-md-4'>
            <label for='term'>Collector Name</label>
            <select id='term' name='term' class='custom-select'>
            <option value=''>--Select Collector--</option>";
$users = getUsers();
if ($users["status"]) {
  for ($i = 0; $i < count($users["data"]); $i++) {
    $userhtml .= "<option value='" . $users["data"][$i]["lastname"] . " " . $users["data"][$i]["firstname"] . "'>" . $users["data"][$i]["lastname"] . " " . $users["data"][$i]["firstname"] . "</option>";
  }
}
$userhtml .= "</select>
          </div>
        </div>
        <div class='d-flex justify-content-center'>
          <button type='submit' id='searchbtn' name='searchbtn' class='btn btn-sm btn-primary m-1 w-25'>View</button>
          <button type='button' onclick='window.print();' id='print-btn' name='print-btn' class='btn btn-sm btn-primary m-1 w-25'>Print&nbsp;<i class='fa fa-print' ></i></button>
          <button type='button' onclick='exportExcel(\"#resultdiv\", \"collectionsreport\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary'
          title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
        </div>
          </form>
            <div class='container-fluid' id='resultdiv'></div>";

echo $userhtml;
