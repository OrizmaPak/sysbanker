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


$userhtml = "<h4 class='text-center text-uppercase mb-md-4 mb-sm-1'>Loan Transaction report</h4>
        <form class='shadow p-2 bg-info text-white' id='loantransactionform'>
        <div class='row'>
            <div class='form-group col-md-6 mx-auto'>
                <label for='accountnumber'>Account&nbsp;Number</label>
                <input type='text' name='accountnumber' id='accountnumber' class='form-control' placeholder='Account number' title='Enter Loan Account Number'>
          </div>
            <div class='form-group col-md-6 mx-auto'>
                <label for='accountname'>Account&nbsp;Name</label>
                <input type='text' name='accountname' id='accountname' class='form-control' placeholder='Account Name' title='Loan Account Name'>
          </div>
        </div>
        <div class='d-flex justify-content-center'>
          <button type='submit' id='viewbtn' name='viewbtn' class='btn btn-sm btn-primary m-1 w-25'>View</button>
          <button type='button' onclick='window.print();' type='submit' id='print-btn' name='print-btn' class='btn btn-sm btn-primary m-1 w-25'>Print&nbsp;<i class='fa fa-print' ></i></button>
          <button type='button' onclick='exportExcel(\"#resultdiv\", \"viewloantransaction\");' id='export-button' name='export-button' value='Export' class='btn btn-sm w-25 m-1 btn-primary'
          title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
        </div>
          </form>
            <div class='container-fluid' id='resultdiv'></div>";

echo $userhtml;
