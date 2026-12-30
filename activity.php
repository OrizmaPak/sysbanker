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


$userhtml = "<h4 style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\'; class='text-center text-uppercase'>USER ACTIVITY REPORT</h4>
        <form class='shadow p-2 card bg-info text-white' id='useractivityform'>
        <div class='row'>
        
        <div class='form-group col-md-4'>
        <label for='term'>User Name</label>
        <select id='username' name='username' class='custom-select'>
        <option value=''>--Select user--</option>";
$users = getUsers();
if ($users["status"]) {
    for ($i = 0; $i < count($users["data"]); $i++) {
        $userhtml .= "<option value='" . $users["data"][$i]["lastname"] . " " . $users["data"][$i]["firstname"] . "'>" . $users["data"][$i]["lastname"] . " " . $users["data"][$i]["firstname"] . "</option>";
    }
}
$userhtml .= "</select>
      </div>
          <div class='form-group col-md-4 col-6'>
            <label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
            <input type='date' name='startdate' id='startdate' class='form-control' value=''>
          </div>
          <div class='form-group col-md-4 col-6'>
            <label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
            <input type='date' name='enddate' id='enddate' class='form-control' value=''>
          </div>
        </div>
        <div class='d-flex justify-content-center'>
          <button type='submit' id='searchbtn' name='searchbtn' class='btn btn-sm btn-primary m-1 w-25'>View</button>
          <button type='button' onclick='window.print();' id='print-btn' name='print-btn' class='btn btn-sm btn-primary m-1 w-25'>Print&nbsp;<i class='fa fa-print' ></i></button>
        </div>
          </form>
            <div class='container-fluid activity-list  card shadow p-2 mt-3' id='resultdiv'>";
$userhtml .= "<div class='col-6 mx-auto mt-4'>
  <div class='progress'>
    <div class='progress-bar progress-bar-striped bg-info progress-bar-animated' role='progressbar' style='width: 100%'></div>
  </div>
  <div class='text-center'>Loading...</div>
</div>";
$userhtml .= "</div>";

echo $userhtml;
