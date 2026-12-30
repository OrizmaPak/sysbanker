<?php session_start(); 
include 'scripts/FunctionsPage.php';
//dispatchNonDeliveryMessage("service");
?>
<?php
if($_REQUEST["logout"])
{
	unset($_SESSION["username"]);
	
	$item = getLocationList();
	session_destroy();
	if($item != null){
	    $locations = " "; 
	    foreach($item as $key => $value){
		$locations = $locations . "|" . $value; 
	    }
	    echo $locations;
	}else{ 
	    echo "NULL";
        }
	//header('Location: LoginPage.php');
}
?>
