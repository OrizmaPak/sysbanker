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


$userhtml = "<h4 class='text-center'>LOAN REPORTS BY CLASSIFICATION</h4>
<div class='card shadow px-2 py-1 bg-info text-white'>
    <div class='form-group row'>
      <div class='col-md-6'>
        <label for='reporttype' class='col-form-label'>Report&nbsp;Type</label>
        <select name='reporttype' id='reporttype' class='custom-select' title='select report type'>
            <option value=''>-- select report type --</option>
            <option value='LENDING MODEL'>LENDING MODEL</option>
            <option value='BREAKDOWN OF OTHER LOANS'>BREAKDOWN OF OTHER LOANS</option>
            <option value='SUMMARY OF LOAN CLASSIFICATTION'>SUMMARY OF LOAN CLASSIFICATTION</option>
            <option value='SUMMARY OF NON PERFORMING LOANS'>SUMMARY OF NON PERFORMING LOANS</option>
            <option value='SECTORIAL ANALYSIS OF LOANS AND ADVANCES'>SECTORIAL ANALYSIS OF LOANS AND ADVANCES</option>
        </select>
      </div>
      <div class='col-md-6'>
        <label for='date' class='col-form-label'>Report At</label>
        <input type='date' class='form-control' name='date' id='date' title='Select date' value='" . date("Y-m-d") . "' />
      </div>
    </div>  
    <div class='form-group'>
      <div class='d-flex justify-content-center'>
      <button id='savebutton' name='savebutton' class='btn btn-sm w-25 mx-1 btn-primary'
      title='click to save the data.'>View</button>
      
      <button onclick='window.print();' id='print-button' name='print-button' class='btn btn-sm w-25 mx-1 btn-primary'
      title='click to print.'>Print&nbsp;<i class='fa fa-print'></i></button>
      
      <button id='export-button' onclick='exportExcel(\"#resultdiv\", \"loanclassification\");' name='export-button' class='btn btn-sm w-25 mx-1 btn-primary'
      title='click to export data.'>Export&nbsp;<i class='fa fa-share'></i></button>
      </div>
    </div>
</div>";
$userhtml .= "<div id='resultdiv' name='resultdiv'>";

echo $userhtml;
