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

$loans = getAllLoans();

$userhtml = "<div class='text-center'>
			<h4>ACTIVE LOANS</h4>
            </div>";
// $userhtml .= "<div class='d-flex justify-content-end'>
// <button id='print-button' name='print-button'class='btn btn-sm m-1 btn-primary' title='click to print.'><i class='fa fa-print'></i>&nbsp;Print</button>
// <button id='export-button' class='btn btn-sm m-1 btn-info' title='click to export report'>Export&nbsp;<i class='fa fa-share'></i></button>
// </div>";
$userhtml .= "<div class='table-responsive' style='font-size: 13px'>";
$userhtml .= "<table id='resulttable' name='resulttable' class='table table-sm table-striped table-hover table-bordered'>";
$userhtml .= "<thead class='bg-light' style='font-size:12px;'>
                <tr>
                <th scope='col'>S/N</th>
                <th scope='col'>ACCOUNT\nNUMBER</th>
                <th scope='col'>ACCOUNT\nNAME</th>
                <th scope='col'>OPENING\nDATE</th>
                <th scope='col'>DUE\nDATE</th>
                <th scope='col'>PINCIPAL</th>
                <th scope='col'>PINCIPAL+\nINTEREST</th>
                <th scope='col'>INTEREST</th>
                <th>BALANCE</th>
                <th>LOAN\nSTATUS</th>
                <th scope='col'>LOAN\nDURATION</th>";
// $userhtml .= "<th scope='col'>REPAYMENT\nFREQUENCY</th>";
$userhtml .= "<th scope='col'>INT.\nMETHOD</th>
                <th scope='col'>INT.\nRATE</th>
                <th scope='col'>LOAN\nOFFICER</th>";
// $userhtml .= "<th scope='col'>BRANCH</th>";
// $userhtml .= "<th scope='col'>STATUS</th>";
$userhtml .= "</tr></thead>";
$userhtml .= "<tbody>";
if (count($loans) > 0) {
    $count = 1;
    for ($i = 0; $i < count($loans); $i++) {
        $rate = $loans[$i]["interesttype"] == "Percentage Based" || empty($loans[$i]["interesttype"]) ? $loans[$i]["interestrate"] . "%" : number_format($loans[$i]["interestrate"], 2);

        $performance = determineLoanPerformance($loans[$i]["maturitydate"]);
        $userhtml .= "<tr>";
        $userhtml .= "<td>" . $count++ . "</td>";
        $userhtml .= "<td>" . $loans[$i]["accountnumber"] . "</td>";
        $userhtml .= "<td>" . $loans[$i]["accountname"] . "</td>";
        $userhtml .= "<td>" . $loans[$i]["openingdate"] . "</td>";
        $userhtml .= "<td>" . $loans[$i]["maturitydate"] . "</td>";
        $userhtml .= "<td>" . number_format($loans[$i]["amount"], 2) . "</td>";
    $userhtml .= "<td>" . number_format(($loans[$i]["loaninterest"] + $loans[$i]["amount"]), 2) . "</td>";
    $userhtml .= "<td>" . number_format($loans[$i]["loaninterest"], 2) . "</td>";
        $userhtml .= "<td>" . number_format($loans[$i]["outstandingbalance"], 2) . "</td>";
        $userhtml .= "<td>" . $performance . "</td>";
        $userhtml .= "<td>" . $loans[$i]["loanduration"] . "</td>";
        // $userhtml .= "<td>" . $loans[$i]["interestperiod"] . "</td>";
        $userhtml .= "<td>" . $loans[$i]["interestmethod"] . "</td>";
        $userhtml .= "<td>" . $rate . "</td>";
        $userhtml .= "<td>" . $loans[$i]["loanofficer"] . "</td>";
        // $userhtml .= "<td>" . $loans[$i]["location"] . "</td>";
        // $userhtml .= "<td>" . $loans[$i]["status"] . "</td>";
        $userhtml .= "</tr>";
    }
}
$userhtml .= "</tbody>";
$userhtml .= "</table>";
echo $userhtml;
