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


$userhtml = "<div class='container-fluid'><h3 style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\'; class='text-center text-uppercase'>Collections</h3>";

$userhtml .= "<div class='confirm-modal hide' id='approvalconfirm'>
    <div class='confirm-dialog'>
    <i class='fa fa-exclamation-triangle text-danger text-center fa-2x p-1'></i>
      <div class='confirm-title'>
        <h6>Are you sure you want to perform this operation&nbsp;?</h6>
        <input id='actiontype' type='hidden' />
      </div>
      <div class='confirm-actions'>
        <button onclick='closeConfirm()' class='reject-action'><i class='fa fa-times'></i>&nbsp;Cancel</button>
        <button class='accept-action' onclick='approveCollections()'>Confirm&nbsp;<i class='fa fa-check'></i></button>
      </div>
    </div>
  </div>";
logActivity("Viewed pending collections");
$collections = getCollections();
$userhtml .= "<div class='row  mx-auto shadow bg-info text-white'>
                  <div class='form-group col-md-5 p-2'>
                    <label for='collectorname'><i class='fa fa-user-circle'></i>&nbsp;Pick a collector</label>
                    <small id='loadingcollections' class='px-2 hide'><span class='spinner-border spinner-border-sm' role='status'></span>&nbsp;loading...</small>
                    <select type='text' name='collectorname' id='collectorname' class='custom-select'>
                    <option value='ALL'>ALL</option>";
$users = getUsers();
if ($users["status"]) {
  for ($i = 0; $i < count($users["data"]); $i++) {
    $userhtml .= "<option value='" . $users["data"][$i]["lastname"] . " " . $users["data"][$i]["firstname"] . "'>" . $users["data"][$i]["lastname"] . " " . $users["data"][$i]["firstname"] . "</option>";
  }
}
$userhtml .= "</select>
                  </div>
                  <div class='form-group col-md-7'>
                    <h4 class='text-white text-right pt-md-4'><i class='fa fa-money'></i>&nbsp;Total:&nbsp;<span id='collectiontotal'></span></h4>
                  </div>
             </div>";
$userhtml .= "<div id='collections-container' class='table-responsive' style='height: calc(100vh - 270px); overflow-y: auto;font-size: 13px'>";
if (count($collections) > 0) {
  $userhtml .= "<table id='resulttable' name='resulttable' class='table table-sm table-bordered table-hover text-center'>
<thead>
    <tr>
    <th>S/N</th>
    <th>Date</th>
    <th>Account&nbsp;Number</th>
    <th>Account&nbsp;Name</th>
    <th>Account&nbsp;Category</th>
    <th>Amount</th>
    <th>Description</th>
    <th>Collector</th>
    <th>Status</th>
    </tr>
</thead>";
  $userhtml .= "<tbody>";
  $total = 0;
  for ($i = 0; $i < count($collections); $i++) {
    $total += $collections[$i]['credit'];
    $accountcategory = $collections[$i]['accountname'] == null ? "NO MATCH" : $collections[$i]['accountcategory'];
    $accountname = $collections[$i]['accountname'] == null ? "NO MATCH" : $collections[$i]['accountname'];

    $userhtml .= "<tr>
                <td><input type='checkbox' name='checkbox' class='checkbox' value='" . $collections[$i]['id'] . "'/></td>
                <td>" . $collections[$i]['collectiondate'] . "</td>
                <td>" . $collections[$i]['accountnumber'] . "</td>
                <td>" . $accountname . "</td>
                <td>" . $accountcategory . "</td>
                <td>" . number_format($collections[$i]['credit'], 2) . "</td>
                <td>" . $collections[$i]['description'] . "</td>
                <td>" . $collections[$i]['username'] . "</td>
                <td>" . $collections[$i]['status'] . "</td>
             </tr>";
  }
  $userhtml .= "<tr>
                <td colspan='5' class='text-left'>TOTAL</td>
                <td>" . number_format($total, 2) . "</td>
              </tr>";
  $userhtml .= "</tbody></table>";
} else {
  $userhtml .= "<div class='text-center p-2'>There are no pending collections</div>";
}
$userhtml .= "<input type='hidden' id='totalamount' value='" . number_format($total, 2) . "'>";
$userhtml .= "</div>";
$userhtml .= "<div class='d-flex nowrap justify-content-center m-1'>
<button id='resetbtn' class='btn btn-sm btn-secondary text-white m-1 w-25'>Reset</button>
<button id='selectall' class='btn btn-sm btn-primary text-white m-1 w-25'>Select All</button>
<button id='approvebtn' class='btn btn-sm btn-success text-white m-1 w-25'>Approve</button>
<button id='declinebtn' class='btn btn-sm btn-danger text-white m-1 w-25'>Decline</button>
</div></div>";
echo $userhtml;
