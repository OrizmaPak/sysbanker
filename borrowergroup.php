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
$userhtml = $userhtml . "<div class='container-fluid' style='font-family: \'Verdana, Geneva, Tahoma, sans-serif;color:#003;\';'>";
$userhtml = $userhtml . "<h4 align='center'>BORROWER GROUP FORM</h4>";
$userhtml = $userhtml . "<div id='userdiv' name='savingsdiv'>
<div id='savingstable' name='savingstable'>
<div id='savingstable1' name='savingstable1'>";
$userhtml .= "<div class='shadow p-3 mb-3 rounded'>
<div class='row'>";

$userhtml .= "<div class='col-lg-12' style='font-family: \'Verdana, Geneva, Tahoma, sans-serif\';'>";

$userhtml .= "<div class='form-group'><label for='idnumber' ><span
class='compulsoryformfields text-danger'>*</span>Group&nbsp;Name&#58;</label>

<input type='text' id='groupname' name='groupname' value='' class='form-control'
title='Enter a group name for the borrowers' placeholder='Group Name' />
</div>

<div align='right'>
<input type='button' class='my-1 btn btn-primary btn-sm'
id='retrievegroupbutton' name='retrievegroupbutton' value='Retrieve'
title='click to retrieve borrower group' />
</div>";

$userhtml .= "<div class='form-group'><label for='selectedborrowers'><span
class='compulsoryformfields text-danger'>*</span>Borrowers&#58;</label>";
$userhtml .= "<div id='selectedborrowers' name='selectedborrowers'></div>";
$userhtml .= "<select id='selectborrowers' name='selectborrowers' class='custom-select' title='Select borrower.' placeholder='Select Borrowers'>";
$item = getIndividualBorrowersByLocation($_SESSION["location"]);
$loptions = "<option selected='selected' value=''>Select Borrower</option>";
if ($item == null) {
  //$loptions .= "<option selected>HEADOFFICE</option>";						
} else {

  for ($i = 0; $i < count($item["data"]); $i++) {
    if ($item != null && $item["data"][$i]["bvn"] != "") {
      $loptions .= "<option value='" . $item["data"][$i]["bvn"] . " " . $item["data"][$i]["firstname"] . " " . $item["data"][$i]["lastname"] . "'> " . $item["data"][$i]["firstname"] . " " . $item["data"][$i]["lastname"] . "</option>";
    }
  }
}
$userhtml .= $loptions . "</select>";

$userhtml .= "</div>";


$userhtml .= "<div class='form-group'>
<label for='groupleader' >Group&nbsp;Leader&#58;</label>
<select name='groupleader' id='groupleader' class='form-control'></select>
</div>";

$userhtml .= "<div class='form-group'><label for='collectorname'
>Collector&nbsp;Name&#58;</label>

<input type='text' id='collectorname' name='collectorname' class='form-control' title='Enter collector name for this group.' placeholder='Collector Name' />
</div>";


$userhtml .= " <div class='form-group'><label for='meetingschedule'
>Meeting&nbsp;Purpose&#58;</label>

<input type='text' id='meetingschedule' class='form-control'
name='meetingschedule' title='Enter meeting purpose for this group.' placeholder='Meeting Purpose' />
<input type='hidden' value='" . $_SESSION['location'] . "' id='location' name='location' />
</div>";

$userhtml .= "<div class='form-group'><label for='description'
>Description&#58;</label>

<textarea id='description' class='form-control' name='description'
title='Enter description about this group.' placeholder='Description' ></textarea>
</div>";

$userhtml .= "</div></div>";
$userhtml .= "<div class='d-flex justify-content-center w-100'>
<input type='button' id='resetbutton' name='resetbutton' value='Reset'
class='btn btn-sm btn-danger w-25 mx-1' title='click to reset form.' onclick='resetForm()'/>

<input type='button' id='savebutton' name='savebutton' value='Save'
class='btn btn-sm btn-primary w-25 mx-1' title='click to save the data.' />

</div>";
$userhtml .= "<div>
<div id='savingstable2' name='savingstable2'>
<input type='hidden' id='haccountname' name='haccountname' />
</div>";
$userhtml .= "</div></div></div></div></div>";

$userhtml .= "<div id='resultdiv' name='resultdiv' overflow:auto;visibility:hidden'>";
$userhtml .= "</div>";


$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
