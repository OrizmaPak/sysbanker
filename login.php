<?php
session_start();
if (isset($_SESSION['username'])) {
	header("location: index.php");
}
include 'scripts/FunctionsPage.php';
?>
<!DOCTYPE html>
<html lang='en'>

<head>
	<meta charset='UTF-8' />
	<meta name='viewport' content='width=device-width, initial-scale=1.0, maximum-scale=1.0' />
	<title>Login</title>
	<link rel="stylesheet" href="css/bootstrap.min.css" />
	<link rel='stylesheet' href='./css/login.css' type='text/css' />
	<link rel="stylesheet" href="css/fontawesome/css/font-awesome.min.css" />
</head>

<body>
	<div class='userlogincontainer' name='divlogincontainer' id='divlogincontainer'>
		<div class='topnav' name='userlogintopnav' id='userlogintopnav'>
			<h1 class="font-weight-bold">Sysbanker EE</h1>
		</div>
		<div class="d-flex justify-content-center align-items-center" style="height: 80vh;">
			<div class='card bg-white px-3 py-2' name='divuserlogin' id='divuserlogin' style="opacity: 0.95;">
				<form name='formuserlogin' id='formuserlogin'>
					<div class='userlogintitle' name='userlogintitle' style="text-align: center;">
						<h5 class="text-capitalize" class='logintitle' name='logintitle'><i class='fa fa-lock'></i>&nbsp;Please enter your login details.</h5>
					</div>
					<hr>
					<div id='divusername' name='divusername'>
						<label for='username'><i class='fa fa-user'></i>&nbsp;Username&nbsp;<b class="text-danger">*</b></label>
						<input class="form-control" type='text' name='username' id='username' placeholder='Username or Email' title='Enter username or email' />
					</div>
					<div id='divpassword' name='divpassword' style="position: relative;">
						<label for='password'><i class='fa fa-key'></i>&nbsp;Password&nbsp;<b class="text-danger">*</b></label>
						<input class="form-control" type='password' name='password' id='password' placeholder='Password' title='Enter valid password' />
						<i class="fa fa-eye" id="reveal" style="position: absolute; right: 10px; top: 45px; cursor: pointer; font-size: 18px;"></i>
					</div>
					<div id='locationdiv' name='locationdiv'>
						<label for='Location'><i class='fa fa-map-marker'></i>&nbsp;Location&nbsp;<b class="text-danger">*</b></label>
						<select id='location' name='location' class="custom-select">
							<?php $item = getLocationList(); ?>
							<?php if ($item) { ?>
								<?php for ($i = 0; $i < count($item); $i++) { ?>
									<option> <?php echo $item[$i] ?> </option>
							<?php }
							} ?>
						</select>
					</div>
					<div id='loginmessage' class='loginmessage'></div>
					<button type='button' class='userloginbtn' name='userlogin' id='userlogin'>
						Login&nbsp;<i class="fa fa-sign-in"></i>
					</button>
				</form>
			</div>
		</div>
		<div id='footer' name='footer' class="text-white">
			<footer id='footer'><a href='https://www.miratechnologiesng.com'><small> Mira Technologies</a>&nbsp;&copy; 2020 All Rights Reserved.</small>
			</footer>
		</div>
	</div>
	<script src='js/login.js'></script>
</body>

</html>