<?php
session_start();
include 'scripts/FunctionsPage.php';

$userhtml = '<div class="confirm-modal deleteconfirm hide">
    <div class="confirm-dialog">
    <i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
      <div class="confirm-title">
        <h6>Are you sure you want to perform this operation ?</h6>
      </div>
      <div class="confirm-actions">
        <button onclick="closeConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
        <button  class="accept-action" id="deleteconfirm">Confirm&nbsp;<i class="fa fa-check"></i></button>
      </div>
    </div>
  </div>';
  
$userhtml .=
"<div class='container-fluid my-3'>
  <h4 align='center'>PASSWORD RESET</h4>";
$userhtml .=
"<form id='passwordresetform'>
<div class='row'>
    <div class='form-group col-md-12'>
        <label for='username'>Select User</label>
        <select class='custom-select' name='username' id='username'>
            <option value=''>--SELECT USER--</option>";
$users = getUsers();
if ($users["status"]) {
  for ($i = 0; $i < count($users["data"]); $i++) {
    if ($_SESSION["username"] != $users["data"][$i]["username"]) {
        $userhtml .= "<option value='" . $users["data"][$i]["username"] . "'>" . $users["data"][$i]["lastname"] . " " . $users["data"][$i]["firstname"] . "</option>";
    }
  }
}
$userhtml .= "</select>
        <small class='text-danger hide'>please select a user</small>
    </div>
    <div class='form-group col-md-12'>
        <label for='email'>Email</label>
        <input type='text' name='email' id='email' class='form-control' placeholder='user email' readonly>
        <small class='text-danger hide'>email is invalid</small>
    </div>
    <div class='form-group col-md-12' style='position: relative'>
        <label for='password'>Password</label>
        <input type='password' name='password' id='password' class='form-control' placeholder='*******' autocomplete='off'>
        <small class='text-danger hide'>password must be aleast 6 characters long</small>
        <i class='fa fa-eye reveal' style='position: absolute; right: 20px; top: 45px; cursor: pointer; font-size: 18px;'></i>
    </div>
    <div class='form-group col-md-12' style='position: relative'>
        <label for='cpassword'>Confirm password</label>
        <input type='password' name='cpassword' id='cpassword' class='form-control' placeholder='********' autocomplete='off'>
        <small class='text-danger hide'>password does not match</small>
        <i class='fa fa-eye reveal' style='position: absolute; right: 20px; top: 45px; cursor: pointer; font-size: 18px;'></i>
    </div>
    <div class='col-12'>
        <div class='d-flex justify-content-center'>
            <button class='btn btn-sm m-2 btn-dark w-50' id='backbtn'><i class='fa fa-chevron-left'></i>&nbsp;Back</button>
            <button class='btn btn-sm m-2 btn-primary w-50' id='savebtn'>Submit&nbsp;<i class='fa fa-paper-plane'></i></button>
        </div>
    </div>
</div>
</form>";
$userhtml .= "</div>";
echo $userhtml;
