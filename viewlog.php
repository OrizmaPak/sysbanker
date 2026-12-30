<?php
session_start();
require_once 'scripts/FunctionsPage.php';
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
$userhtml = $userhtml .
"<div class='container-fluid'>
<h4 align='center' style='color:#003;'>TRANSACTION LOG</h4>
<div class='row shadow p-3 mb-3 rounded bg-info text-white'>

<div class='col-lg-12'>";

$userhtml .= "<div class='row'>

<div class='col-sm-6'>

<div class='form-group'><label for='day'>Start Date&#58;</label>
<input type='date' class='form-control' name='startdate' id='startdate' value='" . date("Y-m-d", strtotime("-1 month")) . "'/> </div></div>";

$userhtml .= "<div class='col-sm-6'>

<div class='form-group'><label for='day1'>End Date&#58;</label>
<input type='date' class='form-control' name='enddate' id='enddate' value='" . date("Y-m-d") . "'/> </div></div>";


$userhtml .= "</div></div>";

$userhtml .= "<div class='col-12 d-flex justify-content-center'>

<button type='submit' id='savebutton' name='savebutton' value='View' class='btn btn-sm m-1 w-25 btn-primary'
title='click to save the data.'>View</button>
<button type='button' id='print-button' name='print-button' class='btn btn-sm m-1 w-25 btn-primary'
title='click to print.' onclick='window.print();'>Print&nbsp;<i class='fa fa-print'></i></button>
<button onclick='exportExcel(\"#resultdiv\", \"viewlog\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary'
title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
</div>";

$userhtml .= "</div>";

$userhtml .= "</div>";
$userhtml .= "<div id='resultdiv' name='resultdiv' align='center''>";

$recentlog = getRecentTransactionLogs();

if ($recentlog == null) {
  $userhtml .= "<center><b>RECENT TRANSACTION LOG</b></center><br/>";
  $userhtml .= "<div class='text-center my-2'>Transaction Log is empty</div>";
} else {

  $userhtml .= "<center><b>RECENT TRANSACTION LOG</b></center><br/>";
  $userhtml .= "<div class='table-responsive'><table id='resulttable' name='resulttable' class='table table-sm table-bordered table-hover'>";
  $userhtml .= "<thead><tr>";
  $userhtml .= "<th>TIME</th>";
  $userhtml .= "<th>LOG</th>";
  $userhtml .= "</tr></thead>";
  $userhtml .= "<tbody align='center' style='color:#003;font-family:tahoma,verdana;font-size:11px;'>";
  foreach ($recentlog as $log => $value) {
    $userhtml .= "<tr>";

    $userhtml .= "<td class='text-left' style='width: 30%;'>" . $value['time'] . "</td>";

    $userhtml .= "<td class='text-left' style='width: 70%;'>" . html_entity_decode($value['log']) . "</td>";

    $userhtml .= "</tr>";
  }
  $userhtml .= "</tbody>";

  $userhtml .= "</table></div>";
  $userhtml .= "</div>";
}


$userhtml .= "</div></div></div></div>";
echo $userhtml;
