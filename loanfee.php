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

$userhtml = "<h4 class='text-center'>LOAN FEE</h4>
<div class='card shadow p-2 bg-info text-white'>
  <form id='loanfeeform'>
    <div class='form-group row'>
      <div class='col-md-6'>
        <label for='feename' class='col-form-label'>Fee&nbsp;Name</label>
        <input type='text' class='form-control' name='feename' id='feename' placeholder='Enter fee name' title='fee name' />
      </div>
      <div class='col-md-6'>
        <label for='feemethod' class='col-form-label'>Fee&nbsp;Method</label>
        <select name='feemethod' id='feemethod' class='custom-select' title='fee method'>
          <option value='PERCENTAGE'>PERCENTAGE</option>
          <option value='FIXED'>FIXED</option>
        </select>
      </div>
      <div class='col-md-6'>
        <label for='chargebasis' class='col-form-label'>Charge&nbsp;Based&nbsp;On</label>
        <select name='chargebasis' id='chargebasis' class='custom-select' title='charged based on'>
          <option value='PRINCIPLE AMOUNT ONLY'>PRINCIPLE AMOUNT ONLY</option>
          <option value='PRINCIPLE PLUS INTEREST'>PRINCIPLE PLUS INTEREST</option>
        </select>
      </div>
      <div class='col-md-6'>
        <label for='glaccount' class='col-form-label'>GL&nbsp;Account</label>";
$userhtml .= "<select name='glaccount' id='glaccount' class='custom-select' title='GL Account'>
<option value=''>-- SELECT GL ACCOUNT --</option>";
$item = getGLIncomeAccounts();
if ($item == null) {
  $userhtml .= '<option selected>NOT AVAILABLE</option>';
} else {
  for ($i = 0; $i < count($item); $i++) {
    $userhtml .= '<option> ' . $item[$i]['accountnumber'] . " | " . $item[$i]['description'] . '</option>';
  }
}
$userhtml .= "</select></div>
    </div>   
<div class='my-2'>
<small><span class='text-danger'>*</span> Note: </small>
<ol>
  <small><li>Loan fee will be credited to the Income GL Account set here</li></small>
</ol>
</div>
    <div class='form-group'>
      <div class='d-flex justify-content-center'>
        <button type='submit' id='resetbtn' class='btn btn-sm btn-danger w-25 m-1'>Reset</button>
        <button type='submit' id='savebtn' class='btn btn-sm btn-primary w-25 m-1'>Save&nbsp;<i class='fa fa-floppy-o'></i></button>
      </div>
    </div>
  </form>
</div>";

$loanfeelist = getLoanFees();

if (count($loanfeelist) > 0) {

  $userhtml .= "<div class='container-fluid my-2'>";
  $userhtml .= "<div class='d-flex justify-content-end'>
  <button onclick='window.print();' id='print-button' class='btn btn-sm m-1 btn-primary' title='print loan fees' onclick='printResult()'>Print&nbsp;<i class='fa fa-print'></i></button>
  <button onclick='exportExcel(\"#resultdiv\", \"loanfee\");' id='export-button' class='btn btn-sm m-1 btn-info' title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
  </div>";
  $userhtml .= "<div class='table-responsive' id='resultdiv' style='font-size: 13px;'>
    <table id='resulttable' name='resulttable' class='table table-sm table-bordered table-hover text-center'>";
  $userhtml .= "<thead><tr>
<th>S/N</th>
<th>FEE&nbsp;NAME</th>
<th>FEE&nbsp;METHOD</th>
<th>CHARGE&nbsp;BASE&nbsp;ON</th>
<th>GL&nbsp;ACCOUNT</th>
</tr></thead>";
  $userhtml .= "<tbody align='center'>";
  $count = 1;
  for ($i = 0; $i < count($loanfeelist); $i++) {
    $userhtml .= "<tr>
                <td>" . $count++ . "</td>
                <td>" . $loanfeelist[$i]['feename'] . "</td>
                <td>" . $loanfeelist[$i]['feemethod'] . "</td>
                <td>" . $loanfeelist[$i]['charge_based_on'] . "</td>
                <td>" . $loanfeelist[$i]['glaccount'] . "</td>
             </tr>";
  }

  $userhtml .= "</tbody>";

  $userhtml .= "</table></div></div>";
}

echo $userhtml;
