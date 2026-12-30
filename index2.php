<?php
session_start();
date_default_timezone_set("Africa/Lagos");
include 'scripts/FunctionsPage.php';
if (!isset($_SESSION["username"]) || $_SESSION["username"] == null) {
  header('Location: login.php');
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MAINTENANCE</title>
  <link rel="stylesheet" href="css/bootstrap.min.css" />
  <link rel="stylesheet" href="css/fontawesome/css/font-awesome.min.css" />
</head>

<body class="d-flex flex-column justify-content-center align-items-center bg-primary" style="height: 100vh;">
<div>
	<i class="fa fa-cog fa-spin text-center fa-3x text-danger" aria-hidden="true"></i>
	<i class="fa fa-wrench text-center fa-3x text-danger" aria-hidden="true"></i>
</div>
    <h1 class="text-center text-danger">MAINTENACE IN ON-GOING</h1>
    <h3 class="text-center text-white">Normal Service will be restored Soon</h3>
</body>

</html>