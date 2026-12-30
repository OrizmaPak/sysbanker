<?php
session_start();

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

echo "<div class='container-fluid'>
<h4 class='text-center'>SERVICE USAGE REPORT</h4>
<button id='backbtn' class='btn btn-sm btn-dark m-1'>&larr;&nbsp;Back</button>
<div class='row p-2 bg-info text-white'>
<div class='form-group col-6'> 
  <label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start Date&#58;</label>
  <input type='date' class='form-control' name='startdate' id='startdate' value='" . date("Y-m-d", strtotime("-1 month")) . "'/> 
</div>

<div class='form-group col-6'>
  <label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End Date&#58;</label>
  <input type='date' class='form-control' name='enddate' id='enddate' value='" . date("Y-m-d") . "'/>
</div>
<div class='col-12 d-flex justify-content-center'>
<button type='submit' id='savebutton' name='savebutton' value='View' class='btn btn-sm m-1 w-25 btn-primary'
title='click to save the data.'>View</button>
<button onclick='window.print();' type='button' id='print-button' name='print-button' class='btn btn-sm m-1 w-25 btn-primary'
title='click to print.''>Print&nbsp;<i class='fa fa-print'></i></button>

<button type='button' onclick='exportExcel(\"#resultdiv\", \"servicestats\");' id='export-button' name='export-button' class='btn btn-sm m-1 w-25 btn-primary'
title='click to export data.'>Export&nbsp;<i class='fa fa-share'></i></button>
</div>
</div>
<div id='resultdiv'></div>
</div>";

?>