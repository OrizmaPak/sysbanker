<?php
session_start();
if (!isset($_SESSION['verifytoken'])) {
    header("location: login.php");
}
if (isset($_SESSION['verifytoken'])) {
    if ($_SESSION['verifytoken'] != "YES") {
        header("location: login.php");
    }
}
?>
<!DOCTYPE html>
<html lang='en'>

<head>
    <meta charset='UTF-8' />
    <meta name='viewport' content='width=device-width, initial-scale=1.0, maximum-scale=1.0' />
    <title>Authenticate</title>
    <link rel="stylesheet" href="css/bootstrap.min.css" />
    <link rel='stylesheet' href='./css/login.css' type='text/css' />
    <link rel="stylesheet" href="css/fontawesome/css/font-awesome.min.css" />
    <style>
        .hide {
            display: none;
        }
    </style>
</head>

<body>
    <div class='userlogincontainer' name='divlogincontainer' id='divlogincontainer'>
        <div class="container">

            <div class="row" style="margin-top: calc((100vh/2) - 180px);">
                <div class="hy bg-white mx-auto p-4 col-lg-6 col-md-8 col-sm-12 mb-4">
                    <h4 class="text-center">Check your email for your verification Token</h4>
                    <h6 class="text-center"><i class="fa fa-shield"></i>&nbsp;Enter&nbsp;Token&nbsp;for&nbsp;Verification</h6>

                    <form id="verifytoken" name="verifytoken">

                        <div class="form-group">
                            <input type="text" class="form-control" name="token" id="token" placeholder="000000" autofocus />
                            <small class='text-danger hide' style='font-size: 11px;'>Invalid token</small>
                        </div>
                        <div id="success" class="text-success text-center"></div>
                        <div id="failure" class="text-danger text-center"></div>
                        <button type="submit" class="btn btn-sm btn-block btn-primary" id='verifybtn'>Verify&nbsp;<i class="fa fa-sign-in"></i></button>

                        <div class="mt-3">

                            <small><span style="float: left;"><a href="login.php" class="text-dark">Back&nbsp;to&nbsp;Login&nbsp;&#8594;&nbsp;</a></span></small> <br />
                        </div>
                    </form>

                </div>
            </div>
        </div>
        <script src='js/verifytoken.js'></script>
</body>

</html>