<?php 
include 'FunctionsPage.php';
$loginresult = login($_POST["username"], $_POST["userpassword"], $_POST["location"]);
exit($loginresult);

if(!isset($_SESSION["username"]))
{
	echo 'LOGGEDIN'; //header('Location: ../LoginPage.php');
}
//echo $loginresult;
//echo "HERE";
if($loginresult == 0)
{
	echo $_POST["username"]; //header('Location: ../index.php');
}
elseif($loginresult == 1)
{
	//echo $_POST["Password"]."<br>".$_POST["RegNo"];
	echo 'INVALID USER'; //header('Location: ../LoginPage.php?loginresult=1');
}
elseif($loginresult == 2)
{
	echo 'OTHERS'; //header('Location: ../LoginPage.php?loginresult=2');
}
else
{
	echo 'OTHERS'; //"Catastrophic Error.  Login Result = 4";
	end;
}
?>
