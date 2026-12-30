<?php
session_start();
include 'FunctionsPage.php';
include 'sendmail.php';
include 'sendsms.php';
include 'calculateloans.php';

// if(!isset($_SESSION["username"])){
// 	exit('Please Login'); //header('Location: LoginPage.php');
// }

// generate the account number
$info = getOrganisationInfo();
$date = $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"];
$oneoffinterestamount = 0;

$reference = $info['loantransaction_prefix'] . "|" . time(); #ðŸ˜•any prefix??
list($status, $authorisingofficer) = determineLoanStatus($reference);

$fields[] = "accountnumber";
$fields[] = "accountname";
$fields[] = "customerids";
$fields[] = "openingdate";
$fields[] = "location";
$fields[] = "amount";
$fields[] = "maturitydate";
$fields[] = "loanownership";
$fields[] = "participants";
$fields[] = "loantype";
$fields[] = "loanduration";
$fields[] = "installmentamount";
$fields[] = "frequency";
$fields[] = "lcurrency";
$fields[] = "category";
$fields[] = "purpose";
$fields[] = "security";
$fields[] = "previousbranch";
$fields[] = "previousaccount";
$fields[] = "customeraccount";
$fields[] = "glaccount";
// ---
$fields[] = "glloanaccount";
$fields[] = "interestmethod";
$fields[] = "interesttype";
$fields[] = "interestperiod";
$fields[] = "connectcustomeraccount";
// ---
$fields[] = "reference";
$fields[] = "interestrate";
$fields[] = "authorisation";
$fields[] = "description";
$fields[] = "deferreddate";
$fields[] = "item";
$fields[] = "loanofficer";
$fields[] = "status";
$fields[] = "tlog";
$fields[] = "hfield";
$fields[] = "username";
$fields[] = "no_repayments";

$prefix = $info['loan_prefix'];

// get the last added account number or 000001
$loanaccountnumber = getLastLoanAccountNumber()['accountnumber'];
if ($loanaccountnumber == '') {
	$loanaccountnumber = (int)$prefix . '000000';
} else {
	$loanaccountnumber = (int)$loanaccountnumber;
}
$loanaccountnumber++;

$customer = explode("|", $_POST['customerids']);
$accountnumber = trim($customer[0]);
$accountname = trim($customer[1]);

$message = $info["companyname"] . "<br/>";
$message .= "A NEW LOAN FACILITY HAS BEEN CREATED ${$_POST['interestperiod']} <br /><br />";
$values[] = $loanaccountnumber;
$message .= "Account: " . $loanaccountnumber . "<br />";
$values[] = $accountname;
$message .= "Account Name: " . $accountname . "<br />";
$values[] = $accountnumber;
$message .= "IDS: " . $accountnumber . "<br />";
$values[] = $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"];
$message .= "OPENING DATE: " . $_POST["day"] . "/" . $_POST["month"] . "/" . $_POST["year"] . "<br />";
$values[] = $_SESSION["location"];
$message .= "Location: " . $_SESSION["location"] . "<br />";

if ($_POST["item"] != "NOT APPLICABLE") {
	$message .= "ITEM(S): " . $_POST["item"] . "<br />";
}

$values[] = $_POST["amount"];
$message .= "Amount: " . formatcurrency($_POST["amount"]) . "<br />";
// maturitydate

$values[] = date("Y-m-d", strtotime($_POST["loanduration"] . " " . $_POST["durationfactor"]));
$message .= "MATURITY DATE: " . date("d-m-Y", strtotime($_POST["loanduration"] . " " . $_POST["durationfactor"])) . "<br />";
$values[] = $_POST["loanownership"] ?? "-";
$values[] = $_POST["participants"] ?? 0;
$values[] = $_POST["loantype"];
$message .= "TYPE: " . $_POST["loantype"] . "<br />";
$values[] = $_POST["loanduration"] . ' ' . $_POST["durationfactor"] . "(s)";
$message .= "DURATION: " . $_POST["loanduration"] . " " . $_POST["durationfactor"] . "(s)" . "<br />";
if ($_POST["installmentamount"] == null || $_POST["installmentamount"] == "" || $_POST["installmentamount"] == "N/A") {
	$values[] = 0;
} else {
	$values[] = $_POST["installmentamount"];
}
$message .= "INSTALLMENT AMOUNT: " . formatcurrency($_POST["installmentamount"]) . "<br />";
$values[] = $_POST["frequency"];
$message .= "REPAYMENT FREQUENCY: " . $_POST["frequency"] . "<br />";
$values[] = $_POST["lcurrency"];
$values[] = $_POST["loanproduct"];
$message .= "CATEGORY: " . $_POST["loanproduct"] . "<br />";
$values[] = $_POST["purpose"];
$message .= "PURPOSE: " . $_POST["purpose"] . "<br />";
$values[] = $_POST["security"];
$message .= "SECURITY: " . $_POST["security"] . "<br />";

if ($_POST["previousbranch"] == null || $_POST["previousbranch"] == "") {
	$values[] = "-";
} else {
	$values[] = $_POST["previousbranch"];
}
if ($_POST["previousaccount"] == null || $_POST["previousaccount"] == "") {
	$values[] = "-";
} else {
	$values[] = $_POST["previousaccount"];
}
$values[] = trim($_POST["customeraccountnumber"]);
if ($_POST["glcashaccount"] == null || $_POST["glcashaccount"] == "") {
	$values[] = "-";
} else {
	$values[] = $_POST["glcashaccount"];
}
// NEW
// glloanaccount
$values[] = trim($_POST["glloanaccount"]);
// interestmethod
$values[] = trim($_POST["interestmethod"]);
// interesttype
$values[] = trim($_POST["interesttype"]);
// interestperiod
$values[] = trim($_POST["interestperiod"]);
// connectcustomeraccount
$values[] =  trim($_POST["customeraccount"]);
// NEW
$values[] = $reference;
$message .= "REFERENCE: " . $reference . "<br />";
$values[] = $_POST["interestrate"];
$values[] = $authorisingofficer;
$message .= "LOAN OFFICER: " . $_POST["loanofficer"] . "<br />";
$message .= "AUTHORISING OFFICER: " . $authorisingofficer . "<br />";
$message .= "ENTRY SUBMITTED BY: " . $_SESSION["username"] . "<br />";
$message .= "ADMIN HEAD EMAIL: " . $_SESSION["adminhead"] . "<br />";
$values[] = $_POST["description"];
$values[] = "2000-01-01";
$values[] = $_POST["item"];
$values[] = $_POST["loanofficer"];
$values[] = $status; # "OPEN"; // status 
$values[] = $_SESSION["username"] . " " . date("D, d M Y  H:m:s");
$values[] = "OPEN";
$values[] = $_SESSION["username"];
$values[] = ($_POST['totalrepayments'] == "N/A" || $_POST["totalrepayments"] == null || $_POST["totalrepayments"] == "") ? 0 : $_POST['totalrepayments'];

// register the loans
registerNewLoan($fields, $values);

logActivity("created a new loan facility Loan Account Number: " . $loanaccountnumber . " Principal: " . $_POST["amount"]);


if($status != "OPEN"){
    updateLoanRequest($_POST["customeraccountnumber"],"PROCESSING");
}

if ($status == "OPEN") {

updateLoanRequest($_POST["customeraccountnumber"],"APPROVED");
	// add to schedule table
	$noRepayments = ($_POST['totalrepayments'] == "N/A" || $_POST["totalrepayments"] == null || $_POST["totalrepayments"] == "") ? 0 : $_POST['totalrepayments'];
	$tlog = $_SESSION["username"] . " " . date("D, d M Y  H:m:s");
	$status = "OPEN";
	$paymentref = "-";
	$paymentdate = "";
	$frequency = $_POST['frequency'];

	// conditioned by the interest method
	$method = $_POST["interestmethod"];
	if ($method == "Flat Rate") {

		$principle = htmlentities($_POST["amount"]);
		$interestrate = htmlentities($_POST["interestrate"]);
		$frequency = htmlentities($_POST["frequency"]);
		$loanduration = htmlentities($_POST["loanduration"]);
		$durationfactor = htmlentities($_POST["durationfactor"]);
		$interesttype = $_POST["interesttype"];
		$paymentdate = '2000-01-01';

		$resp = calculateFlatrate($principle, $interestrate, $frequency, $loanduration, $durationfactor, $interesttype, $date);
		$data = $resp['data']['data'];
		$noRepayments = count($data);

		foreach ($data as $schedule) {

			$amountdue = $schedule['amount'];
			$duedate = $schedule['duedate'];

			addLoanSchedule($loanaccountnumber, $noRepayments, $duedate, $paymentdate, $paymentref, $amountdue, $status, $tlog);
		}
	} else if ($method == "Equal Installments (Reducing Balance)") {

		$principle = htmlentities($_POST["amount"]);
		$interestrate = htmlentities($_POST["interestrate"]);
		$frequency = htmlentities($_POST["frequency"]);
		$loanduration = htmlentities($_POST["loanduration"]);
		$durationfactor = htmlentities($_POST["durationfactor"]);
		$paymentdate = '2000-01-01';

		$resp = calculateReducingBalance($durationfactor, $principle, $interestrate, $frequency, $loanduration, $date);
		$data = $resp['data'];
		$noRepayments = count($data);

		foreach ($data as $schedule) {

			$amountdue = $schedule['amount'];
			$duedate = $schedule['duedate'];

			addLoanSchedule($loanaccountnumber, $noRepayments, $duedate, $paymentdate, $paymentref, $amountdue, $status, $tlog);
		}
	} else if ($method == "Interest Only") {

		$principle = htmlentities($_POST["amount"]);
		$interestrate = htmlentities($_POST["interestrate"]);
		$frequency = htmlentities($_POST["frequency"]);
		$loanduration = htmlentities($_POST["loanduration"]);
		$durationfactor = htmlentities($_POST["durationfactor"]);
		$paymentdate = '2000-01-01';
		$interesttype = $_POST["interesttype"];

		$resp = calculateInterestOnly($principle, $interestrate, $frequency, $loanduration, $durationfactor, $interesttype, $date);
		$data = $resp['data']['data'];
		$noRepayments = count($data);

		foreach ($data as $schedule) {

			$amountdue = $schedule['amount'];
			$duedate = $schedule['duedate'];

			addLoanSchedule($loanaccountnumber, $noRepayments, $duedate, $paymentdate, $paymentref, $amountdue, $status, $tlog);
		}
	} else if ($method == "One Off Interest") {
		$principle = htmlentities($_POST["amount"]);
		$interestrate = htmlentities($_POST["interestrate"]);
		$frequency = htmlentities($_POST["frequency"]);
		$loanduration = htmlentities($_POST["loanduration"]);
		$durationfactor = htmlentities($_POST["durationfactor"]);
		$interesttype = $_POST["interesttype"];
		$paymentdate = '2000-01-01';

		$resp = calculateOneOffInterest($principle, $interestrate, $frequency, $loanduration, $durationfactor, $interesttype, $date);
		$data = $resp['data']['data'];
		$oneoffinterestamount = $resp["data"]["interestamount"];
		$noRepayments = count($data);

		foreach ($data as $schedule) {

			$amountdue = $schedule['amount'];
			$duedate = $schedule['duedate'];

			addLoanSchedule($loanaccountnumber, $noRepayments, $duedate, $paymentdate, $paymentref, $amountdue, $status, $tlog);
		}
	}
}



// Consider Loan Fee
$feename = $_POST['loanfeename'] ?? null;

if (!is_null($feename)) {

	// echo "Checking Loan Fee";

	$loanfeepercent = $_POST['loanfeepercent'];
	$loanfee = getLoanFeeName($feename);

	if ($loanfee['status'] == true) {
		$loanfee = $loanfee['data'];

		// details
		$chargedBasedOn = $loanfee['charge_based_on'];
		$loanGLAccount = $loanfee['glaccount'];
		$method = $loanfee['feemethod'];

		// calulate amount
		$feeAmount = 0;
		if ($method == "FIXED") {
			$feeAmount = $loanfeepercent;
		} elseif ($method == "PERCENTAGE") {
			if ($chargedBasedOn == "PRINCIPLE AMOUNT ONLY") {
				$feeAmount = ($loanfeepercent / 100) * $_POST['amount'];
			} elseif ($chargedBasedOn == "PRINCIPLE PLUS INTEREST") {
				$interest = ($loanfeepercent / 100) * $_POST['amount'];
				$interestPrinciple = $interest + $_POST['amount'];
				$feeAmount = ($loanfeepercent / 100) * $interestPrinciple;
			}
		}

		creditGLCashAccount($info["default_incomeaccount"], $feeAmount, $status, $reference, $info, $loanaccountnumber);
		debitGLLoanAccount($loanGLAccount, $feeAmount, $status, $reference, $info, $loanaccountnumber);
	}
}


$messg = $status == "OPEN" ? "Dear Customer, <br /><br />Your Loan Transaction has been Posted." : "Dear Customer, <br /><br />Your Loan Transaction is Pending.";

$email = getUserEmailAddress($authorisingofficer, $_SESSION["location"]);
$mainadmin = getUserAdminHeadEmail($authorisingofficer, $_SESSION["location"]);

sendMail($email, "Loan Transaction", $message, "INFO", true);
sendMail($mainadmin, "Loan Transaction", $message, "INFO", true);

if ($_POST["customeraccount"] == "YES" && $status == "OPEN") {
	deposit(trim($_POST["customeraccountnumber"]), $accountname, $_POST["amount"], "POSTED", $reference, $info, $loanaccountnumber);
	creditGLCashAccount($_POST['glcashaccount'], $_POST['amount'], "POSTED", $reference, $info, $loanaccountnumber);
	debitGLLoanAccount($_POST['glloanaccount'], $_POST['amount'], "POSTED", $reference, $info, $loanaccountnumber);
}

if ($_POST["customeraccount"] == "NO" && $status == "OPEN") {
	creditGLCashAccount($_POST['glcashaccount'], $_POST['amount'], "POSTED", $reference, $info, $loanaccountnumber);
	debitGLLoanAccount($_POST['glloanaccount'], $_POST['amount'], "POSTED", $reference, $info, $loanaccountnumber);
}

//for one off interest
if ($status == "OPEN") {
	$method = $_POST["interestmethod"];

	if ($method == "One Off Interest") {
		oneOffInterestGL($_POST['default_incomeaccount'], $oneoffinterestamount, 0, $reference . "|cr|oneoff|", $info, $loanaccountnumber);
		oneOffInterestGL($_POST['glloanaccount'], 0, $oneoffinterestamount, $reference . "|db|oneoff|", $info, $loanaccountnumber);
	}
} 

debitGL($_POST["amount"], "POSTED", $accountname, $reference, $info, $loanaccountnumber);


echo $message;

// credit customer
// if linked, get the cust's acctno & acctname
function deposit($acctno, $acctname, $credit, $status, $reference, $info, $loanaccountnumber)
{
	$fields[] = "accountname";
	$fields[] = "accountnumber";
	$fields[] = "accounttag";
	$fields[] = "transactiondate";
	$fields[] = "description";
	$fields[] = "credit";
	$fields[] = "debit";
	$fields[] = "balance";
	$fields[] = "reference";
	$fields[] = "status";
	$fields[] = "whichaccount";
	$fields[] = "location";
	$fields[] = "username";
	$fields[] = "hfield";
	$fields[] = "tlog";

	$values[] = $acctname;
	$values[] = $acctno;
	$values[] = "DEPOSIT";
	$values[] = $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"];
	$values[] = "Loan to: " . $acctname . "-" . $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"] . "|" . $loanaccountnumber . "|" . $reference; #??
	$values[] = $credit;
	$values[] = 0;
	$values[] = 2; //$_POST["paymethod"] == 'Cheque' ? 2 : 3;
	$values[] = $info['customertransaction_prefix'] . "|" . "Loan|" . $loanaccountnumber . "|" . $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"] . date("H:i:s") . "" . $_SESSION["location"] . "" . $acctno;
	$values[] = $status;
	$values[] = "CUSTOMERACCOUNT";
	$values[] = $_SESSION["location"];
	$values[] = $_SESSION["username"];
	$values[] = "-";
	$values[] = $_SESSION["username"] . " " . date("D, d M Y  H:m:s");

	registerTransaction($fields, $values);

	$ctel = getSavingsFields($acctno, $_SESSION["location"], "telephone");
	if ($ctel == null || $ctel == "") {
		$ctel = getPCurrentFields($acctno, $_SESSION["location"], "telephone");
	}
	if ($ctel == null || $ctel == "") {
		$ctel = getGCurrentFields($acctno, $_SESSION["location"], "telephone");
	}
	$cbal = getTransactionBalances($acctno, $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"]);
	$messg = "CREDIT: NGN" . formatcurrency($credit) . " on Acct: " . $acctno . " Date: " . $_POST["day"] . "/" . $_POST["month"] . "/" . $_POST["year"] . " Current Bal: NGN" . formatcurrency($cbal);
	sendSMS($ctel, $messg, $info['smssenderid'],$acctno);
}

function creditGLCashAccount($account, $credit, $status, $reference, $info, $loanaccountnumber)
{

	$fields[] = "accountname";
	$fields[] = "accountnumber";
	$fields[] = "accounttag";
	$fields[] = "transactiondate";
	$fields[] = "description";
	$fields[] = "credit";
	$fields[] = "debit";
	$fields[] = "balance";
	$fields[] = "reference";
	$fields[] = "status";
	$fields[] = "whichaccount";
	$fields[] = "location";
	$fields[] = "username";
	$fields[] = "hfield";
	$fields[] = "tlog";

	$accounts = explode("|", $account);
	$values[] = trim($accounts[1]);
	$values[] = trim($accounts[0]);
	$values[] = "LOAN";

	$values[] = $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"];

	$values[] = $_POST["description"] . "|" . $loanaccountnumber . "|" . $reference;

	$values[] = $credit;
	$values[] = 0;

    $values[] = 2; //$_POST["paymethod"] == 'Cheque' ? 2 : 3;	
    $values[] = $info['gl_transaction_prefix'] . "|" . "cr" . "|" . $loanaccountnumber . "|" . $reference . "|" . time();
	$values[] = $status;
	$values[] = "GLACCOUNT";
	$values[] = $_SESSION["location"];
	$values[] = $_SESSION["username"];
	$values[] = "-";
	$values[] = $_SESSION["username"] . " " . date("D, d M Y  H:m:s");

	registerTransaction($fields, $values);
}

function debitGLLoanAccount($account, $debit, $status, $reference, $info, $loanaccountnumber)
{
	$fields[] = "accountname";
	$fields[] = "accountnumber";
	$fields[] = "accounttag";
	$fields[] = "transactiondate";
	$fields[] = "description";
	$fields[] = "credit";
	$fields[] = "debit";
	$fields[] = "balance";
	$fields[] = "reference";
	$fields[] = "status";
	$fields[] = "whichaccount";
	$fields[] = "location";
	$fields[] = "username";
	$fields[] = "hfield";
	$fields[] = "tlog";

	$accounts = explode("|", $account);
	$values[] = trim($accounts[1]);
	$values[] = trim($accounts[0]);
	$values[] = "LOAN";

	$values[] = $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"];

	$values[] = $_POST["description"] . "|" . $loanaccountnumber . "|" . $reference;

	$values[] = 0;
	$values[] = $debit;

	$values[] = 2; //$_POST["paymethod"] == 'Cheque' ? 2 : 3;
	$values[] = $info['gl_transaction_prefix'] . "|" . "db" . "|" . $loanaccountnumber . "|" . $reference . "|" . time();
	$values[] = $status;
	$values[] = "GLACCOUNT";
	$values[] = $_SESSION["location"];
	$values[] = $_SESSION["username"];
	$values[] = "-";
	$values[] = $_SESSION["username"] . " " . date("D, d M Y  H:m:s");

	registerTransaction($fields, $values);
}

function debitGL($debit, $status, $accountname, $reference, $info, $loanaccountnumber)
{
	$fields[] = "accountname";
	$fields[] = "accountnumber";
	$fields[] = "accounttag";
	$fields[] = "transactiondate";
	$fields[] = "description";
	$fields[] = "credit";
	$fields[] = "debit";
	$fields[] = "balance";
	$fields[] = "reference";
	$fields[] = "status";
	$fields[] = "whichaccount";
	$fields[] = "location";
	$fields[] = "username";
	$fields[] = "hfield";
	$fields[] = "tlog";

	$values[] = trim($reference) . "|" . $loanaccountnumber;
	$values[] = "DFAR";
	// if($_POST["item"] == "NOT APPLICABLE"){
	$values[] = "LOAN";
	// }else{
	// 	$values[] = "LOAN SALES";
	// }

	$values[] = $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"];

	if ($_POST["item"] == "NOT APPLICABLE") {
		$values[] = "Cash Loan to: " . $accountname . "|" . $loanaccountnumber . "|" . $reference;
	} else {
		$values[] = "loan item: " . $_POST["item"] . " " . $accountname . "|" . $loanaccountnumber . "|" . $reference;
	}

	$values[] = 0;
	$values[] = $debit;

	$values[] = 2; //$_POST["paymethod"] == 'Cheque' ? 2 : 3;
	$values[] = $ref = $info['gl_transaction_prefix'] . "|" . "loan" . "|" . $loanaccountnumber . "|" . $reference;
	$values[] = "POSTED";
	$values[] = "GLACCOUNT";
	$values[] = $_SESSION["location"];
	$values[] = $_SESSION["username"];
	$values[] = "-";
	$values[] = $_SESSION["username"] . " " . date("D, d M Y  H:m:s");

	registerTransaction($fields, $values);
}

function determineLoanStatus($ref)
{
	$password = $_POST['password'];
	$authorized = $_POST['authorized']; // LATER, NOW
	// get the user's username
	$username = $_SESSION['username'];
	// get adminhead
	$adminHead = getAdminHead($username);


	if ($authorized == "NOW") {

		if (verifySupervisor($adminHead['adminheademail'], $password, $_POST["location"]) == 0) {
			return ["OPEN", $adminHead['adminheademail']];
		} elseif (verifySupervisor($adminHead['adminhead'], $password, $_POST["location"]) == 0) {
			return ["OPEN", $adminHead['adminhead']];
		} else {
			exit("Invalid Supervisor Credentials");
		}
	} else {
		// LATER
		$messg = "Transaction with reference number $ref is awaiting your approval.";
		sendMail($adminHead['adminheademail'], "Approve Transaction", $messg);
		return ["NOT APPROVED", "NOT YET APPROVED"];
	}
}

function oneOffInterestGL($account, $credit, $debit, $reference, $info, $loanaccountnumber)
{
	$fields[] = "accountname";
	$fields[] = "accountnumber";
	$fields[] = "accounttag";
	$fields[] = "transactiondate";
	$fields[] = "description";
	$fields[] = "credit";
	$fields[] = "debit";
	$fields[] = "balance";
	$fields[] = "reference";
	$fields[] = "status";
	$fields[] = "whichaccount";
	$fields[] = "location";
	$fields[] = "username";
	$fields[] = "hfield";
	$fields[] = "tlog";

	$accounts = explode("|", $account);
	$values[] = trim($accounts[1]);
	$values[] = trim($accounts[0]);
	$values[] = "LOAN";

	$values[] = $_POST["year"] . "-" . $_POST["month"] . "-" . $_POST["day"];

	$values[] = $_POST["description"] . "|" . $loanaccountnumber . "|" . $reference;

	$values[] = $credit;
	$values[] = $debit;

	$values[] = 2;
	$values[] = $info['gl_transaction_prefix'] . "|" . "oneoffinterest" . "|" . $loanaccountnumber . "|" . $reference;
	$values[] = "POSTED";
	$values[] = "GLACCOUNT";
	$values[] = $_SESSION["location"];
	$values[] = $_SESSION["username"];
	$values[] = "-";
	$values[] = $_SESSION["username"] . " " . date("D, d M Y  H:m:s");

	registerTransaction($fields, $values);
}
