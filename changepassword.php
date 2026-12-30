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
$userhtml = "";

$userhtml .= "<div style='height: calc(100vh - 200px);' id='userdiv' class='d-flex justify-content-center align-items-center container rounded my-5 py-3' name='userdiv'>";
$userhtml .= "<div class='row'>";
$userhtml .= "<div class='col-12'><h4 align='center'><i class='fa fa-key text-info'></i>&nbsp;CHANGE PASSWORD</h4></div>";
$userhtml .= "<div class='col-12'>";
$userhtml .= "<div class='form-group' style='position: relative'>
                <label for='loginname'>Old&nbsp;Password&#58;</label>
                    <input type='password' id='loginpassword' class='form-control' name='loginpassword' title='Enter your old password.' placeholder='Enter&nbsp;Old&nbsp;Password' />
                    <i class='fa fa-eye reveal' style='position: absolute; right: 10px; top: 45px; cursor: pointer;'></i>
            </div></div>";
$userhtml .= "<div class='col-12'>
                <div class='form-group' style='position: relative'>
                    <label for='loginpassword'>New&nbsp;Password&#58;</label>
                    <input type='password' id='newpassword' class='form-control' name='newpassword' title='Enter your password.' placeholder='Enter&nbsp;Old&nbsp;Password' />
                                        <i class='fa fa-eye reveal' style='position: absolute; right: 10px; top: 45px; cursor: pointer;'></i>
                </div>
            </div>";
$userhtml .= "<div class='col-12'>
                <div class='form-group' style='position: relative'>
                    <label for='loginpassword'>Confirm&nbsp;Password&#58;</label>
                    <input type='password' id='confirmpassword' class='form-control' name='confirmpassword' title='Enter your password.' placeholder='Confirm&nbsp;Password' />
                                        <i class='fa fa-eye reveal' style='position: absolute; right: 10px; top: 40px; cursor: pointer;'></i>
                </div>
            </div>";

$userhtml .= "<div class='col-12 d-flex justify-content-center'>
            <button id='resetbutton' class='btn btn-sm btn-danger w-50 m-1' name='resetbutton' value='Reset'title='click to reset form.' onclick='resetForm()'>Reset&nbsp;<i class='fa fa-refresh'></i></button>
            
            <button id='savebutton' class='btn btn-sm btn-primary w-50 m-1'  name='savebutton' value='Save' title='click to save the data.'><i class='fa fa-floppy-disk'></i>&nbsp;Submit&nbsp;<i class='fa fa-floppy-o'></i></button>
            </div>
            </div>";
$userhtml .= "</div>";
echo $userhtml;
