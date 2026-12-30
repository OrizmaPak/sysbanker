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


$valuesArray = ["BEGINNING OF MONTH", "MID MONTH", "THIRD WEEK", "END OF MONTH"];
$oddata = getInterestChargesSettings("OD");
$loandata = getInterestChargesSettings("LOAN");
$savingsdata = getInterestChargesSettings("SAVINGS");
$maintenancedata = getInterestChargesSettings("MAINTENANCE");

function determineExecutionDate($date, $time)
{
  $month = date("F", strtotime("this month"));
  $year = date("Y");
  $monthnum = date("m");
  $endday = "";
  switch ($month) {
    case 'April':
    case 'June':
    case 'September':
    case 'November':
      $endday = 30;
      break;
    case 'February':
      $leap = date("m", strtotime("29 February " . $year));
      $endday = $leap == "03" ? 28 : 29;
      break;
    default:
      $endday = 31;
  }

  if ($date == "BEGINNING OF MONTH") return "$year-$monthnum-01 " . $time;
  if ($date == "END OF MONTH") return "$year-$monthnum-$endday " . $time;
  if ($date == "MID MONTH") return "$year-$monthnum-" . round($endday / 2) . " " . $time;
  if ($date == "THIRD WEEK") return "$year-$monthnum-21 " . $time;
}

$userhtml = '<h4 class="text-center">INTEREST/CHARGES CALCULATION SETTINGS</h4>
<div class="shadow mt-5 mb-3">
<div class="text-center p-2">Set the date and time for calculating interest and charges</div>
  <div class="list-group">
    <div class="list-group-item flex-column align-items-start px-2">
      <div class="d-flex w-100 justify-content-between align-items-center flex-wrap">
        <div class="w-25">Savings Interest</div>
        <div><small class="text-primary">* Execution time: </small><br/>' . determineExecutionDate($savingsdata["execution_date"], $savingsdata["execution_time"]) . '</div>
        <div class="form-group d-flex my-2">';
$userhtml .= '<select name="savingsdate" id="savingsdate" class="custom-select mx-1 datepicker" disabled>';
foreach ($valuesArray as $value => $val) {
  if ($val == $savingsdata["execution_date"]) {
    $userhtml .= '<option value="' . $val . '" selected>' . $val . '</option>';
  } else {
    $userhtml .= '<option value="' . $val . '">' . $val . '</option>';
  }
}
$userhtml .= '<input type="time" name="savingstime" id="savingstime" class="form-control mx-1 datepicker" value="' . $savingsdata["execution_time"] . '" disabled/>
        </div>
        <div class="custom-control custom-switch">';
$automatesavings = $savingsdata["automated"] == "YES" ? "checked" : null;
$userhtml .= '<input type="checkbox" class="custom-control-input" id="automatesavingsinterest" name="automatesavingsinterest" ' . $automatesavings . '/>
          <label class="custom-control-label" style="cursor: pointer;" for="automatesavingsinterest">Automate</label>
        </div>
      </div>
    </div>
    <div class="list-group-item flex-column align-items-start px-2">
      <div class="d-flex w-100 justify-content-between align-items-center flex-wrap">
        <div class="w-25">maintenance Charge</div>
        <div><small class="text-primary">* Execution time: </small><br/>' .  determineExecutionDate($maintenancedata["execution_date"], $maintenancedata["execution_time"]) . '</div>
        <div class="form-group d-flex my-2">';
$userhtml .= '<select name="maintenancedate" id="maintenancedate" class="custom-select mx-1 datepicker" disabled >';
foreach ($valuesArray as $value => $val) {
  if ($val == $maintenancedata["execution_date"]) {
    $userhtml .= '<option value="' . $val . '" selected>' . $val . '</option>';
  } else {
    $userhtml .= '<option value="' . $val . '">' . $val . '</option>';
  }
}
$userhtml .= '</select>
<input type="time" name="maintenancetime" id="maintenancetime" class="form-control mx-1 datepicker" value="' . $maintenancedata["execution_time"] . '" disabled />
        </div>
        <div class="custom-control custom-switch">';
$automatemaintenance = $maintenancedata["automated"] == "YES" ? "checked" : null;
$userhtml .= '<input type="checkbox" class="custom-control-input" id="automatemaintenance" name="automatemaintenance" ' . $automatemaintenance . '/>
          <label class="custom-control-label" style="cursor: pointer;" for="automatemaintenance">Automate</label>
        </div>
      </div>
    </div>
    <div class="list-group-item flex-column align-items-start px-2">
      <div class="d-flex w-100 justify-content-between align-items-center flex-wrap">
        <div class="w-25">OD Interest</div>
        <div><small class="text-primary">* Execution time: </small><br/>' .  determineExecutionDate($oddata["execution_date"], $oddata["execution_time"]) . '</div>
        <div class="form-group d-flex my-2">';
$userhtml .= '<select name="odinterestdate" id="odinterestdate" class="custom-select mx-1 datepicker" value="' . $oddata["execution_time"] . '"  disabled >';
foreach ($valuesArray as $value => $val) {
  if ($val == $oddata["execution_date"]) {
    $userhtml .= '<option value="' . $val . '" selected>' . $val . '</option>';
  } else {
    $userhtml .= '<option value="' . $val . '">' . $val . '</option>';
  }
}
$userhtml .= '</select>
<input type="time" name="odinteresttime" id="odinteresttime" class="form-control mx-1 datepicker" value="' . $oddata["execution_time"] . '"  disabled />
        </div>
        <div class="custom-control custom-switch">';
$automateod = $oddata["automated"] == "YES" ? "checked" : null;
$userhtml .= '<input type="checkbox" class="custom-control-input" id="automateodinterest" name="automateodinterest" ' . $automateod . '/>
          <label class="custom-control-label" style="cursor: pointer;" for="automateodinterest">Automate</label>
        </div>
      </div>
    </div>
    <div class="list-group-item flex-column align-items-start px-2">
      <div class="d-flex w-100 justify-content-between align-items-center flex-wrap">
        <div class="w-25">Loan Repayments<br/><small class="text-danger" style="font-size: 10px;">*&nbsp;Only for loans connected to customer account</small></div>
        <div><small class="text-primary">* Execution time: </small><br/>' .  determineExecutionDate($loandata["execution_date"], $loandata["execution_time"]) . '</div>
        <div class="form-group d-flex my-2">';
$userhtml .= '<select name="loaninterestdate" id="loaninterestdate" class="custom-select mx-1 datepicker" disabled />';
foreach ($valuesArray as $value => $val) {
  if ($val == $loandata["execution_date"]) {
    $userhtml .= '<option value="' . $val . '" selected>' . $val . '</option>';
  } else {
    $userhtml .= '<option value="' . $val . '">' . $val . '</option>';
  }
}
$userhtml .= '<input type="time" name="loaninteresttime" id="loaninteresttime" class="form-control mx-1 datepicker" value="' . $loandata["execution_time"] . '" disabled />
        </div>
        <div class="custom-control custom-switch">';
$automateloan = $loandata["automated"] == "YES" ? "checked" : null;
$userhtml .= '<input type="checkbox" class="custom-control-input" id="automateloaninterest" name="automateloaninterest" ' . $automateloan . '/>
          <label class="custom-control-label" style="cursor: pointer;" for="automateloaninterest">Automate</label>
        </div>
      </div>
    </div>
  </div>
</div>
<div class="d-flex justify-content-center flex-wrap">
  <button id="editall" class="btn btn-sm btn-secondary m-2">Edit&nbsp;<i class="fa fa-pencil"></i></button>
  <button id="savebtn" class="btn btn-sm btn-primary m-2">Save&nbsp;Changes&nbsp;<i class="fa fa-floppy-o"></i></button>
</div>';
echo $userhtml;
