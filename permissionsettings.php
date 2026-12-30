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

$userhtml = '<div class="confirm-modal permissionsmodal hide">
<div class="confirm-dialog">
<i class="fa fa-exclamation-triangle text-danger text-center fa-2x p-1"></i>
  <div class="confirm-title">
    <h6>Are you sure you want to save these changes ?</h6>
  </div>
  <div class="confirm-actions">
    <button onclick="closeConfirm()" class="reject-action"><i class="fa fa-times"></i>&nbsp;Cancel</button>
    <button onclick="closeConfirm()" class="accept-action" id="permissionsconfirm">Confirm&nbsp;<i class="fa fa-check"></i></button>
  </div>
</div>
</div>';

$userhtml .= '<div class="my-3" style="min-height: calc(100vh - 100px);">
<h4 class="text-center">SET ROLES PERMISSION</h4>';
$userhtml .= "<div class='my-2'>
  <h6><span class='text-danger'>*</span> Instructions: </h6>
  <ol>
    <small><li>Select a role from the dropdown menu</li></small>
    <small><li>Turn ON/OFF specific permission for role</li></small>
    <small><li>Click on save to apply changes</li></small>
  </ol>
</div>";
$userhtml .= '<div class="row mx-auto p-2">
<div class="col-12 d-flex justify-content-end">
  <button class="btn btn-sm btn-dark m-1 text-white" id="backbtn"><i class="fa fa-chevron-left"></i>&nbsp;Back</button>
  <div class="btn-group dropleft">
  <button class="btn btn-sm btn-success m-1 text-white dropdown-toggle" data-toggle="dropdown" id="createbtn">Create Role</button>
    <div class="dropdown-menu p-2">
    <div class="form-group">
                <input type="text" class="form-control" id="newrolename" placeholder="Enter Role">
    </div>
    <button class="btn btn-primary w-100" id="addrole">submit&nbsp;<i class="fa fa-sign-in"></i></button>
    </div>
</div>
</div>
    <div class="col-12">
        <div class="row my-2">
            <div class="col-md-6 mx-auto">
            <label for="userroleslist" class="text-center">Select a role to view and set permissions&#58;</label>
            <select type="text" id="userroleslist" name="userroleslist" class="custom-select">
            <option value="">--Select&nbsp;User&nbsp;Role--&nbsp;</option>';

            $roles = getRoles();
            foreach ($roles as $role) {
              $role = $role['role'];
              $userhtml .= "<option value='$role'>$role</option>";
            }
            
            $userhtml .= '</select>
            <small id="confirmpermissions" class="px-2 hide"><span class="spinner-border spinner-border-sm" role="status"></span>&nbsp;loading permissions...</small>
            </div>
        </div>
    </div>
  <div class="col-md-4 mx-auto" id="permissionrows"></div>
  <div class="col-md-4 mx-auto" id="permissionrows2"></div>
  <div class="col-md-4 mx-auto" id="permissionrows3"></div>
</div>
</div>
<div class="d-flex justify-content-center mb-3">
<button class="btn btn-sm btn-danger m-1" id="reset">Reset&nbsp;<i class="fa fa-refresh"></i></button>
<button class="btn btn-sm btn-secondary m-1" id="selectall">Select&nbsp;All&nbsp;<i class="fa fa-check"></i></button>
<button class="btn btn-sm btn-primary m-1" id="savebtn">Save&nbsp;Changes&nbsp;<i class="fa fa-floppy-o"></i></button>
</div>';
echo $userhtml;
