function validateChangePassword() {
  var flag = 1;
  var mssg = "";
  const oldpassword = document.getElementById("loginpassword");
  const newpassword = document.getElementById("newpassword");
  const confirmpassword = document.getElementById("confirmpassword");
  if (oldpassword.value.length < 1) {
    mssg += "Old Password is Invalid <br />";
    flag = 0;
    oldpassword.classList.add("border-danger");
  } else {
    oldpassword.classList.remove("border-danger");
  }

  if (newpassword.value.trim() === "" || newpassword.value.trim().length < 6) {
    mssg += "New Password must be atleast 6 characters long <br />";
    flag = 0;
    newpassword.classList.add("border-danger");
  } else {
    newpassword.classList.remove("border-danger");
  }

  if (confirmpassword.value !== newpassword.value) {
    mssg += "Password does not match <br />";
    flag = 0;
    confirmpassword.classList.add("border-danger");
    newpassword.classList.add("border-danger");
  } else {
    confirmpassword.classList.remove("border-danger");
    newpassword.classList.remove("border-danger");
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getChangePasswordParams() {
  var paramstr = new FormData();
  paramstr.append("oldpassword", document.getElementById("loginpassword").value);
  paramstr.append("newpassword", document.getElementById("newpassword").value);

  return paramstr;
}

async function openChangePassword() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("changepassword.php");
  
  const savepassword = document.getElementById("savebutton");
  const revealpassword = document.querySelectorAll(".reveal");
  const resetbutton = document.getElementById("resetbutton");

  savepassword.addEventListener("click", saveChangedPassword, false);

  resetbutton.addEventListener("click", (e) => {
    resetForm();
  });

  revealpassword.forEach((reveal) => {
    reveal.addEventListener("click", (e) => {
      if (reveal.classList.contains("fa-eye")) {
        reveal.classList.remove("fa-eye");
        reveal.classList.add("fa-eye-slash");
        reveal.previousElementSibling.type = "text";
      } else {
        reveal.classList.add("fa-eye");
        reveal.classList.remove("fa-eye-slash");
        reveal.previousElementSibling.type = "password";
      }
    });
  });
};

async function saveChangedPassword () {
  if (!validateChangePassword()) return;  
  try {
    const result = await httpRequest("scripts/changepasswordscript.php", getChangePasswordParams());
    result === "Successfully" ? showResponse("Password change successfull"): showResponse(result);
  } catch ({message: error}) {
    showResponse(error);
  }
};

function logoutcurrentuser(event) {
  var params = "logout=1";
  var request = getAjaxObject();

  request.open("POST", "scripts/logoutscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 1) {
    }
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText === "logout") {
        location.href = "login.php";
      }
    } else {
    }

    event.stopPropagation();
  };
  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
}

/**************************Users****************************************************************/

createUser = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  var params = "menuitem=newuser";
  var sysf = document.getElementById("sysfootpanel");
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "userpage.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;
        hideLoader();

        document.getElementById("userphotoname").onchange = function (event) {
          //var selectedfile = document.getElementById('photofile');
          var selectedfile = event.target.files[0];
          document.getElementById("sysfootpanel").innerHTML = selectedfile.name;
          var reader = new FileReader();

          var imgtag = document.getElementById("userphoto");
          imgtag.title = selectedfile.name;

          reader.onload = function (event) {
            imgtag.src = event.target.result;
          };
          reader.readAsDataURL(selectedfile);
        };
        var savenewuser = document.getElementById("savebutton");
        savenewuser.addEventListener("click", saveUser, false);

        var retruser = document.getElementById("retrieveuser");
        retruser.addEventListener("click", retrieveUser, false);

        var deluser = document.getElementById("deleteuser");
        deluser.addEventListener("click", (e) => {
          document.querySelector(".deleteconfirm").classList.remove("hide");
        });

        document.getElementById("deleteconfirm").addEventListener("click", (e) => {
          e.preventDefault();
          removeUser();
        });

        const revealpassword = document.querySelectorAll(".reveal");
        revealpassword.forEach((reveal) => {
          reveal.addEventListener("click", (e) => {
            if (reveal.classList.contains("fa-eye")) {
              reveal.classList.remove("fa-eye");
              reveal.classList.add("fa-eye-slash");
              reveal.previousElementSibling.type = "text";
            } else {
              reveal.classList.add("fa-eye");
              reveal.classList.remove("fa-eye-slash");
              reveal.previousElementSibling.type = "password";
            }
          });
        });

        /********Get list of supervisors *******************************************/
        document.getElementById("location").onchange = function (event) {
          var inparams = "location=" + document.getElementById("location").options[document.getElementById("location").selectedIndex].value;
          var inrequest = getAjaxObject();
          showLoader();
          inrequest.open("POST", "scripts/supervisors.php", true);

          inrequest.onreadystatechange = function () {
            if (inrequest.readyState == 4) {
              if (inrequest.status == 200) {
                hideLoader();
                var userdata = JSON.parse(inrequest.responseText);
                console.log("user data ", userdata);
                if (userdata["result"] === "SUCCESS") {
                  var adminhead = document.getElementById("adminhead");
                  var inneroptions = "";
                  for (var i = 0; i < userdata.data.length; i++) {
                    inneroptions +=
                      "<option value='" +
                      userdata["data"][i]["email"] +
                      "'>" +
                      userdata["data"][i]["firstname"] +
                      " " +
                      userdata["data"][i]["middlename"] +
                      " " +
                      userdata["data"][i]["lastname"] +
                      "</option>";
                    //adminhead.options[i] = new Option(userdata["data"][i]["firstname"] + " " + userdata["data"][i]["middlename"] + " " + userdata["data"][i]["lastname"],userdata.data[i].email);
                  }
                  adminhead.innerHTML = inneroptions;
                }
              }
            }
            event.preventDefault();
          };

          inrequest.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
          inrequest.setRequestHeader("Content-length", inparams.length);
          inrequest.setRequestHeader("Connection", "close");
          inrequest.send(encodeURI(inparams));
        };
      }
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

saveUser = function (e) {
  if (!validateUserPage()) {
    return;
  }
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/userpagescript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText == "You have exceeded your allocated number of users. You may need to increase your allocation") {
        showResponse(request.responseText);
      } else if (request.responseText == "could not save user photo file type not supported. Only gif, jpeg, jpg, png, bmp are allowed") {
        showResponse(request.responseText);
      } else {
        document.getElementById("sysmainpanel").innerHTML = `
          <div class='d-flex justify-content-center mt-5'>
            <div class='bg-light shadow p-2' id="printcontainer">
                <div class='d-flex justify-content-center p-2'>
                    <button onclick='createUser()' class='btn btn-sm btn-success text-white m-1'>New&nbsp;User</button>
                </div>
                ${request.responseText}
            </div>
        </div>`;
      }
      //   showResponse(request.responseText);
    } else {
      hideLoader();
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getNewParams());
};

async function retrieveUser () {
  if (document.getElementById("email").value.trim() === "") {
    document.getElementById("email").classList.add("border-danger");
    return;
  }
  document.getElementById("email").classList.remove("border-danger");

  const loadinguser = document.getElementById("loadinguser");

  const params = new FormData();
  params.append("username", document.getElementById("email").value);
  params.append("location", document.getElementById("location").options[document.getElementById("location").selectedIndex].value);
  try {
  loadinguser.classList.remove("hide");
  const result = await httpJsonRequest("scripts/getuser.php", params);

  if(result.status) {
    $(`#userrole option[value='${result.data.userrole}']`).prop("selected", true);
    $(`#adminhead option[value='${result.data.adminheademail}']`).prop("selected", true);
    document.getElementById("lastname").value = result.data.lastname;
    document.getElementById("firstname").value = result.data.firstname;
    document.getElementById("email").value = result.data.emailaddress;
    document.getElementById("userphoto").src = `images/${result.data.userphotoname}`;
    document.getElementById("telephone").value = result.data.mobilenumber;
    document.getElementById("othernames").value = result.data.middlename;
    document.getElementById("contactaddress").value = result.data.contactaddress;
  } else {
    $(`#userrole option[value='']`).prop("selected", true);
    $(`#adminhead option[value='']`).prop("selected", true);
    document.getElementById("userphoto").src = "";
    resetForm();
    toastr.error("no record found");
  }
  } catch({message: error}) {
    showResponse("oops !!! something went wrong. Try again");
  } finally {
    loadinguser.classList.add("hide");
  }
};

removeUser = function (e) {
  closeConfirm();
  var params =
    "username=" +
    document.getElementById("email").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/removeu.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseText != null) {
          hideLoader();
          showResponse(request.responseText);
        }
      }
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

function validateUserPage() {
  var flag = 1;
  var mssg = "";
  let imageType = ["gif", "png", "jpg", "jpeg", "bmp", "pdf", "doc", "docx"];
  if (document.getElementById("loginpassword").value.length < 1) {
    mssg += "User Password is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("confirmpassword").value.length < 1 || document.getElementById("confirmpassword").value != document.getElementById("loginpassword").value) {
    mssg += "Confirm Password is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("userrole").value.trim() === "") {
    mssg += "Please select User Role <br />";
    flag = 0;
  }
  if (document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1) {
    mssg += "Please select Location <br />";
    flag = 0;
  }

  if (document.getElementById("lastname").value.length < 1) {
    mssg += "Last Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("firstname").value.length < 1) {
    mssg += "First Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("othernames").value.length < 1) {
    mssg += "Other Names is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("contactaddress").value.length < 1) {
    mssg += "Contact Address is Invalid <br />";
    flag = 0;
  }
  var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  if (document.getElementById("email").value.length < 1 || !semail.test(document.getElementById("email").value)) {
    mssg += "Email is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("telephone").value.length < 1) {
    mssg += "Phone is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("adminhead").value.length < 1) {
    mssg += "Department Head is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("userphotoname").files.length > 0) {
    if (
      !imageType.includes(
        document
          .getElementById("userphotoname")
          .value.substring(document.getElementById("userphotoname").value.lastIndexOf(".") + 1)
          .toLowerCase()
      )
    ) {
      mssg += "Please select a valid image type. Image format must be jpg,png,gif,gif, pdf, doc, docx or bmp <br />";
      flag = 0;
    }
  }

  /*if(document.getElementById('adminheademail').value.length < 1 || ! semail.test(document.getElementById('adminheademail').value)){
					mssg += 'Department Head Email is Invalid <br />';
					flag =0;
				}*/
  if (flag == 0) {
    toastr.error(mssg);
    // document.getElementById("sysfootpanel").innerHTML = mssg;
    //document.getElementById('sysfootpanel').style.visibility = 'visible';
    // document.getElementById("sysfootpanel").style.display = "block";
    return false;
  } else {
    return true;
  }
}

function getNewParams() {
  var paramstr = new FormData();
  let userphoto = document.getElementById("userphotoname");

  paramstr.append("username", document.getElementById("email").value);
  paramstr.append("password", document.getElementById("loginpassword").value);
  paramstr.append("userrole", document.getElementById("userrole").options[document.getElementById("userrole").selectedIndex].value);
  paramstr.append("location", document.getElementById("location").options[document.getElementById("location").selectedIndex].value);
  paramstr.append("firstname", document.getElementById("firstname").value);
  paramstr.append("middlename", document.getElementById("othernames").value);
  paramstr.append("lastname", document.getElementById("lastname").value);
  paramstr.append("contactaddress", document.getElementById("contactaddress").value);
  paramstr.append("emailaddress", document.getElementById("email").value);
  paramstr.append("mobilenumber", document.getElementById("telephone").value);
  paramstr.append("adminhead", document.getElementById("adminhead").value);
  paramstr.append("adminheademail", document.getElementById("adminhead").value);
  paramstr.append("photofilename", userphoto.files.length > 0 ? userphoto.files[0].name : "");
  paramstr.append("userphotoname", userphoto.files.length > 0 ? userphoto.files[0] : "");
  paramstr.append("status", userphoto.files.length > 0 ? userphoto.files[0].size : "");

  return paramstr;
}

openPersonnelProfile = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  var params = "menuitem=personnelprofile";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "profile.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        document.getElementById("userphotoname").onchange = function (event) {
          //var selectedfile = document.getElementById('photofile');
          var selectedfile = event.target.files[0];
          document.getElementById("sysfootpanel").innerHTML = selectedfile.name;
          var reader = new FileReader();

          var imgtag = document.getElementById("userphoto");
          imgtag.title = selectedfile.name;

          reader.onload = function (event) {
            imgtag.src = event.target.result;
          };
          reader.readAsDataURL(selectedfile);
        };
        var saveprofile = document.getElementById("savebutton");
        saveprofile.addEventListener("click", savePersonnelProfile, false);

        var retrprofile = document.getElementById("retrievebutton");
        retrprofile.addEventListener("click", retrievePersonnelProfile, false);

        var delprofile = document.getElementById("deletebutton");
        delprofile.addEventListener("click", removePersonnelProfile, false);

        var resetf = document.getElementById("resetbutton");
        resetf.addEventListener("click", resetForm, false);

        //document.getElementById('partnerbutton').onclick = function(e){
        //for(var i=0;i<document.getElementById('numbpersons').value;i++){
        //addBioDataInfo();
        //}
        //}

        document.getElementById("maritalstatus").onchange = function (e) {
          if (document.getElementById("maritalstatus").value == "SINGLE") {
            document.getElementById("marriageregistration").value = "";
            document.getElementById("marriageregistration").disabled = true;
            document.getElementById("mareacode").value = "";
            document.getElementById("mareacode").disabled = true;
          } else {
            document.getElementById("marriageregistration").disabled = false;
            document.getElementById("mareacode").disabled = false;
          }
        };

        document.getElementById("marriageregistration").onchange = function (e) {
          var mreg = document.getElementById("marriageregistration").value;
          var mregarray = mreg.split(" ");
          var mregsize = mregarray.length;
          var mregcode = mregarray[mregsize - 1].charAt(1) + "" + mregarray[mregsize - 1].charAt(2);
          //document.getElementById('mareacode').value = mregcode;
          document.getElementById("mareacode").value = mreg;
          //alert('M CODE: ' + mregcode);
        };
      }
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

savePersonnelProfile = function (e) {
  if (!validatePersonnelProfile()) {
    return;
  }

  var ans = confirm(
    "Do you want to save this entry? If you are using an existing Staff ID, the existing staff record will automatically be updated. Do you want to continue?"
  );
  if (ans == false) {
    return;
  }

  var request = getAjaxObject();

  // try {
  //   if (request.upload && document.getElementById("userphotoname").files[0].type == "image/jpeg") {
  //     document.getElementById("sysfootpanel").innerHTML = "image type: " + document.getElementById("userphotoname").files[0].type;
  //   }
  // } catch (ex) {
  //   alert("The file type is unspecified");
  // }

  request.open("POST", "scripts/profilescript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      var respstr = request.responseText;
      if (respstr == "Successful") {
        showResponse("<b>" + request.responseText + "</b>");
        resetForm();
      }
      showResponse("<b>" + request.responseText + "</b>");
    } else {
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getPersonnelProfileParams());
};

retrievePersonnelProfile = function (e) {
  if (
    (document.getElementById("privateemail").value.length < 1 && document.getElementById("companyemail").value.length < 1) ||
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value.length < 1
  )
    return;

  var params =
    "staffid=" +
    document.getElementById("staffid").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value +
    "&privateemail=" +
    document.getElementById("privateemail").value.length +
    "&companyemail=" +
    document.getElementById("companyemail").value.length;
  var request = getAjaxObject();

  request.open("POST", "scripts/retrieveprofile.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        if (request.responseXML != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = request.responseXML;
          document.getElementById("staffid").value = userdata.getElementsByTagName("staffid")[0].firstChild.nodeValue;
          //document.getElementById('jobcardno').value = userdata.getElementsByTagName('jobcardno')[0].firstChild.nodeValue;
          document.getElementById("lastname").value = userdata.getElementsByTagName("lastname")[0].firstChild.nodeValue;
          document.getElementById("firstname").value = userdata.getElementsByTagName("firstname")[0].firstChild.nodeValue;
          document.getElementById("gender").value = userdata.getElementsByTagName("gender")[0].firstChild.nodeValue;
          document.getElementById("maritalstatus").value = userdata.getElementsByTagName("maritalstatus")[0].firstChild.nodeValue;
          document.getElementById("nationality").value = userdata.getElementsByTagName("nationality")[0].firstChild.nodeValue;
          document.getElementById("mtelephone").value = userdata.getElementsByTagName("mtelephone")[0].firstChild.nodeValue;

          try {
            document.getElementById("othernames").value = userdata.getElementsByTagName("othernames")[0].firstChild.nodeValue;
          } catch (ex) {}
          document.getElementById("city").value = userdata.getElementsByTagName("city")[0].firstChild.nodeValue;
          document.getElementById("state").value = userdata.getElementsByTagName("state")[0].firstChild.nodeValue;
          document.getElementById("homeaddress").value = userdata.getElementsByTagName("homeaddress")[0].firstChild.nodeValue;
          document.getElementById("officeaddress").value = userdata.getElementsByTagName("officeaddress")[0].firstChild.nodeValue;
          document.getElementById("ltelephone").value = userdata.getElementsByTagName("telephone")[0].firstChild.nodeValue;
          document.getElementById("privateemail").value = userdata.getElementsByTagName("privateemail")[0].firstChild.nodeValue;
          document.getElementById("companyemail").value = userdata.getElementsByTagName("companyemail")[0].firstChild.nodeValue;
          document.getElementById("healthstatus").value = userdata.getElementsByTagName("healthstatus")[0].firstChild.nodeValue;
          document.getElementById("department").value = userdata.getElementsByTagName("department")[0].firstChild.nodeValue;
          document.getElementById("level").value = userdata.getElementsByTagName("level")[0].firstChild.nodeValue;
          document.getElementById("officetitle").value = userdata.getElementsByTagName("officetitle")[0].firstChild.nodeValue;
          document.getElementById("employeetype").value = userdata.getElementsByTagName("employeetype")[0].firstChild.nodeValue;
          document.getElementById("overtimerate").value = userdata.getElementsByTagName("overtimerate")[0].firstChild.nodeValue;
          document.getElementById("dailyph").value = userdata.getElementsByTagName("dailyph")[0].firstChild.nodeValue;
          document.getElementById("amountunit").value = userdata.getElementsByTagName("amountunit")[0].firstChild.nodeValue;
          document.getElementById("vacationperiod").value = userdata.getElementsByTagName("vacationperiod")[0].firstChild.nodeValue;

          var strday = userdata.getElementsByTagName("day")[0].firstChild.nodeValue;
          var strmonth = userdata.getElementsByTagName("month")[0].firstChild.nodeValue;

          if (strmonth.charAt(0) == "0") {
            strmonth = strmonth.charAt(1);
          }
          if (strday.charAt(0) == "0") {
            strday = strday.charAt(1);
          }

          document.getElementById("day").value = strday; //userdata.getElementsByTagName('day')[0].firstChild.nodeValue;
          document.getElementById("month").value = strmonth; //userdata.getElementsByTagName('month')[0].firstChild.nodeValue;
          document.getElementById("year").value = userdata.getElementsByTagName("year")[0].firstChild.nodeValue;

          if (userdata.getElementsByTagName("year1")[0].firstChild.nodeValue != "1970") {
            var strday1 = userdata.getElementsByTagName("day1")[0].firstChild.nodeValue;
            var strmonth1 = userdata.getElementsByTagName("month1")[0].firstChild.nodeValue;

            if (strmonth1.charAt(0) == "0") {
              strmonth1 = strmonth1.charAt(1);
            }
            if (strday1.charAt(0) == "0") {
              strday1 = strday1.charAt(1);
            }

            document.getElementById("day1").value = strday1; //userdata.getElementsByTagName('day1')[0].firstChild.nodeValue;
            document.getElementById("month1").value = strmonth1; //userdata.getElementsByTagName('month1')[0].firstChild.nodeValue;
            document.getElementById("year1").value = userdata.getElementsByTagName("year1")[0].firstChild.nodeValue;
          }
          if (userdata.getElementsByTagName("year2")[0].firstChild.nodeValue != "1970") {
            var strday2 = userdata.getElementsByTagName("day2")[0].firstChild.nodeValue;
            var strmonth2 = userdata.getElementsByTagName("month2")[0].firstChild.nodeValue;

            if (strmonth2.charAt(0) == "0") {
              strmonth2 = strmonth2.charAt(1);
            }
            if (strday2.charAt(0) == "0") {
              strday2 = strday2.charAt(1);
            }
            document.getElementById("day2").value = strday2; //userdata.getElementsByTagName('day2')[0].firstChild.nodeValue;
            document.getElementById("month2").value = strmonth2; //userdata.getElementsByTagName('month2')[0].firstChild.nodeValue;
            document.getElementById("year2").value = userdata.getElementsByTagName("year2")[0].firstChild.nodeValue;
          }

          //added newly 03/11/2016
          try {
            document.getElementById("htelephone").value = userdata.getElementsByTagName("htelephone")[0].firstChild.nodeValue;
            document.getElementById("birthplace").value = userdata.getElementsByTagName("birthplace")[0].firstChild.nodeValue;
            document.getElementById("marriageregistration").value = userdata.getElementsByTagName("marriageregistration")[0].firstChild.nodeValue;
            document.getElementById("motherslastname").value = userdata.getElementsByTagName("motherslastname")[0].firstChild.nodeValue;
            document.getElementById("mothersname").value = userdata.getElementsByTagName("mothersname")[0].firstChild.nodeValue;
            document.getElementById("fatherslastname").value = userdata.getElementsByTagName("fatherslastname")[0].firstChild.nodeValue;
            document.getElementById("fathersname").value = userdata.getElementsByTagName("fathersname")[0].firstChild.nodeValue;
            document.getElementById("fax").value = userdata.getElementsByTagName("fax")[0].firstChild.nodeValue;
            document.getElementById("passportnumber").value = userdata.getElementsByTagName("passportnumber")[0].firstChild.nodeValue;
            //document.getElementById('released').value = userdata.getElementsByTagName('released')[0].firstChild.nodeValue;
            document.getElementById("eyescolour").value = userdata.getElementsByTagName("eyescolour")[0].firstChild.nodeValue;
            document.getElementById("taxcode").value = userdata.getElementsByTagName("taxcode")[0].firstChild.nodeValue;
            document.getElementById("qualification").value = userdata.getElementsByTagName("qualification")[0].firstChild.nodeValue;
            document.getElementById("profession").value = userdata.getElementsByTagName("profession")[0].firstChild.nodeValue;
            document.getElementById("citizenship").value = userdata.getElementsByTagName("citizenship")[0].firstChild.nodeValue;
            /*document.getElementById('militaryposition').value = userdata.getElementsByTagName('militaryposition')[0].firstChild.nodeValue;
						document.getElementById('leveragecommon').value = userdata.getElementsByTagName('leveragecommon')[0].firstChild.nodeValue;
						document.getElementById('militarydistrict').value = userdata.getElementsByTagName('militarydistrict')[0].firstChild.nodeValue;
						document.getElementById('yearimmigrated').value = userdata.getElementsByTagName('yearimmigrated')[0].firstChild.nodeValue;
						document.getElementById('foreignoffice').value = userdata.getElementsByTagName('foreignoffice')[0].firstChild.nodeValue;
						document.getElementById('lastresidencetown').value = userdata.getElementsByTagName('lastresidencetown')[0].firstChild.nodeValue;*/
            document.getElementById("height").value = userdata.getElementsByTagName("height")[0].firstChild.nodeValue;
            /*document.getElementById('residencepermit').value = userdata.getElementsByTagName('residencepermit')[0].firstChild.nodeValue;
						document.getElementById('municipality').value = userdata.getElementsByTagName('municipality')[0].firstChild.nodeValue;*/

            /*var strdayarr = userdata.getElementsByTagName('dayarr')[0].firstChild.nodeValue;
						var strmontharr = userdata.getElementsByTagName('montharr')[0].firstChild.nodeValue;

						if(strmontharr.charAt(0) == '0'){ strmontharr = strmontharr.charAt(1); }
						if(strdayarr.charAt(0) == '0'){ strdayarr = strdayarr.charAt(1); }

						document.getElementById('dayarr').value = strdayarr; //userdata.getElementsByTagName('day')[0].firstChild.nodeValue;
						document.getElementById('montharr').value = strmontharr; //userdata.getElementsByTagName('month')[0].firstChild.nodeValue;
						document.getElementById('yeararr').value = userdata.getElementsByTagName('yeararr')[0].firstChild.nodeValue;

						var strdaymr = userdata.getElementsByTagName('daymr')[0].firstChild.nodeValue;
						var strmonthmr = userdata.getElementsByTagName('monthmr')[0].firstChild.nodeValue;

						if(strmonthmr.charAt(0) == '0'){ strmonthmr = strmonthmr.charAt(1); }
						if(strdaymr.charAt(0) == '0'){ strdaymr = strdaymr.charAt(1); }

						document.getElementById('daymr').value = strdaymr; //userdata.getElementsByTagName('day')[0].firstChild.nodeValue;
						document.getElementById('monthmr').value = strmonthmr; //userdata.getElementsByTagName('month')[0].firstChild.nodeValue;
						document.getElementById('yearmr').value = userdata.getElementsByTagName('yearmr')[0].firstChild.nodeValue;*/

            var strdayrel = userdata.getElementsByTagName("dayrel")[0].firstChild.nodeValue;
            var strmonthrel = userdata.getElementsByTagName("monthrel")[0].firstChild.nodeValue;

            if (strmonthrel.charAt(0) == "0") {
              strmonthrel = strmonthrel.charAt(1);
            }
            if (strdayrel.charAt(0) == "0") {
              strdayrel = strdayrel.charAt(1);
            }

            document.getElementById("dayrel").value = strdayrel; //userdata.getElementsByTagName('day')[0].firstChild.nodeValue;
            document.getElementById("monthrel").value = strmonthrel; //userdata.getElementsByTagName('month')[0].firstChild.nodeValue;
            document.getElementById("yearrel").value = userdata.getElementsByTagName("yearrel")[0].firstChild.nodeValue;

            document.getElementById("birthareacode").value = userdata.getElementsByTagName("birthareacode")[0].firstChild.nodeValue;
            document.getElementById("mareacode").value = userdata.getElementsByTagName("mareacode")[0].firstChild.nodeValue;
            //document.getElementById('rareacode').value = userdata.getElementsByTagName('rareacode')[0].firstChild.nodeValue;
            //document.getElementById('townareacode').value = userdata.getElementsByTagName('townareacode')[0].firstChild.nodeValue;

            //document.getElementById('minorchildren').value = userdata.getElementsByTagName('minorchildren')[0].firstChild.nodeValue;

            if (userdata.getElementsByTagName("maritalstatus")[0].firstChild.nodeValue == "SINGLE") {
              document.getElementById("marriageregistration").value = "";
              document.getElementById("mareacode").value = "";
              document.getElementById("marriageregistration").disabled = true;
              document.getElementById("mareacode").disabled = true;
            }

            /*if(userdata.getElementsByTagName('minorchildren')[0].firstChild.nodeValue == 'NO'){
							document.getElementById('daymr').value = '';
							document.getElementById('monthmr').value = '';
							document.getElementById('yearmr').value = '';
							document.getElementById('daymr').disabled = true;
							document.getElementById('monthmr').disabled = true;
							document.getElementById('yearmr').disabled = true;
						}*/
          } catch (ex) {}
          //end of new code

          document.getElementById("kinemail").value = userdata.getElementsByTagName("kinemail")[0].firstChild.nodeValue;
          document.getElementById("kintelephone").value = userdata.getElementsByTagName("kintelephone")[0].firstChild.nodeValue;
          document.getElementById("relationship").value = userdata.getElementsByTagName("relationship")[0].firstChild.nodeValue;
          document.getElementById("nextofkin").value = userdata.getElementsByTagName("nextofkin")[0].firstChild.nodeValue;
          document.getElementById("kinaddress").value = userdata.getElementsByTagName("kinaddress")[0].firstChild.nodeValue;
          var imgtag = document.getElementById("userphoto");
          imgtag.src = "images/" + userdata.getElementsByTagName("photofilename")[0].firstChild.nodeValue;

          try {
            document.getElementById("ftelephone").value = userdata.getElementsByTagName("ftelephone")[0].firstChild.nodeValue;
          } catch (ex) {}
        }
        //fs += request.responseText;
        // document.getElementById("sysfootpanel").innerHTML = document.location.hostname + "/images/" + userdata.getElementsByTagName("photofilename")[0].firstChild.nodeValue;
      } else {
        // showResponse("Error reading xml:  " + request.status);
      }
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

removePersonnelProfile = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  var innerstr = "";

  //var params = 'staffid=' + document.getElementById('staffid').value + '&location=' + document.getElementById('location').options[document.getElementById('location').selectedIndex].value;
  var params =
    "staffid=" +
    document.getElementById("staffid").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value +
    "&privateemail=" +
    document.getElementById("privateemail").value.length +
    "&companyemail=" +
    document.getElementById("companyemail").value.length;
  var request = getAjaxObject();

  request.open("POST", "scripts/removeprofile.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        if (request.responseText != null) {
          showResponse(request.responseText);
        }
      }
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

function getPersonnelProfileParams() {
  var paramstr = new FormData();

  paramstr.append("staffid", document.getElementById("staffid").value);
  paramstr.append("jobcardno", document.getElementById("staffid").value);
  paramstr.append("nationality", document.getElementById("nationality").value);
  paramstr.append("city", document.getElementById("city").value);
  paramstr.append("state", document.getElementById("state").value);
  paramstr.append("maritalstatus", document.getElementById("maritalstatus").options[document.getElementById("maritalstatus").selectedIndex].value);
  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);

  paramstr.append("day1", document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value);
  paramstr.append("month1", document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value);
  paramstr.append("year1", document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value);

  paramstr.append("day2", document.getElementById("day2").options[document.getElementById("day2").selectedIndex].value);
  paramstr.append("month2", document.getElementById("month2").options[document.getElementById("month2").selectedIndex].value);
  paramstr.append("year2", document.getElementById("year2").options[document.getElementById("year2").selectedIndex].value);

  paramstr.append("lastname", document.getElementById("lastname").value);
  paramstr.append("firstname", document.getElementById("firstname").value);
  paramstr.append("othernames", document.getElementById("othernames").value);
  paramstr.append("gender", document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value);

  paramstr.append("homeaddress", document.getElementById("homeaddress").value);
  paramstr.append("officeaddress", document.getElementById("officeaddress").value);
  paramstr.append("healthstatus", document.getElementById("healthstatus").value);
  paramstr.append("privateemail", document.getElementById("privateemail").value);
  paramstr.append("companyemail", document.getElementById("companyemail").value);
  paramstr.append("telephone", document.getElementById("ltelephone").value);
  paramstr.append("ftelephone", document.getElementById("ftelephone").value);

  paramstr.append("department", document.getElementById("department").value);
  paramstr.append("level", document.getElementById("level").value);
  paramstr.append("officetitle", document.getElementById("officetitle").value);
  paramstr.append("employeetype", document.getElementById("employeetype").value);
  paramstr.append("overtimerate", document.getElementById("overtimerate").value);
  paramstr.append("dailyph", document.getElementById("dailyph").value);
  paramstr.append("amountunit", document.getElementById("amountunit").value);
  paramstr.append("vacationperiod", document.getElementById("vacationperiod").value);

  paramstr.append("nextofkin", document.getElementById("nextofkin").value);
  paramstr.append("kintelephone", document.getElementById("kintelephone").value);
  paramstr.append("kinemail", document.getElementById("kinemail").value);
  paramstr.append("kinaddress", document.getElementById("kinaddress").value);
  paramstr.append("relationship", document.getElementById("relationship").value);

  paramstr.append("htelephone", document.getElementById("htelephone").value);
  paramstr.append("mtelephone", document.getElementById("mtelephone").value);
  paramstr.append("birthplace", document.getElementById("birthplace").value);

  paramstr.append("marriageregistration", document.getElementById("marriageregistration").value);
  paramstr.append("mothersname", document.getElementById("motherslastname").value + " " + document.getElementById("mothersname").value);
  paramstr.append("fathersname", document.getElementById("fatherslastname").value + " " + document.getElementById("fathersname").value);
  paramstr.append("fax", document.getElementById("fax").value);
  paramstr.append("passportnumber", document.getElementById("passportnumber").value);
  //paramstr.append('released',document.getElementById('released').value);
  paramstr.append("eyescolour", document.getElementById("eyescolour").value);
  paramstr.append("taxcode", document.getElementById("taxcode").value);
  paramstr.append("qualification", document.getElementById("quali").options[document.getElementById("quali").selectedIndex].value);

  //paramstr.append('minorchildren',document.getElementById('minorchildren').options[document.getElementById('minorchildren').selectedIndex].value);

  paramstr.append("profession", document.getElementById("profession").value);
  //paramstr.append('citizenship',document.getElementById('citizenship').value);
  paramstr.append("citizenship", document.getElementById("citizenship").options[document.getElementById("citizenship").selectedIndex].value);
  //paramstr.append('militaryposition',document.getElementById('militaryposition').value);
  //paramstr.append('leveragecommon',document.getElementById('leveragecommon').value);
  //paramstr.append('militarydistrict',document.getElementById('militarydistrict').value);
  //paramstr.append('foreignoffice',document.getElementById('foreignoffice').value);
  //paramstr.append('lastresidencetown',document.getElementById('lastresidencetown').value);
  //paramstr.append('lastresidencetown',document.getElementById('lastresidencetown').options[document.getElementById('lastresidencetown').selectedIndex].value);
  paramstr.append("height", document.getElementById("height").value);
  //paramstr.append('residencepermit',document.getElementById('residencepermit').value);
  //paramstr.append('municipality',document.getElementById('municipality').value);
  //paramstr.append('municipality',document.getElementById('municipality').options[document.getElementById('municipality').selectedIndex].value);

  paramstr.append("birthareacode", document.getElementById("birthareacode").value);
  paramstr.append("mareacode", document.getElementById("mareacode").value);
  //paramstr.append('mareacode',document.getElementById('mareacode').options[document.getElementById('mareacode').selectedIndex].value);
  //paramstr.append('rareacode',document.getElementById('rareacode').value);
  //paramstr.append('rareacode',document.getElementById('rareacode').options[document.getElementById('rareacode').selectedIndex].value);
  //paramstr.append('townareacode',document.getElementById('townareacode').value);
  //paramstr.append('townareacode',document.getElementById('townareacode').options[document.getElementById('townareacode').selectedIndex].value);

  /*paramstr.append('yearimmigrated',document.getElementById('yearimmigrated').options[document.getElementById('yearimmigrated').selectedIndex].value);
		paramstr.append('dayarr',document.getElementById('dayarr').options[document.getElementById('dayarr').selectedIndex].value);
		paramstr.append('montharr',document.getElementById('montharr').options[document.getElementById('montharr').selectedIndex].value);
		paramstr.append('yeararr',document.getElementById('yeararr').options[document.getElementById('yeararr').selectedIndex].value);

		paramstr.append('daymr',document.getElementById('daymr').options[document.getElementById('daymr').selectedIndex].value);
		paramstr.append('monthmr',document.getElementById('monthmr').options[document.getElementById('monthmr').selectedIndex].value);
		paramstr.append('yearmr',document.getElementById('yearmr').options[document.getElementById('yearmr').selectedIndex].value);*/

  paramstr.append("dayrel", document.getElementById("dayrel").options[document.getElementById("dayrel").selectedIndex].value);
  paramstr.append("monthrel", document.getElementById("monthrel").options[document.getElementById("monthrel").selectedIndex].value);
  paramstr.append("yearrel", document.getElementById("yearrel").options[document.getElementById("yearrel").selectedIndex].value);

  try {
    paramstr.append("photofilename", document.getElementById("userphotoname").files[0].name);
    paramstr.append("userphotoname", document.getElementById("userphotoname").files[0]);
    paramstr.append("status", document.getElementById("userphotoname").files[0].size);
  } catch (ex) {
    paramstr.append("photofilename", "-");
    paramstr.append("userphotoname", "-");
    paramstr.append("status", "-");
  }

  return paramstr;
}

function validatePersonnelProfile() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("staffid").value.length < 1) {
    mssg += "staff id is Invalid <br />";
    //flag =0;
  }

  if (document.getElementById("day").options[document.getElementById("day").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    //flag =0;
  }
  if (document.getElementById("month").options[document.getElementById("month").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    //flag =0;
  }
  if (document.getElementById("year").options[document.getElementById("year").selectedIndex].value.length < 1) {
    mssg += "Please select date <br />";
    //flag =0;
  }

  if (document.getElementById("lastname").value.length < 1) {
    mssg += "Last Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("firstname").value.length < 1) {
    mssg += "First Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("nationality").value.length < 1) {
    mssg += "Nationalit is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("city").value.length < 1) {
    mssg += "City is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("state").value.length < 1) {
    mssg += "State is Invalid <br />";
    //flag =0;
  }

  if (document.getElementById("homeaddress").value.length < 1) {
    mssg += "Home Address is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("officeaddress").value.length < 1) {
    mssg += "Office Address is Invalid <br />";
    //flag =0;
  }

  var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  if (document.getElementById("privateemail").value.length < 1 || !semail.test(document.getElementById("privateemail").value)) {
    mssg += "Private Email is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("companyemail").value.length < 1 || !semail.test(document.getElementById("companyemail").value)) {
    mssg += "Company Email is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("kinemail").value.length < 1 || !semail.test(document.getElementById("kinemail").value)) {
    mssg += "Kin Email is Invalid <br />";
    //flag =0;
  }

  if (document.getElementById("mtelephone").value.length < 1) {
    mssg += "mobile Phone is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("ftelephone").value.length < 1) {
    mssg += "Foreign Phone is blank <br />";
  }

  if (document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value.length < 1) {
    mssg += "Please select gender <br />";
    flag = 0;
  }
  if (document.getElementById("maritalstatus").options[document.getElementById("maritalstatus").selectedIndex].value.length < 1) {
    mssg += "Please select marital status <br />";
    flag = 0;
  }
  if (document.getElementById("department").value.length < 1) {
    mssg += "Department is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("level").value.length < 1) {
    mssg += "Level is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("officetitle").value.length < 1) {
    mssg += "Title is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("employeetype").value.length < 1) {
    mssg += "Employee type is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("overtimerate").value.length < 1 || isNaN(parseFloat(document.getElementById("overtimerate").value))) {
    mssg += "overtime rate/hour is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("dailyph").value.length < 1 || isNaN(parseFloat(document.getElementById("dailyph").value))) {
    mssg += "daily PH allowable is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("amountunit").value.length < 1 || isNaN(parseFloat(document.getElementById("amountunit").value))) {
    mssg += "amount unit is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("vacationperiod").value.length < 1 || isNaN(parseFloat(document.getElementById("vacationperiod").value))) {
    mssg += "vacation period is Invalid <br />";
    //flag =0;
  }

  if (document.getElementById("healthstatus").value.length < 1) {
    mssg += "Health status is Invalid <br />";
    //flag =0;
  }

  if (document.getElementById("nextofkin").value.length < 1) {
    mssg += "next of kin is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("kintelephone").value.length < 1) {
    mssg += "next of kin telephone is Invalid <br />";
    //flag =0;
  }
  if (document.getElementById("relationship").value.length < 1) {
    mssg += "next of kin relationship is Invalid <br />";
    //flag =0;
  }

  if (document.getElementById("kinaddress").value.length < 1) {
    mssg += "next of kin address is Invalid <br />";
    //flag =0;
  }

  if (flag == 0) {
    // document.getElementById("sysfootpanel").innerHTML = mssg;
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

openPayrollEntry = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  var params = "menuitem=payroll";

  var sysf = document.getElementById("sysfootpanel");
  var request = getAjaxObject();

  request.open("POST", "payrollmain.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", savePayrollEntry, false);

        var resetf = document.getElementById("resetbutton");
        resetf.addEventListener("click", resetForm, false);

        //var retrdoc = document.getElementById('retrievebutton');
        //retrdoc.addEventListener('click',retrieveDocumentation,false);

        //var deluser = document.getElementById('deleteuser');
        //deluser.addEventListener('click',removeUser,false);
      }
      showResponse(request.responseText);
    } else {
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

savePayrollEntry = function (e) {
  if (!validatePayrollEntry()) {
    return;
  }

  var ans = confirm(
    "Do you want to save this entry? If you already have an existing payroll entry for the specified month, saving this record may duplicate the records. Do you want to continue?"
  );
  if (ans == false) {
    return;
  }

  var request = getAjaxObject();

  if (request.upload && document.getElementById("userphotoname").files[0].type == "image/jpeg") {
    document.getElementById("sysfootpanel").innerHTML = "File type: " + document.getElementById("userphotoname").files[0].type;
  }
  request.open("POST", "scripts/payrollscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      var respstr = request.responseText;
      if (respstr == "Successful") {
        showResponse(request.responseText);
        resetForm();
      }
      showResponse(request.responseText);
    } else {
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };
  request.setRequestHeader("Connection", "close");
  request.send(getPayrollEntryParams());
};

function validatePayrollEntry() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("description").value.length < 1) {
    mssg += "description is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("documenttitle").value.length < 1) {
    mssg += "document title is Invalid <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getPayrollEntryParams() {
  var paramstr = new FormData();

  paramstr.append("description", document.getElementById("description").value);

  paramstr.append("documenttitle", document.getElementById("documenttitle").value);

  paramstr.append("day", document.getElementById("day").options[document.getElementById("day").selectedIndex].value);
  paramstr.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  paramstr.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);
  paramstr.append("photofilename", document.getElementById("userphotoname").files[0].name);
  paramstr.append("userphotoname", document.getElementById("userphotoname").files[0]);
  paramstr.append("status", document.getElementById("userphotoname").files[0].size);

  paramstr.append("glaccount", document.getElementById("glaccount").options[document.getElementById("glaccount").selectedIndex].value);
  paramstr.append("cashaccount", document.getElementById("cashaccount").options[document.getElementById("cashaccount").selectedIndex].value);
  paramstr.append("taxaccount", document.getElementById("taxaccount").options[document.getElementById("taxaccount").selectedIndex].value);
  paramstr.append(
    "deductionsaccount",
    document.getElementById("deductionsaccount").options[document.getElementById("deductionsaccount").selectedIndex].value
  );

  return paramstr;
}

openPayTotalReport = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  var innerstr = "";

  var params = "menuitem=paytotal";
  var request = getAjaxObject();

  request.open("POST", "viewpayrollamount.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", savePayTotalReport, false);

        // var printdoc = document.getElementById("printbutton");
        // printdoc.addEventListener("click", printResult, false);

        // var exportdoc = document.getElementById("exportbutton");
        // exportdoc.addEventListener("click", exportPayrollAmountReport, false);

        //var retraccommo = document.getElementById('retrievebutton');
        //retraccommo.addEventListener('click',retrieveAccommodation,false);

        //var deluser = document.getElementById('deleteuser');
        //deluser.addEventListener('click',removeUser,false);
      }
    } else {
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

savePayTotalReport = function (e) {
  var submaindiv = document.getElementById("resultdiv");
  var params =
    "currency=" +
    document.getElementById("currency").value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value;

  var sysf = document.getElementById("sysfootpanel");
  var request = getAjaxObject();

  request.open("POST", "scripts/payrollamountscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
      // printbutton.style.visibility = "visible";
      // exportbutton.style.visibility = "visible";
    } else {
      //   showResponse("<b>Error getting data</b>");
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

exportPayrollAmountReport = function (e) {
  var params =
    "currency=" +
    document.getElementById("currency").value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value;
  window.open("scripts/payrollamountexportscript.php?" + params, "_blank");
};

function changeLocation() {
  const params = new FormData();
  params.append("location", document.getElementById("officelocation").options[document.getElementById("officelocation").selectedIndex].value);

  toggleSidebar();
  showLoader();
  fetch("scripts/changelocation.php", { method: "POST", headers: new Headers(), body: params })
    .then(() => {
      hideLoader();
      window.location.reload();
    })
    .catch((err) => console.error(err));
}

var manageuser = document.getElementById("manageuser");
if (manageuser) manageuser.addEventListener("click", createUser, false);

var registersysbankereeusers = document.getElementById("registersysbankereeusers");
if (registersysbankereeusers) registersysbankereeusers.addEventListener("click", createUser, false);

var newchangepassword = document.getElementById("changepassword");
if (newchangepassword) newchangepassword.addEventListener("click", openChangePassword, false);

var userlogout = document.getElementById("confirm-logout");
if (userlogout) userlogout.addEventListener("click", logoutcurrentuser, false);
