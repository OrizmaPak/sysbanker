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


$userhtml = "<div class='container-fluid'><h4 style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\'; class='text-center text-uppercase'>merchant Activities</h3>";

$userhtml .= "<div class='row  mx-auto shadow bg-info text-white'>
                  <div class='form-group col-md-4 p-2'>
                    <label for='merchant'><i class='fa fa-user-circle'></i>&nbsp;Select Merchant</label>
                    <select type='text' name='merchantid' id='merchantid' class='custom-select'>
                    <option value='0'>--select merchant--</option>";
$merchants = getMerchants();
if (count($merchants) > 0) {
  for ($i = 0; $i < count($merchants); $i++) {
    $userhtml .= "<option value='" . $merchants[$i]["id"] . "'>" . $merchants[$i]["lastname"] . " " . $merchants[$i]["firstname"] . "</option>";
  }
}
$userhtml .= "</select>
                  </div>
                  <div class='form-group col-md-4 col-6 p-md-2'>
                  <label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
                  <input type='date' name='startdate' id='startdate' class='form-control' value='" . date("Y-m-d") . "'/>
                  </div>
                  <div class='form-group col-md-4 col-6 p-md-2'>
                  <label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
                  <input type='date' name='enddate' id='enddate' class='form-control' value='" . date("Y-m-d") . "'/>
                  </div>";
$userhtml .= "<div class='col-md-4 mx-auto p-2'>
            <div class='d-flex'>
            <button class='btn btn-sm btn-primary mx-1 w-50' onclick='printResult()'>Print&nbsp;<i class='fa fa-print'></i></button>
            <button id='viewbtn' class='btn btn-sm btn-primary w-50 mx-1'>View</button>
            <small id='merchantloader' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
            </div>
            </div>
            </div>";
$userhtml .= '<div class="col-md-12 mx-auto my-3 card shadow" id="resultdiv">
<ul class="activity-list">
</ul>
</div>';
echo $userhtml;
