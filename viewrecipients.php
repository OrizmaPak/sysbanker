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
$userhtml = $userhtml . "<div class='container-fluid' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";
$userhtml = $userhtml .
  "<h4 align='center' style='color:#003;'>RECIPIENTS&nbsp;</h4>
<div class='row shadow p-3 mb-3 rounded bg-info text-white'>
<div class='col-lg-12' style='font-family: \' Verdana, Geneva, Tahoma, sans-serif\';'>";

// buttons
$userhtml .=
  "<div align='center' class='my-3'>
<input type='button' id='savebutton' name='savebutton' value='View' class='btn btn-sm w-25 btn-primary m-2'
title='click to save the data.'/>

<input onclick='window.print();' type='button' id='print-button' name='print-button' value='Print' class='btn btn-sm w-25 btn-primary m-2'
title='click to print recipients list.' />

</div>


</div></div></div>";

$userhtml .= "<div id='resultdiv' name='resultdiv' style='visibility:hidden;'>";
$userhtml .= "</div>";
echo $userhtml;
?>