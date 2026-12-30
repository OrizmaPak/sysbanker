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

$userhtml = '<div class="container-fluid" style="height: 80vh; display: flex; justify-content: center; align-items: center;">
        <div class="row justify-content-center">
            <div class="col-md-12">
                <div id="userpermissions" class="small-box bg-info d-flex justify-content-between px-2 py-4 permission-card" style="cursor: pointer;">
                    <div class="inner">
                        <h5 class="mt-3">User Permissions Settings</h5>
                        <p class="text-white">set permissions for specific users &rarr;</p>
                        </div>
                    <div class="icon">
                        <i class="fa fa-user-circle"></i>
                    </div>
                </div>
            </div>
            <div class="col-md-12">
                <div id="rolepermissions" class="small-box bg-info d-flex justify-content-between px-2 py-4 permission-card" style="cursor: pointer;">
                    <div class="inner">
                        <h5 class="mt-3">Roles Permission Settings</h5>                        
                        <p class="text-white">Create new roles / set permissions for specific roles &rarr;</p>
                    </div>
                    <div class="icon">
                        <i class="fa fa-key"></i>
                    </div>
                </div>
            </div>
        </div>  
</div>';
echo $userhtml;
