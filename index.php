<?php
session_start();
date_default_timezone_set("Africa/Lagos");
include 'scripts/FunctionsPage.php';
if (!isset($_SESSION["username"]) || $_SESSION["username"] == null) {
  header('Location: login.php');
  exit;
}
$isSuperadmin = strcasecmp(trim($_SESSION['username'] ?? ''), 'superadmin@gmail.com') === 0;
$isMarketer = strcasecmp(trim($_SESSION['userrole'] ?? ''), 'Marketer') === 0;
$permissionData = getUserPermissions($_SESSION['username']);
$access = array_map('trim', explode(',', $permissionData['userpermissions'] ?? ''));
$canPostMarketer = $isSuperadmin || in_array('MARKETER POST DEPOSIT', $access, true);
$canViewDeposits = $isSuperadmin || in_array('MARKETER VIEW DEPOSITS', $access, true);
$canViewMarketer = $canPostMarketer || $canViewDeposits;
?>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sysbanker EE</title>
  <link rel="stylesheet" href="css/bootstrap.min.css" />
  <link rel="stylesheet" href="css/toastr.css" />
  <link rel="stylesheet" href="css/fontawesome/css/font-awesome.min.css" />
  <link rel="stylesheet" href="css/Chart.min.css" />
  <link rel="stylesheet" href="css/main.css" />
  <link rel="stylesheet" href="css/datatables.min.css" />
  <link rel="stylesheet" href="css/buttons.dataTables.min.css" />
  <link rel="stylesheet" href="css/datatables.min.css" />
  <link rel="stylesheet" href="css/buttons.bootstrap4.min.css" />
  <link rel="stylesheet" href="css/workspace.css?v=19" />
  <link rel="stylesheet" href="css/seasonal.css?v=5" />
  <script src="js/seasonal.js?v=1"></script>
</head>

<body class="bg-light">
  <div class="hide" data-app="<?= getOrganisationInfo()['apikey'] ?>"></div>
  <div class="confirm-logout-modal hide shadow">
    <div class="confirm-dialog mx-2">
      <i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
      <div class="confirm-title">
        <h6>Sign out? Unsaved changes will be lost.</h6>
      </div>
      <div class="confirm-actions">
        <button onclick="closeLogout()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
        <button onclick="closeLogout()" class="accept-action" id="confirm-logout">Confirm&nbsp;<i class="fa fa-check"></i></button>
      </div>
    </div>
  </div>
  <div class="confirm-notification-modal hide">
    <div class="confirm-dialog">
      <i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
      <div class="confirm-title">
        <h6>Are you sure you want to perform this operation ?</h6>
      </div>
      <div class="confirm-actions">
        <button onclick="closeNotificationConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
        <button onclick="closeNotificationConfirm()" class="accept-action" id="confirm-btn">Confirm&nbsp;<i class="fa fa-check"></i></button>
      </div>
    </div>
  </div>
  <nav class="navbar bg-primary d-flex justify-content-between fixed-top shadow border-bottom mx-0 px-0">
    <input type='hidden' id='itemreference' />
    <input type='hidden' id='itemstatus' />
    <input type='hidden' id='which' />
    <div>
      <button aria-label="Toggle navigation" id="menutoggle-btn" class="btn btn-transparent pl-1 pr-0 mx-0" onclick="toggleWorkspaceNavigation()">
        <i id="menutoggle" class="fa fa-bars text-white" style="cursor: pointer; font-size: 25px;"></i>
      </button>
    </div>
    <div class="text-white font-weight-bold">
      <h5 class="sb-brand"><i class="fa fa-bank" aria-hidden="true"></i> <span class="sb-brand-name"><span class="sb-brand-letter">S</span>ysbanker</span> <b>EE</b></h5>
    </div>
    <div class="left-nav-items">
      <div class="btn-group">
        <button class="btn btn-transparent text-white" title="Search" aria-label="Search" onclick="toggleSearch()">
          <i class="fa fa-search"></i>
        </button>
        <button id="notification-btn" aria-label="Notifications" aria-haspopup="true" class="btn btn-transparent" data-toggle="dropdown" data-placement="bottom" title="Notifications">
          <i class="fa fa-bell-o text-white" style="font-size: 20px;"></i>
          <span id="badge-indicator" class="text-white badge-pill badge-danger px-1 d-none"></span>
        </button>
        <div class="dropdown-menu dropdown-menu-right bg-white m-0 p-0" id='notifications-container'></div>
      </div>
      <div class="btn-group">
        <button type="button" class="btn btn-transparent dropdown-toggle" data-toggle="dropdown" aria-label="User account" aria-haspopup="true" title="User Account">
          <i class="fa fa-user text-white"></i>
        </button>
        <?php
        // Permissions are loaded from the signed-in user's backend record.
        ?>
        <div class="dropdown-menu dropdown-menu-right account-menu"><div class="account-heading">Account</div>
          <?php if ($_SESSION['userrole'] == "Admin") { ?><a class="dropdown-item px-1" id="manageuser" name="manageuser" style="cursor: pointer;"><i class="fa fa-user-plus"></i>&nbsp;User</a><?php } ?>
          <a class="dropdown-item px-1" id="changepassword" name="changepassword" style="cursor: pointer;"><i class="fa fa-key"></i>&nbsp;Change Password </a>
          <div class="dropdown-divider"></div>
          <a class="dropdown-item px-1" id="logout" style="cursor: pointer;" onclick="alertLogout()"><i class="fa fa-sign-out"></i>&nbsp;Log Out</a>
        </div>
      </div>
    </div>
  </nav>
  <div class="body" style="padding-top: 50px;">
    <div class="sidebar bg-primary">
      <div class="sidebar-content-wrapper">
        <?php
        $displayName = trim(($_SESSION["firstname"] ?? "") . " " . ($_SESSION["lastname"] ?? ""));
        $initials = strtoupper(substr($_SESSION["firstname"] ?? "", 0, 1) . substr($_SESSION["lastname"] ?? "", 0, 1));
        $locationName = $_SESSION["location"] ?? "";
        ?>
        <div class="sidebar-profile">
          <div class="profile-avatar" aria-hidden="true"><?= htmlspecialchars($initials ?: "U", ENT_QUOTES, "UTF-8") ?></div>
          <div class="profile-details">
            <span class="profile-name"><?= htmlspecialchars($displayName, ENT_QUOTES, "UTF-8") ?></span>
            <span class="sidebar-location"><i class="fa fa-map-marker" aria-hidden="true"></i> <?= htmlspecialchars($locationName, ENT_QUOTES, "UTF-8") ?></span>
          </div>
        </div>
        <?php if ($_SESSION["userrole"] == "Admin"): ?>
          <div class="location-switcher">
            <label for="officelocation">WORKING LOCATION</label>
            <div class="location-controls">
              <select class="custom-select" id="officelocation">
                <option value="<?= htmlspecialchars($locationName, ENT_QUOTES, "UTF-8") ?>"><?= htmlspecialchars($locationName, ENT_QUOTES, "UTF-8") ?></option>
                <?php foreach ((getLocationList() ?: []) as $location): ?>
                  <?php if ($location != $locationName): ?>
                    <option value="<?= htmlspecialchars($location, ENT_QUOTES, "UTF-8") ?>"><?= htmlspecialchars($location, ENT_QUOTES, "UTF-8") ?></option>
                  <?php endif; ?>
                <?php endforeach; ?>
              </select>
              <button class="location-apply" type="button" onclick="changeLocation()" aria-label="Apply selected location" title="Apply selected location"><i class="fa fa-arrow-right" aria-hidden="true"></i></button>
            </div>
          </div>
        <?php endif; ?>
        <?php if ($canViewMarketer): ?>
        <div class="marketer-module" role="tablist">
          <div class="card-header" role="tab"><a class="d-flex justify-content-between" data-toggle="collapse" href="#marketer-deposit-nav" aria-expanded="false" aria-controls="marketer-deposit-nav"><p class="text-white"><i class="fa fa-chevron-right"></i> Marketer Deposits</p><i class="fa fa-briefcase text-white p-1"></i></a></div>
          <nav class="deposit-nav collapse" id="marketer-deposit-nav" aria-label="Marketer Deposits">
            <?php if ($canPostMarketer): ?><button type="button" data-page="post"><i class="fa fa-plus-circle"></i> Post Deposit</button><?php endif; ?>
            <?php if ($canViewDeposits): ?><button type="button" data-page="view"><i class="fa fa-list-alt"></i> View Deposits</button><?php endif; ?>
          </nav>
        </div>
        <?php endif; ?>

        <?php if (!$isMarketer): ?><div>
          <li id="dashboard" class="currentnav" name="overview" style="font-size: 14px;">&nbsp;&nbsp;&nbsp;Dashboard&nbsp;<i class="fa fa-tachometer pull-right mr-3" style="font-size: 16px;"></i></li>
        </div><?php endif; ?>

        <div id="section14" role="tablist" aria-multiselectable="true">

          <?php if ($_SESSION['userrole'] == "Admin") { ?>

            <div class="card-header pb-0" role="tab" id="adminsection">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#adminsection" href="#adminsectioncontent" aria-expanded="true" aria-controls="adminsectioncontent">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Administration</p>
                <i class="fa fa-user-circle text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="adminsectioncontent" class="collapse in bg-primary" role="tabpanel">
            <?php if ($_SESSION['userrole'] == "Admin") { ?><li id="registersysbankereeusers" name="registersysbankereeusers"><i class="fa fa-square"></i>&nbsp;Register&nbsp;Sysbanker&nbsp;EE&nbsp;Users</li><?php } ?>
            <?php if ($_SESSION['userrole'] == "Admin") { ?><li id="organisationinfo" name="organisationinfo"><i class="fa fa-square"></i>&nbsp;Organisation&nbsp;Info</li><?php } ?>
            <?php if ($_SESSION['userrole'] == "Admin") { ?><li id="permissionsettings" name="permissionsettings"><i class="fa fa-square"></i>&nbsp;Permission&nbsp;Settings</li><?php } ?>
            <?php if ($_SESSION['userrole'] == "Admin") { ?><li id="users" name="users"><i class="fa fa-square"></i>&nbsp;Admin Panel</li><?php } ?>
            <?php if ($_SESSION['userrole'] == "Admin") { ?><li id="activitylog" name="activitylog"><i class="fa fa-square"></i>&nbsp;Users Activity Log</li><?php } ?>
          </div>
        </div>

        <?php
        function checkPermissions($actions, $access)
        {
          $result = [];
          foreach ($actions as $action) {
            if (in_array($action, $access)) $result[] = $action;
          }
          return $result;
        }
        ?>

        <div id="section1" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD BORROWERS", "VIEW INDIVIDUAL BORROWERS", "VIEW CORPORATE BORROWERS", "ADD BORROWER GROUP", "VIEW BORROWER GROUPS", "SEND EMAIL TO ALL BORROWERS", "SEND SMS TO ALL BORROWERS"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section1">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section1" href="#section1content" aria-expanded="true" aria-controls="section1content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Borrowers</p>
                <i class="fa fa-users text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section1content" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD BORROWERS", $access)) { ?><li id="addborrowers" name="addborrowers"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Borrowers</li><?php } ?>
            <?php if (in_array("VIEW INDIVIDUAL BORROWERS", $access)) { ?><li id="viewborrowers" name="viewborrowers"><i class="fa fa-square"></i>&nbsp;View&nbsp;Individual&nbsp;Borrowers</li><?php } ?>
            <?php if (in_array("VIEW CORPORATE BORROWERS", $access)) { ?><li id="viewcorperateborrowers" name="viewcorperateborrowers"><i class="fa fa-square"></i>&nbsp;View&nbsp;Corporate&nbsp;Borrowers</li><?php } ?>
            <?php if (in_array("ADD BORROWER GROUP", $access)) { ?><li id="addborrowergroup" name="addborrowergroup"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Borrower&nbsp;Group</li><?php } ?>
            <?php if (in_array("VIEW BORROWER GROUPS", $access)) { ?><li id="viewborrowergroup" name="viewborrowergroup"><i class="fa fa-square"></i>&nbsp;View&nbsp;Borrower&nbsp;Groups</li><?php } ?>
            <?php if (in_array("VIEW BORROWER GROUPS", $access)) { ?><li id="borrowerloandetail" name="borrowerloandetail"><i class="fa fa-square"></i>&nbsp;Borrower&nbsp;/&nbsp;Loan&nbsp;/&nbsp;Details</li><?php } ?>
            <?php if (in_array("SEND EMAIL TO ALL BORROWERS", $access)) { ?><li id="emailtoallborrowers" name="emailtoallborrowers"><i class="fa fa-square"></i>&nbsp;Send&nbsp;Email&nbsp;to&nbsp;All&nbsp;Borrowers</li><?php } ?>
            <?php if (in_array("SEND SMS TO ALL BORROWERS", $access)) { ?><li id="smstoallborrowers" name="smstoallborrowers"><i class="fa fa-square"></i>&nbsp;Send&nbsp;SMS&nbsp;to&nbsp;All&nbsp;Borrowers</li><?php } ?>
          </div>
        </div>

        <div id="section2" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD LOANS", "VIEW ALL LOANS", "LOAN TRANSACTION REPORT", "LOAN FEE", "DUE LOANS", "MISSED REPAYMENTS", "LOANS IN ARREARS", "PAST MATURITY DATE", "NO REPAYMENTS", "PRINCIPAL OUTSTANDING", "1 MONTH LATE LOANS", "3 MONTHS LATE LOANS", "GUARANTORS", "DIRECTORS", "APPROVE LOANS"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section2">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section2" href="#section2content" aria-expanded="true" aria-controls="section2content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Loans</p>
                <i class="fa fa-balance-scale text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section2content" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD LOANS", $access)) { ?><li id="addloan" name="addloan"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Loan</li><?php } ?>
            <?php if (in_array("VIEW ALL LOANS", $access)) { ?><li id="viewallloans" name="viewallloans"><i class="fa fa-square"></i>&nbsp;View&nbsp;Active&nbsp;Loans</li><?php } ?>
            <!-- <?php if (in_array("VIEW ALL LOANS", $access)) { ?><li id="loanofficerscommission" name="loanofficerscommission"><i class="fa fa-square"></i>&nbsp;Loan&nbsp;Officers&nbsp;Commission</li><?php } ?> -->
            <?php if (in_array("LOAN TRANSACTION REPORT", $access)) { ?><li id="viewloantransactions" name="viewloantransactions"><i class="fa fa-square"></i>&nbsp;Loan&nbsp;Transaction&nbsp;Report</li><?php } ?>

            <?php if (in_array("LOAN CLASSIFICATION REPORT", $access)) { ?><li id="loanclassification" name="loanclassification"><i class="fa fa-square"></i>&nbsp;Loan&nbsp;Classification&nbsp;Report</li><?php } ?>

            <?php if (in_array("LOAN FEE", $access)) { ?><li id="loanfee" name="loanfee"><i class="fa fa-square"></i>&nbsp;Loan&nbsp;Fee</li><?php } ?>
            <?php if (in_array("DUE LOANS", $access)) { ?><li id="dueloans" name="dueloans"><i class="fa fa-square"></i>&nbsp;Due&nbsp;Loans</li><?php } ?>
            <?php if (in_array("MISSED REPAYMENTS", $access)) { ?><li id="missedrepayments" name="missedrepayments"><i class="fa fa-square"></i>&nbsp;Missed&nbsp;Repayments</li><?php } ?>
            <!-- <?php if (in_array("LOANS IN ARREARS", $access)) { ?><li id="loansinarrears" name="loansinarrears"><i class="fa fa-square"></i>&nbsp;Loans&nbsp;in&nbsp;Arrears</li><?php } ?> -->
            <?php if (in_array("PAST MATURITY DATE", $access)) { ?><li id="pastmaturitydate" name="pastmaturitydate"><i class="fa fa-square"></i>&nbsp;Past&nbsp;Maturity&nbsp;Date</li><?php } ?>
            <?php if (in_array("NO REPAYMENTS", $access)) { ?><li id="norepayments" name="norepayments"><i class="fa fa-square"></i>&nbsp;No&nbsp;Repayments</li><?php } ?>
            <!-- <?php if (in_array("PRINCIPAL OUTSTANDING", $access)) { ?><li id="principaloutstanding" name="principaloutstanding"><i class="fa fa-square"></i>&nbsp;Principal&nbsp;Outstanding</li><?php } ?> -->
            <!-- <?php if (in_array("1 MONTH LATE LOANS", $access)) { ?><li id="onemonthlateloans" name="onemonthlateloans"><i class="fa fa-square"></i>&nbsp;1&nbsp;Month&nbsp;Late&nbsp;Loans</li><?php } ?> -->
            <!-- <?php if (in_array("3 MONTHS LATE LOANS", $access)) { ?><li id="threemonthslateloans" name="threemonthslateloans"><i class="fa fa-square"></i>&nbsp;3&nbsp;Months&nbsp;Late&nbsp;Loans</li><?php } ?> -->
            <?php if (in_array("GUARANTORS", $access)) { ?><li id="guarantors" name="guarantors"><i class="fa fa-square"></i>&nbsp;Guarantors</li><?php } ?>
            <?php if (in_array("DIRECTORS", $access)) { ?><li id="directors" name="directors"><i class="fa fa-square"></i>&nbsp;Directors</li><?php } ?>
            <?php if (in_array("APPROVE LOANS", $access)) { ?><li id="approveloans" name="approveloans"><i class="fa fa-square"></i>&nbsp;Approve&nbsp;Loans</li><?php } ?>
          </div>
        </div>
        <div id="section3" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD REPAYMENT", "VIEW REPAYMENT (REPAYMENT SCHEDULE)"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section3">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section3" href="#section3content" aria-expanded="true" aria-controls="section3content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Repayments</p>
                <i class="fa fa-dollar text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section3content" class="collapse in bg-primary" role="tabpanel">
            <!-- <?php if (in_array("ADD REPAYMENT", $access)) { ?><li id="addrepayment" name="addrepayment"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Repayment</li><?php } ?> -->
            <?php if (in_array("VIEW REPAYMENT (REPAYMENT SCHEDULE)", $access)) { ?><li id="viewrepayments" name="viewrepayments"><i class="fa fa-square"></i>&nbsp;Repayments Schedule</li><?php } ?>
          </div>
        </div>
        <div id="section4" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD COLLATERAL", "VIEW COLLATERAL"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section4">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section4" href="#section4content" aria-expanded="true" aria-controls="section4content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Collateral</p>
                <i class="fa fa-archive text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section4content" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD COLLATERAL", $access)) { ?><li id="addcollateral" name="addcollateral"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Collateral</li><?php } ?>
            <?php if (in_array("VIEW COLLATERAL", $access)) { ?><li id="viewcollateral" name="viewcollateral"><i class="fa fa-square"></i>&nbsp;View&nbsp;Collateral</li><?php } ?>
          </div>
        </div>
        <div id="sectioncollection" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD COLLECTIONS", "APPROVE COLLECTIONS", "COLLECTIONS REPORT", "VIEW COLLECTIONS"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section4">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#sectioncollection" href="#sectioncollectiontab" aria-expanded="true" aria-controls="sectioncollection">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Collections</p>
                <i class="fa fa-list text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="sectioncollectiontab" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD COLLECTIONS", $access)) { ?><li id="addcollection" name="addcollection"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Collections</li><?php } ?>
            <?php if (in_array("APPROVE COLLECTIONS", $access)) { ?><li id="approvecollections" name="approvecollections"><i class="fa fa-square"></i>&nbsp;Approve&nbsp;Collections</li><?php } ?>
            <?php if (in_array("COLLECTIONS REPORT", $access)) { ?><li id="collectionsreport" name="collectionsreport"><i class="fa fa-square"></i>&nbsp;Collections&nbsp;Report</li><?php } ?>
            <?php if (in_array("VIEW COLLECTIONS", $access)) { ?><li id="viewcollections" name="viewcollections"><i class="fa fa-square"></i>&nbsp;View&nbsp;Collections</li><?php } ?>
          </div>
        </div>
        <div id="section5" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD SAVINGS ACCOUNT", "VIEW SAVINGS ACCOUNTS", "APPLY SAVINGS COMMISSIONS", "VIEW SAVINGS COMMISIONS", "APPLY SAVINGS INTERESTS", "VIEW SAVING INTERESTS"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section5">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section5" href="#section5content" aria-expanded="true" aria-controls="section5content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Savings</p>
                <i class="fa fa-book text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section5content" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD SAVINGS ACCOUNT", $access)) { ?><li id="addsavingsaccount" name="addsavingsaccount"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Savings&nbsp;Account</li><?php } ?>
            <?php if (in_array("VIEW SAVINGS ACCOUNTS", $access)) { ?><li id="viewsavingsaccounts" name="viewsavingsaccounts"><i class="fa fa-square"></i>&nbsp;View&nbsp;Savings&nbsp;Accounts</li><?php } ?>
            <!-- <?php if (in_array("VIEW SAVINGS ACCOUNTS", $access)) { ?><li id="viewmandatorysavingsaccounts" name="viewmandatorysavingsaccounts"><i class="fa fa-square"></i>&nbsp;View&nbsp;Mandatory&nbsp;Savings&nbsp;Accounts</li><?php } ?> -->
            <?php if (in_array("APPLY SAVINGS COMMISSIONS", $access)) { ?><li id="applycommissions" name="applycommismions"><i class="fa fa-square"></i>&nbsp;Apply&nbsp;Savings&nbsp;Commissions</li><?php } ?>
            <?php if (in_array("VIEW SAVINGS COMMISIONS", $access)) { ?><li id="viewsavingscommissions" name="viewsavingscommissions"><i class="fa fa-square"></i>&nbsp;View&nbsp;Savings&nbsp;Commissions</li><?php } ?>
            <?php if (in_array("APPLY SAVINGS INTERESTS", $access)) { ?><li id="applysavingsinterests" name="applysavingsinterests"><i class="fa fa-square"></i>&nbsp;Apply&nbsp;Savings&nbsp;Interests</li><?php } ?>
            <?php if (in_array("VIEW SAVING INTERESTS", $access)) { ?><li id="viewsavingsinterests" name="viewsavingsinterests"><i class="fa fa-square"></i>&nbsp;View&nbsp;Savings&nbsp;Interests</li><?php } ?>
            <!-- Savings sms and email -->
            <li id="mysavingsaccounts" name="mysavingsaccounts"><i class="fa fa-square"></i>&nbsp;My&nbsp;Accounts</li>
            <?php if (in_array("SEND EMAIL TO SAVINGS ACCOUNT", $access)) { ?><li id="viewsavingsemail" name="viewsavingsemail"><i class="fa fa-square"></i>&nbsp;Send&nbsp;Email&nbsp;To&nbsp;Savings&nbsp;Accounts</li><?php } ?>
            <?php if (in_array("SEND SMS TO SAVINGS ACCOUNT", $access)) { ?><li id="viewsavingssms" name="viewsavingssms"><i class="fa fa-square"></i>&nbsp;Send&nbsp;SMS&nbsp;To&nbsp;Savings&nbsp;Accounts</li><?php } ?>


          </div>
        </div>
        <div id="section7" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD TRANSACTIONS", "APPROVE TRANSACTIONS", "UPDATE TRANSACTION", "VIEW TRANSACTIONS", "UPLOAD TRANSACTIONS", "UPLOAD TRANSACTIONS LOGS", "CASH ALLOCATIONS AND TILLS", "VIEW TILLS", "VIEW CASHIER TRANSACTIONS", "VIEW CUSTOMER BALANCES", "VIEW CUSTOMER STATEMENTS","VIEW CASHIER TRANSACTIONS SUMMARY"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section7">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section7" href="#section7content" aria-expanded="true" aria-controls="section7content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Transactions</p>
                <i class="fa fa-briefcase text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section7content" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD TRANSACTIONS", $access)) { ?><li id="addtransactions" name="addtransactions"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Transactions</li><?php } ?>
            <?php if (in_array("APPROVE TRANSACTIONS", $access)) { ?><li id="approvetransactions" name="approvetransactions"><i class="fa fa-square"></i>&nbsp;Approve&nbsp;Transactions</li><?php } ?>
            <?php if (in_array("VIEW TRANSACTIONS", $access)) { ?><li id="viewtransactions" name="viewtransactions"><i class="fa fa-square"></i>&nbsp;View&nbsp;Transactions</li><?php } ?>
            <?php if (in_array("UPLOAD TRANSACTIONS", $access)) { ?><li id="uploadtransactions" name="uploadtransactions"><i class="fa fa-square"></i>&nbsp;Upload&nbsp;Bulk&nbsp;Transactions</li><?php } ?>
            <?php if (in_array("UPLOAD TRANSACTIONS LOGS", $access)) { ?><li id="viewtransactionlog" name="viewtransactionlog"><i class="fa fa-square"></i>&nbsp;View&nbsp;Bulk&nbsp;Transactions&nbsp;Logs</li><?php } ?>
            <?php if (in_array("CASH ALLOCATIONS AND TILLS", $access)) { ?><li id="tills" name="tills"><i class="fa fa-square"></i> Cash Allocations & Tills</li><?php } ?>
            <?php if (in_array("VIEW TILLS", $access)) { ?><li id="viewtills" name="viewtills"><i class="fa fa-square"></i> View Tills</li><?php } ?>
            <?php if (in_array("VIEW CASHIER TRANSACTIONS", $access)) { ?><li id="viewcashiertransactions" name="viewcashiertransactions"><i class="fa fa-square"></i>&nbsp;View&nbsp;Cashier&nbsp;Transactions</li><?php } ?>
			<?php if($_SESSION['userrole'] == "Admin") { ?><li id="viewcashiertransactionsummary" name="viewcashiertransactionsummary"><i class="fa fa-square"></i>&nbsp;View&nbsp;Cashier&nbsp;Transactions&nbsp;Summary</li>
			<?php }elseif (in_array("VIEW CASHIER TRANSACTIONS SUMMARY", $access)) { ?><li id="viewcashiertransactionsummary" name="viewcashiertransactionsummary"><i class="fa fa-square"></i>&nbsp;View&nbsp;Cashier&nbsp;Transactions&nbsp;Summary</li><?php } ?>
            <?php if (in_array("VIEW CUSTOMER BALANCES", $access)) { ?><li id="viewcustomerbalances" name="viewcustomerbalances"><i class="fa fa-square"></i>&nbsp;View&nbsp;Customer&nbsp;Balances</li><?php } ?>
			<?php if (in_array("VIEW CUSTOMER BALANCES", $access)) { ?><li id="viewcustomerbalancesgeneral" name="viewcustomerbalancesgeneral"><i class="fa fa-square"></i>&nbsp;View&nbsp;Customer&nbsp;Balances&nbsp;-General</li><?php } ?>
            <?php if (in_array("VIEW CUSTOMER STATEMENTS", $access)) { ?><li id="viewcustomerstatements" name="viewcustomerstatements"><i class="fa fa-square"></i>&nbsp;View&nbsp;Customer&nbsp;Statements</li><?php } ?>
            <?php if (in_array("APPLY SMS CHARGES", $access)) { ?><li id="applysmscharges" name="applysmscharges"><i class="fa fa-square"></i>&nbsp;Apply&nbsp;SMS&nbsp;Charge</li><?php } ?>
          </div>
        </div>

        <div id="section8" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD FIXED ACCOUNT", "FIXED ACCOUNT INTEREST", "VIEW FIXED ACCOUNTS"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section8">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section8" href="#section8content" aria-expanded="true" aria-controls="section8content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Fixed&nbsp;Accounts</p>
                <i class="fa fa-calculator text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section8content" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD FIXED ACCOUNT", $access)) { ?><li id="addfixedaccount" name="addfixedaccount"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Fixed&nbsp;Account</li><?php } ?>
            <?php if (in_array("FIXED ACCOUNT INTEREST", $access)) { ?><li id="fixedaccountinterest" name="fixedaccountinterest"><i class="fa fa-square"></i>&nbsp;Fixed&nbsp;Account&nbsp;Interest</li><?php } ?>
            <?php if (in_array("VIEW FIXED ACCOUNTS", $access)) { ?><li id="viewfixedaccounts" name="viewfixedaccounts"><i class="fa fa-square"></i>&nbsp;View&nbsp;Fixed&nbsp;Accounts</li><?php } ?>
          </div>
        </div>

        <div id="section11" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD MEMORANDUM ACCOUNT", "VIEW MEMORANDUM ACCOUNTS", "ADD MEMORANDUM TRANSACTIONS", "VIEW MEMORANDUM TRANSACTIONS"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section11">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section11" href="#section11content" aria-expanded="true" aria-controls="section11content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Memorandum&nbsp;Accts</p>
                <i class="fa fa-user-plus text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section11content" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD MEMORANDUM ACCOUNT", $access)) { ?><li id="addmemorandumaccount" name="addmemorandumaccount"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Memorandum&nbsp;Account</li><?php } ?>
            <?php if (in_array("VIEW MEMORANDUM ACCOUNTS", $access)) { ?><li id="viewmemorandumaccounts" name="viewmemorandumaccounts"><i class="fa fa-square"></i>&nbsp;View&nbsp;Memorandum&nbsp;Accounts</li><?php } ?>
            <?php if (in_array("ADD MEMORANDUM TRANSACTIONS", $access)) { ?><li id="addmemorandumtransactions" name="addmemorandumtransactions"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Memorandum&nbsp;Transactions</li><?php } ?>
            <?php if (in_array("VIEW MEMORANDUM TRANSACTIONS", $access)) { ?><li id="viewmemorandumtransactions" name="viewmemorandumtransactions"><i class="fa fa-square"></i>&nbsp;View&nbsp;Memorandum&nbsp;Transactions</li><?php } ?>
          </div>
        </div>

        <div id="section12" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD PAYROLL", "PAYROLL REPORT", "ADD PERSONNEL", "VIEW PERSONNEL"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section12">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section12" href="#section12content" aria-expanded="true" aria-controls="section12content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Payroll</p>
                <i class="fa fa-money text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section12content" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD PAYROLL", $access)) { ?><li id="addpayroll" name="addpayroll"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Payroll</li><?php } ?>
            <?php if (in_array("PAYROLL REPORT", $access)) { ?><li id="payrollreport" name="payrollreport"><i class="fa fa-square"></i>&nbsp;Payroll&nbsp;Report</li><?php } ?>
            <?php if (in_array("ADD PERSONNEL", $access)) { ?><li id="personnelprofile" name="personnelprofile"><i class="fa fa-square"></i>&nbsp;Add&nbsp;Personnel</li><?php } ?>
            <?php if (in_array("VIEW PERSONNEL", $access)) { ?><li id="viewpersonnel" name="viewpersonnel"><i class="fa fa-square"></i>&nbsp;View&nbsp;Personnel</li><?php } ?>
          </div>
        </div>

        <div id="section13" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["ADD GL ACCOUNT", "VIEW GL ACCOUNTS", "ADD GL TRANSACTION", "VIEW GL ACCOUNT HISTORY", "VIEW TRIAL BALANCE", "VIEW INCOME STATEMENT", "VIEW BALANCE SHEET"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section13">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section13" href="#section13content" aria-expanded="true" aria-controls="section13content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Accounts</p>
                <i class="fa fa-line-chart text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section13content" class="collapse in bg-primary" role="tabpanel">
            <?php if (in_array("ADD GL ACCOUNT", $access)) { ?><li id="addglaccount" name="addglaccount"><i class="fa fa-square"></i>&nbsp;Add&nbsp;GL&nbsp;Account</li><?php } ?>
            <?php if (in_array("VIEW GL ACCOUNTS", $access)) { ?><li id="viewglaccounts" name="viewglaccounts"><i class="fa fa-square"></i>&nbsp;View&nbsp;GL&nbsp;Accounts</li><?php } ?>
            <?php if (in_array("ADD GL TRANSACTION", $access)) { ?><li id="addgltransaction" name="addgltransaction"><i class="fa fa-square"></i>&nbsp;Add&nbsp;GL&nbsp;Transaction</li><?php } ?>
            <?php if (in_array("VIEW GL ACCOUNT HISTORY", $access)) { ?><li id="viewglaccounthistory" name="viewglaccounthistory"><i class="fa fa-square"></i>&nbsp;View&nbsp;GL&nbsp;Account&nbsp;History</li><?php } ?>

            <?php if (in_array("VIEW TRIAL BALANCE", $access)) { ?><li id="viewtrialbalance" name="viewtrialbalance"><i class="fa fa-square"></i>&nbsp;View&nbsp;Trial&nbsp;Balance</li><?php } ?>
            <?php if (in_array("VIEW INCOME STATEMENT", $access)) { ?><li id="viewincomestatement" name="viewincomestatement"><i class="fa fa-square"></i>&nbsp;View&nbsp;Income&nbsp;Statement</li><?php } ?>
            <?php if (in_array("VIEW BALANCE SHEET", $access)) { ?><li id="viewbalancesheet" name="viewbalancesheet"><i class="fa fa-square"></i>&nbsp;View&nbsp;Balance&nbsp;Sheet</li><?php } ?>
          </div>
        </div>

        <div id="section14" role="tablist" aria-multiselectable="true">

          <?php if (count(checkPermissions(["CASHIER LIMIT", "OD LIMIT", "TOGGLE ACCOUNT STATUS", "SMS SETTING"], $access)) > 0) { ?>

            <div class="card-header pb-0" role="tab" id="section14">
              <a class="d-flex justify-content-between" data-toggle="collapse" data-parent="#section14" href="#section14content" aria-expanded="true" aria-controls="section14content">
                <p class="text-white" style="font-size: 13px;"><i class="fa fa-chevron-right text-white" style="font-size: 12px;"></i>&nbsp;Option&nbsp;Settings</p>
                <i class="fa fa-cogs text-white p-1"></i>
              </a>
            </div>

          <?php } ?>

          <div id="section14content" class="collapse in bg-primary" role="tabpanel">
            <!-- <?php if ($_SESSION['userrole'] == "Admin") { ?><li id="interestchargessettings" name="interestchargessettings"><i class="fa fa-square"></i>&nbsp;Interest / charges&nbsp;Settings</li><?php } ?> -->
            <!-- <?php if ($_SESSION['userrole'] == "Admin") { ?><li id="loancommissions" name="loancommissions"><i class="fa fa-square"></i>&nbsp;Loan&nbsp;Commissions&nbsp;Settings</li><?php } ?> -->
            <?php if (in_array("CASHIER LIMIT", $access)) { ?><li id="cashierlimit" name="cashierlimit"><i class="fa fa-square"></i>&nbsp;Cashier&nbsp;Limit</li><?php } ?>
            <?php if (in_array("OD LIMIT", $access)) { ?><li id="odlimit" name="odlimit"><i class="fa fa-square"></i>&nbsp;OD&nbsp;Limit</li><?php } ?>
            <?php if (in_array("TOGGLE ACCOUNT STATUS", $access)) { ?><li id="toggleaccountstatus" name="toggleaccountstatus"><i class="fa fa-square"></i>&nbsp;Toggle&nbsp;Account&nbsp;Status</li><?php } ?>
          </div>
        </div>
      </div>
      <div class="text-center font-weight-bold pt-1" style="font-size: 13px;">
        <img alt="" onerror="this.hidden=true" src="images/logos/<?= getOrganisationInfo()["logo"] ?>" width="20px" height="20px" />
        <?= getOrganisationInfo()["companyname"] ?>
      </div>
    </div>
    <div class="main mt-4 mb-2 mx-0 container-fluid" id="sysmainpanel">
      <?php if ($isMarketer): ?><div class="marketer-start"><h3>Welcome</h3><p>Select an available option from the navigation.</p></div><?php else: ?><div class="row" style="margin-top: calc(50vh - 150px);">
        <div class="col-md-6 mx-auto">
          <div class="progress">
            <div class="progress-bar progress-bar-striped bg-info progress-bar-animated" role="progressbar" style="width: 100%"></div>
          </div>
          <div class="text-center">Initializing...</div>
        </div>
      </div><?php endif; ?>
    </div>
    <div class="hide" id="footpanel-wrapper" style="position: relative;">
      <div class="footer-container shadow-lg p-2 text-capitalize font-weight-bold alert-info">
        <div id="sysfootpanel" style="min-width: 250px; max-height: calc(100vh - 100px); padding: 10px; overflow-y: auto;"></div>
        <button class="btn btn-sm btn-secondary" id="closesysfootpanel" style="position: absolute; top: -20px; right: -8px; cursor:pointer;"><i class="fa fa-times"></i></button>
      </div>
    </div>
  </div>
  <div class="overlay hide" onclick="toggleSidebar()"></div>
  <div class="loader-container hide" role="status" aria-live="polite" aria-label="Loading, please wait">
    <div class="overlay-loader">
      <div class="loading-orbit" aria-hidden="true">
        <div class="loading-orbit-ring"></div>
        <div class="loading-orbit-core"><i class="fa fa-bank"></i></div>
      </div>
      <div class="loading-title">Just a moment</div>
      <div class="loading-subtitle">Loading your workspace<span class="loading-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>
    </div>
  </div>
  <div class="search-navbar bg-light">
    <button onclick="toggleSearch()" class="search-close" aria-label="Close search"><i class="fa fa-times"></i></button>
    <div class="mx-1 mx-md-3 my-3">
      <h6>Search the workspace</h6><p class="search-caption">Find an account by name or number</p>
      <form class="d-flex no-wrap" id="searchform">
        <div class="form-group">
          <select class="custom-select" id='searchparam' name='searchparam' title='select the product to search from'>
            <?php if (in_array("VIEW INDIVIDUAL BORROWERS", $access) && in_array("VIEW CORPORATE BORROWERS", $access)) { ?><option selected='selected' value='Borrowers'>Borrowers</option><?php } ?>
            <?php if (in_array("VIEW ALL LOANS", $access)) { ?><option value='Loans'>Loans</option><?php } ?>
            <?php if (in_array("VIEW SAVINGS ACCOUNTS", $access)) { ?><option value='Savings'>Savings</option><?php } ?>
            <?php if (in_array("VIEW FIXED ACCOUNTS", $access)) { ?><option value='Fixed'>Fixed</option><?php } ?>
            <?php if (in_array("VIEW MEMORANDUM ACCOUNTS", $access)) { ?><option value='Memorandum'>Memorandum</option><?php } ?>
          </select>
        </div>
        <div class="input-group">
          <input type="text" class="form-control" id='searchtext' name='searchtext' placeholder='Enter Account Name or Number '>
        </div>
      </form>
      <div class="d-flex justify-content-end">
        <button class="btn btn-sm btn-primary" id='searchbuttontop' name='searchbuttontop'><i class="fa fa-search"></i>&nbsp;Search</button>
      </div>
    </div>
    <div class="container-fluid my-2 p-3 text-center" id="searchresults"></div>
  </div>
  <script src="js/jquery-3.3.1.min.js"></script>
  <script src="js/excel.js"></script>
  <script src="js/popper.min.js"></script>
  <script src="js/bootstrap.min.js"></script>
  <script src="js/psinline.js"></script>
  <script src="js/datatables.min.js"></script>

  <script src="js/dataTables.buttons.min.js"></script>
  <script src="js/buttons.html5.min.js"></script>
  <script src="js/buttons.print.min.js"></script>
  <!-- <script src="js/dataTables.responsive.min.js"></script> -->
  <!-- <script src="js/buttons.flash.min.js"></script> -->
  <!-- <script src="js/pdfmake.min.js"></script> -->
  <script src="js/jszip.min.js"></script>
  <script src="js/vsffont.js"></script>

  <script src="js/toastr.min.js"></script>
  <script src="js/Chart.min.js"></script>
  <script src="js/moment.js"></script>
  <script src="js/inputformatter.js"></script>
  <script src="js/main.js"></script>
  <script src="js/workspace-nav.js?v=3"></script>
  <script src="js/user.js"></script>
  <?php if ($canViewMarketer) { include __DIR__ . "/marketer.php"; ?>
    <script src="js/marketer-report.js?v=4"></script>
    <script src="js/marketer.js?v=8" ></script>
  <?php } ?>
  <script src="js/borrowers.js"></script>
  <script src="js/loans.js"></script>
  <script src="js/repayments.js"></script>
  <script src="js/collections.js"></script>
  <script src="js/collateral.js"></script>
  <script src="js/savings.js"></script>
  <script src="js/transactions.js"></script>
  <script src="js/fixedaccounts.js"></script>
  <script src="js/inventory_sales.js"></script>
  <script src="js/interbank_transfers.js"></script>
  <script src="js/momerandum_accounts.js"></script>
  <script src="js/payroll.js"></script>
  <script src="js/accounts.js"></script>
  <script src="js/option_settings.js"></script>
  <script src="js/administration.js?v=2"></script>
  <script src="js/dashboard.js?v=3"></script>
  <script src="js/budget.js"></script>
  <script src="js/search.js"></script>
</body>

</html>
