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


$userhtml = "<div class='container-fluid' style='font-size: 13px'><h4 class='text-center text-uppercase'>no repayments</h4>
        <form class='my-2 shadow p-2 bg-info text-white' id='norepaymentform'>
        <div class='row'>
          <div class='form-group col-md-4'>
            <label for='startdate'><i class='fa fa-calendar'></i>&nbsp;Start&nbsp;date</label>
            <input type='date' name='startdate' class='form-control' id='startdate'/>
          </div>
          <div class='form-group col-md-4'>
            <label for='enddate'><i class='fa fa-calendar'></i>&nbsp;End&nbsp;date</label>
            <input type='date' name='enddate' class='form-control' id='enddate'/>
          </div>
          <div class='form-group col-md-4'>
            <label for='location'><i class='fa fa-map-marker'></i>&nbsp;Location</label>
          <select type='text' name='location' id='location' class='custom-select'>";
$item = getLocationList();

      if ($item != null) {
$userhtml .= "<option value='GENERAL'>GENERAL</option>
                <option value='" . $_SESSION["location"] . "'>" . $_SESSION["location"] . "</option>";
        foreach ($item as $key => $value) {
          if ($value != $_SESSION["location"]) {
$userhtml .= "<option value='" . $value . "'>" . $value . "</option>";
          }
        }
          }
$userhtml .= "</select>
          </div>
        </div>
        <div class='d-flex justify-content-center'>
          <button onclick='window.print();' type='button' id='print-btn' name='print-btn' class='btn btn-sm btn-primary m-1 w-25'>Print&nbsp;<i class='fa fa-print' ></i></button>
          <button type='submit' id='filterbtn' name='filterbtn' class='btn btn-sm btn-primary m-1 w-25'>Filter&nbsp;<i class='fa fa-sort' ></i></button>
          <button type='button' onclick='exportExcel(\"#resultdiv\", \"norepayment\");' id='export-button' class='btn btn-sm m-1 btn-primary w-25' title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
        </div>
          </form>
            <div class='container-fluid my-3' id='resultdiv'>";
$norepayments = getNoRepayLoans();

if(count($norepayments) > 0) {
$userhtml .= "<div class='table-responsive'>
                <table id='resulttable' name='resulttable' class='table table-sm table-bordered table-hover text-center'>";
$userhtml .= "<thead><tr>
<th>S/N</th>
<th>ACCOUNT&nbsp;NUMBER</th>
<th>ACCOUNT&nbsp;NAME</th>
<th>DUE&nbsp;DATE</th>
<th>AMOUNT</th>
<th>LOCATION</th>
<th>STATUS</th>
</tr></thead>";
$count = 1;
$userhtml .= "<tbody align='center'>";
    for($i = 0; $i < count($norepayments); $i++) {
   $userhtml .= "
    <tr>
        <td>".$count++."</td>
        <td>".$norepayments[$i]['loanaccount']."</td>
        <td>".$norepayments[$i]['accountname']."</td>
        <td>".$norepayments[$i]['duedate']."</td>
        <td>".number_format($norepayments[$i]['installmentamount'])."</td>
        <td>".$norepayments[$i]['location']."</td>
        <td>".$norepayments[$i]['status']."</td>
    </tr>";
    }
$userhtml .= "</tbody>";
$userhtml .= "</table></div>";
}

$userhtml .= "</div></div>";

echo $userhtml;
