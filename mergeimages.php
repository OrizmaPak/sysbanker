<?php
	session_start();
	include 'scripts/FunctionsPage.php';
	//if(!isset($_SESSION["username"])){
	//    echo 'Please Login'; //header('Location: LoginPage.php');
	//}
	
merge('images/Jellyfish.jpg', 'images/Penguins.jpg', 'images/immerged1.jpg');

	$userhtml = "";
	$userhtml = $userhtml . "<div id='userdiv' name='savingsdiv' style='width:1000px;padding-top:10px;color:#003;font-family:tahoma,verdana;font-size:12px;font-weight:normal;border-radius:0 8px 0 8px;border-top:1px solid #fff;border-left:1px solid #fff;border-right:1px solid #000;border-bottom:1px solid #000;'>";
	$userhtml = $userhtml . "Successfull";
	$userhtml .= "</div>";
	echo $userhtml;
?>