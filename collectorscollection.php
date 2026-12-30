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
$collectorname = trim($_POST["collector"]) == "ALL" ? "%" : htmlentities($_POST["collector"]);

$collections = getCollectorsPendingCollection($collectorname);
$userhtml = "";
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
        $accountname = $collections[$i]['accountname'] == null ? "Account Does not Exist" : $collections[$i]['accountname'];
        $accountcategory = $collections[$i]['accountcategory'] == null ? "Account Does not Exist" : $collections[$i]['accountcategory'];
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
    $userhtml .= "</div>";
} else {
    if (trim($_POST["collector"]) != "ALL") {
        $userhtml .= "<div class='text-center p-2'>Field Agent " . $_POST["collector"] . " currently has no pending collection</div>";
    } else {
        $userhtml .= "<div class='text-center p-2'>There are no pending collections</div>";
    }
}
$userhtml .= "<input type='hidden' id='totalamount' value='" . number_format($total, 2) . "'>";
$userhtml .= "</div>";
echo $userhtml;
