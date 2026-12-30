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
$cashiers =  getCashierWithAssignedGL();
$userhtml =
  "<h4 class='text-center text-uppercase'>TILLS REPORT</h3>
        <form class='shadow p-2 card bg-info text-white' id='gettillsform'>
        <div class='row'>
        <div class='form-group col-md-4'>
          <label for='tid'>ID</label>
          <select id='tid' name='tid' class='custom-select'>";
          $userhtml .= "<option value=''>--Select ID--</option>";
$userhtml .= "<option value='VAULT'>VAULT</option>";
if (count($cashiers) > 0) {
  foreach ($cashiers as $cashier) {
    $cashierdetail = $cashier["lastname"] . " " . $cashier["firstname"];
    $userhtml .= "<option value='" . $cashier["username"] . "'>" . $cashierdetail . "</option>";
  }
          }
$userhtml .= "</select>
        </div>
          <div class='form-group col-md-4 col-6'>
            <label for='start'><i class='fa fa-calendar'></i>&nbsp;Start Date</label>
            <input type='date' name='start' id='start' class='form-control' value='" . date("Y-m-d", strtotime("-1month")) . "'>
          </div>
          <div class='form-group col-md-4 col-6'>
            <label for='end'><i class='fa fa-calendar'></i>&nbsp;End Date</label>
            <input type='date' name='end' id='end' class='form-control' value='" . date("Y-m-d") . "'>
          </div>
        </div>
        <div class='d-flex justify-content-center'>
          <button type='submit' id='searchbtn' name='searchbtn' class='btn btn-sm btn-primary m-1 w-25'>View</button>
          <button onclick='window.print();' type='button' id='print-btn' name='print-btn' class='btn btn-sm btn-primary m-1 w-25'>Print&nbsp;<i class='fa fa-print' ></i></button>
          <button type='button' onclick='exportExcel(\"#resultdiv\", \"viewtills\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary'
          title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
        </div>
          </form>
            <div class='container-fluid' id='resultdiv'></div>";

echo $userhtml;
