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
$userhtml = $userhtml . "<div id='borrowermenudiv' name='borrowermenudiv' class='container-fluid shadow mt-5 py-4'>";
	  $userhtml .= "<label id='borrowerinfo' name='borrowerinfo' readonly='readonly'>";
	  $userhtml .= "Borrowers could be an individual, an organisation or a group of individuals may come together as a group. This interface will allow you to create an individual borrower by clicking on Individuals button or a company borrower by clicking on the Companies button";
	  $userhtml .= "</label><br />";
      $userhtml .= "<div class='mt-2' align='center'><input type='button' id='individualborrowerbutton' name='individualborrowerbutton' value='Individuals' class='btn btn-sm btn-primary' title='click to load individual borrower form.' /> ";
     $userhtml .= "<input type='button' id='companyborrowerbutton' name='companyborrowerbutton' value='Corporate' class='btn btn-sm btn-primary' title='click to load company borrower form.' /> </div>"; 

$userhtml .= "</div>";
$userhtml .= "<script type='text/javascript'>";
$userhtml .= "</script>";
echo $userhtml;
?>