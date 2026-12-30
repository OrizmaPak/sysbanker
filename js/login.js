function validateLogin() {
  var flag = 1;
  var mssg = "";

  var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  if (document.getElementById("username").value.trim().length < 1 || !semail.test(document.getElementById("username").value.trim())) {
    mssg = "Username is required <br/>";
    flag = 0;
  }

  if (document.getElementById("password").value.trim().length < 1) {
    mssg += "Password is required";
    flag = 0;
  }

  if (flag == 0) {
    document.getElementById("loginmessage").innerHTML = mssg;
    document.getElementById("loginmessage").style.visibility = "visible";
    setTimeout(() => {
      document.getElementById("loginmessage").innerHTML = "";
    }, 1000);
    return false;
  } else {
    return true;
  }
}

getAjaxObject = function () {
  var requeste;
  try {
    requeste = new XMLHttpRequest();
  } catch (error) {
    try {
      requeste = new ActiveXobject("Microsoft.XMLHTTP");
    } catch (error) {
      return "Error";
    }
  }
  return requeste;
};

function getParams() {
  var paramstr = new FormData();

  paramstr.append("username", document.getElementById("username").value);
  paramstr.append("aky", document.getElementById("password").value);
  paramstr.append("location", document.getElementById("location").options[document.getElementById("location").selectedIndex].value);

  return paramstr;
}

async function verifyUser () {
  if (!validateLogin()) return;

  try {
    document.getElementById("userlogin").innerHTML = `processing...&nbsp;&nbsp;<i class="fa fa-refresh fa-spin"></i>`;
    const res = await fetch("scripts/loginscript.php", {headers: new Headers(), method: "POST", body: getParams()}); 
    const result = await res.text();

    if (result.trim() === "INVALID USER" || result.trim() === "OTHERS") {
      document.getElementById("loginmessage").innerHTML = result;
      document.getElementById("loginmessage").classList.add("error");
      document.getElementById("loginmessage").classList.remove("success");
      document.getElementById("loginmessage").style.visibility = "visible";
      document.getElementById("userlogin").innerHTML = "Login";
    } else if (result === "SUCCESS") {
      document.getElementById("loginmessage").innerHTML = "Successful: " + result;
      document.getElementById("loginmessage").classList.remove("error");
      document.getElementById("loginmessage").classList.add("success");
      document.getElementById("loginmessage").style.visibility = "visible";
      document.getElementById("userlogin").innerHTML = `Login&nbsp;<i class="fa fa-sign-in"></i>`;
      window.location.href = "index.php";
    } else {
      document.getElementById("loginmessage").innerHTML = result;
      document.getElementById("loginmessage").classList.add("error");
      document.getElementById("loginmessage").classList.remove("success");
      document.getElementById("loginmessage").style.visibility = "visible";
      document.getElementById("userlogin").innerHTML = `Login&nbsp;<i class="fa fa-sign-in"></i>`;
    }
  } catch ({message: error}) {
    // document.getElementById("userlogin").innerHTML = `Login&nbsp;<i class="fa fa-sign-in"></i>`;  
    console.error(error)  
  } finally {
    document.getElementById("userlogin").innerHTML = `Login&nbsp;<i class="fa fa-sign-in"></i>`;
  }
};

document.getElementById("userlogin").addEventListener("click", e => {
  e.preventDefault();
  verifyUser();
});

document.getElementById("reveal").addEventListener("click", e => {
  if (e.target.classList.contains("fa-eye")) {
    e.target.classList.remove("fa-eye");
    e.target.classList.add("fa-eye-slash");
    document.getElementById("password").type = "text";
  } else {
    e.target.classList.add("fa-eye");
    e.target.classList.remove("fa-eye-slash");
    document.getElementById("password").type = "password";
  }
});
