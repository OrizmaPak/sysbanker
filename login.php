<?php
session_start();
if (isset($_SESSION['username'])) {
    header('Location: index.php');
    exit;
}
include 'scripts/FunctionsPage.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sign in · Sysbanker EE</title>
  <link rel="stylesheet" href="css/fontawesome/css/font-awesome.min.css">
  <link rel="stylesheet" href="css/login.css?v=2">
  <link rel="stylesheet" href="css/seasonal.css?v=3">
  <script src="js/seasonal.js?v=1"></script>
</head>
<body>
<main id="divlogincontainer">
  <section class="brand">
    <strong><span class="symbol" aria-hidden="true"></span>Sysbanker <b>EE</b></strong>
    <div class="intro"><p>ENTERPRISE EDITION</p><h1>Banking operations,<br>in one place.</h1></div>
    <svg viewBox="0 0 700 390" aria-hidden="true">
      <defs>
        <pattern id="windows" width="19" height="23" patternUnits="userSpaceOnUse"><path fill="#90deff" opacity=".45" d="M4 4h6v11H4z"/></pattern>
        <linearGradient id="tower" x2="0" y2="1"><stop stop-color="#399afa"/><stop offset="1" stop-color="#1241aa"/></linearGradient>
      </defs>
      <circle cx="480" cy="179" r="133" fill="#63ccff" opacity=".24"/>
      <path fill="#255bd1" d="M0 225h70v-87h54v90h35v-47h66v82h63V118h80v90h68v-45h72v51h92V84h70v62h30v244H0z"/>
      <path fill="url(#windows)" d="M288 118h80v180h-80zM600 84h70v256h-70zM70 138h54v150H70z"/>
      <path fill="url(#tower)" d="M126 390V102l105-45v333zM417 390V77L533 9v381z"/>
      <path fill="#0b389a" d="M231 57l45 34v299h-45zM533 9l43 50v331h-43z"/>
      <path fill="url(#windows)" d="M126 390V102l105-45v333zM417 390V77L533 9v381z"/>
      <path fill="#072a78" d="M0 325l95-63 108 53 134-115 97 55 90 69 103-85 73 27v124H0z"/>
      <g fill="#85dfff"><path d="M172 270l156-91 156 91zM184 279h288v9H184zM175 363h306v10H175zM162 379h332v11H162z"/>
      <?php for ($x=199;$x<460;$x+=47) { ?><rect x="<?= $x ?>" y="296" width="22" height="60" rx="2"/><?php } ?></g>
      <circle cx="328" cy="236" r="15" fill="#1255bd"/>
    </svg>
  </section>
  <section id="divuserlogin">
    <form id="formuserlogin" name="formuserlogin" method="post">
      <h2>Welcome back</h2><p>Sign in to your Sysbanker account.</p>
      <label for="username">Email address</label>
      <input type="email" id="username" name="username" autocomplete="username" placeholder="name@company.com" required>
      <label for="password">Password</label>
      <div class="password"><input type="password" name="password" id="password" autocomplete="current-password" placeholder="Enter your password" required>
      <button type="button" id="reveal" class="fa fa-eye" aria-label="Show password" aria-pressed="false"></button></div>
      <label for="location">Location</label>
      <select id="location" name="location" required>
        <?php foreach ((getLocationList() ?: []) as $location) { ?>
        <option><?= htmlspecialchars($location, ENT_QUOTES, 'UTF-8') ?></option>
        <?php } ?>
      </select>
      <div id="loginmessage" role="alert"></div>
      <button type="submit" id="userlogin" name="userlogin">Sign in <span aria-hidden="true">→</span></button>
    </form>
    <footer>© <?= date('Y') ?> <a href="https://www.miratechnologiesng.com">Mira Technologies</a></footer>
  </section>
</main>
<script src="js/login.js?v=2"></script>
</body>
</html>
