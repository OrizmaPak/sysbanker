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
<h4 align='center' style='color:#003;'>CASHIER TRANSACTIONS</h4>
<div class='row shadow rounded bg-info text-white'>";

$userhtml .= "<div class='form-group col-md-3'><label for='cashierid' >Cashier&nbsp;ID&#58;</label>
        <select type='text' id='cashierid' name='cashierid' class='custom-select'>";

if ($_SESSION["userrole"] == "Cashier" || $_SESSION["userrole"] == "Field Agent") {
  $name = $_SESSION["lastname"] . " " . $_SESSION["firstname"];
  $username = $_SESSION['username'];
  $userhtml .= "<option value='$username' selected>$name</option>";
} else {  
  $users = getUsers();
  $userhtml .= "<option value=''>--SELECT&nbsp;CASHIER&nbsp;--</option>";
  if ($users['status'] = true) {
    foreach ($users['data'] as $user) {
      $username = $user['username'];
  
      $name = $user['lastname'] . " " . $user["firstname"];
      $userhtml .= "<option value='$username'>$name</option>";
    }
  }
}

$userhtml .= "</select>
</div>";

$userhtml .= "<div class='form-group col-md-3'><label for='category'
>Category&#58;</label>
<select id='category' class='custom-select' name='category' title='Select type of id.'>
<option value='ALL'>ALL</option>
<option value='CASH'>CASH</option>
<option value='NON-CASH'>NON-CASH</option>
</select>
</div>";
$userhtml .= '<div class="form-group col-md-3">
    <label for="startdate"><i class="fa fa-calendar"></i>&nbsp;Start Date</label>
    <input type="date" name="startdate" id="startdate" class="form-control" value="' . date("Y-m-d", strtotime("-1month")) . '">
    <small class="text-danger hide" style="font-size: 11px;">Start date is required</small>
  </div>
  <div class="form-group col-md-3">
    <label for="enddate"><i class="fa fa-calendar"></i>&nbsp;End Date</label>
    <input type="date" name="enddate" id="enddate" class="form-control" value="' . date("Y-m-d") . '">
    <small class="text-danger hide" style="font-size: 11px;">End date is required</small>
  </div>';

$userhtml .= "<div class='col-12 d-flex justify-content-center my-1'>

<button id='savebutton' name='savebutton' class='btn btn-sm w-25 m-1 btn-primary' title='click to view the data.'>View</button>
<button onclick='window.print();' id='print button' name='print-button' class='btn btn-sm w-25 m-1 btn-primary' title='click to print report.'>Print&nbsp;<i class='fa fa-print'></i></button>
<button onclick='exportExcel(\"#resultdiv\", \"cashierreport\");' id='export-button' name='export-button' class='btn btn-sm w-25 m-1 btn-primary' title='click to export report.'>Export&nbsp;<i class='fa fa-share'></i></button>

</div>";


$userhtml .= "</div></div>";
$userhtml .= "<div id='resultdiv' name='resultdiv' class='container-fluid'>
</div>";
echo $userhtml;
