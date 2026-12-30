<?php
session_start();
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
echo '<h4 class="text-left">DASHBOARD</h4>
      <div class="row mx-auto">
        <div class="col-lg-4 col-md-6 ">
          <div class="mx-1 my-2 d-flex shadow bg-white dashboard-card" style="min-height: 120px;">
            <div class="bg-success text-center p-1 card-icon"><i class="fa fa-users text-white py-3" style="font-size: 4rem; min-width: 100px; text-align: center;"></i></div>
            <div class="w-75 text-left p-2">
              <h6 class="text-center">BORROWERS</h6>
              <div class="d-flex w-100 justify-content-between flex-wrap">
                <h6 class="mb-1 font-weight-normal"><a id="individualbtn" href="#" class="text-dark">Individual</a></h6>
                <strong id="individual"><i class="fa fa-spinner fa-pulse fa-spin"></i></strong>
              </div>
              <div class="d-flex w-100 justify-content-between flex-wrap">
                <h6 class="mb-1 font-weight-normal"><a id="corporatebtn" href="#" class="text-dark">Corporate</a></h6>
                <strong id="corporate"><i class="fa fa-spinner fa-pulse fa-spin"></i></strong>
              </div>
              <div class="d-flex w-100 justify-content-between flex-wrap">
              <h6 class="mb-1 font-weight-normal"><a id="groupbtn" href="#" class="text-dark">Group</a></h6>
              <strong id="group"><i class="fa fa-spinner fa-pulse fa-spin"></i></strong>
            </div>
            </div>
          </div>
        </div>
        <div class="col-lg-4 col-md-6 ">
          <div class="mx-1 my-2 d-flex shadow bg-white dashboard-card" style="min-height: 120px;">
            <div class="bg-primary text-center p-1 card-icon"><i class="fa fa-balance-scale text-white py-3" style="font-size: 4rem; min-width: 100px;"></i></div>
            <div class="w-75 text-left p-2">
              <h6 class="text-center">LOANS</h6>
              <div class="d-flex w-100 justify-content-between flex-wrap">
                <h6 class="mb-1 font-weight-normal">Total</h6>
                <strong id="totalloans"><i class="fa fa-spinner fa-pulse fa-spin"></i></strong>
              </div>
              <div class="d-flex w-100 justify-content-between flex-wrap">
                <h6 class="mb-1 font-weight-normal"><a class="text-dark" href="#" id="loanstab">Active</a></h6>
                <strong id="activeloans"><i class="fa fa-spinner fa-pulse fa-spin"></i></strong>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-4 col-md-6 ">
          <div class="mx-1 my-2 d-flex shadow bg-white dashboard-card" style="min-height: 120px; cursor:pointer;" id="dueloanstab">
            <div class="bg-danger text-center p-1 card-icon"><i class="fa fa-balance-scale text-white py-3" style="font-size: 4rem; min-width: 100px;"></i></div>
            <div class="w-75 text-left p-2">
              <h6 class="text-center">DUE LOANS</h6>
              <div class="d-flex w-100 justify-content-center">
                <h6 class="mb-1 font-weight-normal " style="font-size: 2.5rem;" id="totaldueloans"><i class="fa fa-spinner fa-pulse fa-spin"></i></h6>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-4 col-md-6 ">
          <div class="mx-1 my-2 d-flex shadow bg-white dashboard-card" style="min-height: 120px; cursor:pointer;" id="savingsaccounttab">
            <div class="bg-dark text-center p-1 card-icon"><i class="fa fa-bank text-white py-3" style="font-size: 4rem; min-width: 100px;"></i></div>
            <div class="w-75 text-left p-2">
              <h6 class="text-center">SAVINGS ACCOUNTS</h6>
              <div class="d-flex w-100 justify-content-center">
                <h6 class="mb-1 " id="totalsavings" style="font-size: 2.5rem;"><i class="fa fa-spinner fa-pulse fa-spin"></i></h6>
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-4 col-md-6 ">
          <div class="mx-1 my-2 d-flex shadow bg-white dashboard-card" style="min-height: 120px; cursor:pointer;" id="fixedaccounttab">
            <div style="background-color: #0b7699" class="text-center p-1 card-icon"><i class="fa fa-book text-white py-3" style="font-size: 4rem; min-width: 100px;"></i></div>
            <div class="w-75 text-left p-2">
              <h6 class="text-center">FIXED ACCOUNTS</h6>
              <div class="d-flex w-100 justify-content-center">
                <h6 class="mb-1 font-weight-normal " style="font-size: 2.5rem;" id="fixedaccounts"><i class="fa fa-spinner fa-pulse fa-spin"></i></h6>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-lg-4 col-md-6 d-none d-md-block">
          <div class="mx-1 my-2 d-flex shadow bg-white dashboard-card" style="min-height: 120px; cursor:pointer;" onclick="">
            <div class="bg-warning text-center p-1 card-icon hide"><i class="fa fa-line-chart text-white py-3" style="font-size: 4rem; min-width: 100px;"></i></div>
            <div class="w-75 text-left p-2 hide">
              <h6 class="text-center">CURRENT ACCOUNTS</h6>
              <div class="d-flex w-100 justify-content-between flex-wrap">
                <h6 class="mb-1 font-weight-normal"><a href="#" id="personalcurrenttab" class="text-dark">Personal</a></h6>
                <strong id="personalcurrent"><i class="fa fa-spinner fa-pulse fa-spin"></i></strong>
              </div>
              <div class="d-flex w-100 justify-content-between flex-wrap">
                <h6 class="mb-1 font-weight-normal"><a href="#" id="groupcurrenttab" class="text-dark">Group</a></h6>
                <strong id="groupcurrent"><i class="fa fa-spinner fa-pulse fa-spin"></i></strong>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-5 mb-2"></div>
  <div class="row">
    <div class="col-md-11 mx-auto my-3 card shadow bg-white"><canvas id="myChart"></canvas></div>
    <div class="col-md-11 mx-auto my-3 card shadow bg-white"><canvas id="myChart2"></canvas></div>
  </div>';
