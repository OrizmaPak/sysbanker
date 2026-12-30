async function openPersonnelProfile() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("profile.php");

  document.getElementById("userphotoname").onchange = function (event) {
    //var selectedfile = document.getElementById('photofile');
    var selectedfile = event.target.files[0];
    // 		document.getElementById('sysfootpanel').innerHTML = selectedfile.name;
    var reader = new FileReader();

    var imgtag = document.getElementById("userphoto");
    imgtag.title = selectedfile.name;

    reader.onload = function (event) {
      imgtag.src = event.target.result;
    };
    reader.readAsDataURL(selectedfile);
  };
  var saveprofile = document.getElementById("savebutton");
  saveprofile.addEventListener("click", (e) => {
    e.preventDefault();
    if (!validatePersonnelProfile()) {
      return;
    }
    alertConfirm();
  });

  var profileconfirmbtn = document.getElementById("profileconfirmbtn");
  profileconfirmbtn.addEventListener("click", savePersonnelProfile, false);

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
  /*document.getElementById('minorchildren').onchange = function(e){
						//alert('Minor children fired');
					    if(document.getElementById('minorchildren').value == 'NO'){
						//alert('Minor children fired again');
						document.getElementById('daymr').value='';
						document.getElementById('monthmr').value='';
						document.getElementById('yearmr').value='';
						document.getElementById('daymr').disabled = true;
						document.getElementById('monthmr').disabled = true;
						document.getElementById('yearmr').disabled = true;
					    }else{
						document.getElementById('daymr').disabled = false;
						document.getElementById('monthmr').disabled = false;
						document.getElementById('yearmr').disabled = false;

					    }
					}*/

  document.getElementById("marriageregistration").onchange = function (e) {
    var mreg = document.getElementById("marriageregistration").value;
    var mregarray = mreg.split(" ");
    var mregsize = mregarray.length;
    var mregcode = mregarray[mregsize - 1].charAt(1) + "" + mregarray[mregsize - 1].charAt(2);
    //document.getElementById('mareacode').value = mregcode;
    document.getElementById("mareacode").value = mreg;
    //alert('M CODE: ' + mregcode);
  };

  /*document.getElementById('municipality').onchange = function(e){
					    var mreg = document.getElementById('municipality').value
					    var mregarray = mreg.split(' ');
					    var mregsize = mregarray.length;
					    var mregcode = mregarray[mregsize-1].charAt(1) + '' + mregarray[mregsize-1].charAt(2);
					    //document.getElementById('rareacode').value = mregcode;
					    document.getElementById('rareacode').value = mreg;
					    //alert('M CODE: ' + mregcode);
					}
					document.getElementById('lastresidencetown').onchange = function(e){
					    var mreg = document.getElementById('lastresidencetown').value
					    var mregarray = mreg.split(' ');
					    var mregsize = mregarray.length;
					    var mregcode = mregarray[mregsize-1].charAt(1) + '' + mregarray[mregsize-1].charAt(2);
					    //document.getElementById('townareacode').value = mregcode;
					    document.getElementById('townareacode').value = mreg;
					    //alert('M CODE: ' + mregcode);
					}*/
}

savePersonnelProfile = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  if (!validatePersonnelProfile()) {
    return;
  }

  //   var ans = confirm("Do you want to save this entry? If you are using an existing Staff ID, the existing staff record will automatically be updated. Do you want to continue?");
  //   if (ans == false) {
  //     return;
  //   }

  //var params = getParams();
  var request = getAjaxObject();

  try {
    if (request.upload && document.getElementById("userphotoname").files[0].type == "image/jpeg") {
      // 			document.getElementById('sysfootpanel').innerHTML = 'image type: ' + document.getElementById('userphotoname').files[0].type;
    }
  } catch (ex) {
    alert("The file type is unspecified");
  }

  showLoader();
  request.open("POST", "scripts/profilescript.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      var respstr = request.responseText;
      if (respstr == "Successful") {
        hideLoader();
        showResponse(request.responseText);
        resetForm();
      } else {
        showResponse(request.responseText);
      }
    } else {
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getPersonnelProfileParams());
};

async function retrievePersonnelProfile () {
  if (document.getElementById("staffid").value.trim() === "") {
    toastr.error("Enter Staff id to retrieve staff information");
    return;
  }

  const params = new FormData();
  params.append("staffid", document.getElementById("staffid").value);
  const loadingdata = document.getElementById("loadingdata");

  try {
    loadingdata.classList.remove("hide");
    const result = await httpJsonRequest("scripts/getpersonnel.php", params);

    if (result.status) { 
      document.getElementById("staffid").value = result.data.staffid;
      document.getElementById("lastname").value = result.data.lastname;
      document.getElementById("firstname").value = result.data.firstname;
      document.getElementById("gender").value = result.data.gender;
      document.getElementById("maritalstatus").value = result.data.maritalstatus;
      document.getElementById("nationality").value = result.data.nationality;
      document.getElementById("mtelephone").value = result.data.mtelephone;
      document.getElementById("othernames").value = result.data.othernames;
      document.getElementById("city").value = result.data.city;
      document.getElementById("state").value = result.data.state;
      document.getElementById("homeaddress").value = result.data.homeaddress;
      document.getElementById("officeaddress").value = result.data.officeaddress;
      document.getElementById("ltelephone").value = result.data.telephone;
      document.getElementById("privateemail").value = result.data.privateemail;
      document.getElementById("companyemail").value = result.data.companyemail;
      document.getElementById("healthstatus").value = result.data.healthstatus;
      document.getElementById("department").value = result.data.department;
      document.getElementById("level").value = result.data.level;
      document.getElementById("officetitle").value = result.data.officetitle;
      document.getElementById("employeetype").value = result.data.employeetype;
      document.getElementById("overtimerate").value = result.data.overtimerate;
      document.getElementById("dailyph").value = result.data.dailyph;
      document.getElementById("amountunit").value = result.data.amountunit;
      document.getElementById("vacationperiod").value = result.data.vacationperiod;

      // appointment date
    if (result.data.appointmentdate != "1970" && result.data.appointmentdate != "") {
      document.getElementById("day").value = result.data.appointmentdate.split("-")[2];
      document.getElementById("month").value = result.data.appointmentdate.split("-")[1];
      document.getElementById("year").value = result.data.appointmentdate.split("-")[0];
    }
      //birth date
      if (result.data.lastpromotiondate != "1970" && result.data.lastpromotiondate != "") {
        document.getElementById("day1").value = result.data.lastpromotiondate.split("-")[2];
        document.getElementById("month1").value = result.data.lastpromotiondate.split("-")[2];
        document.getElementById("year1").value = result.data.lastpromotiondate.split("-")[2];
      }

      // retirement date
      if (result.data.terminationdate != "1970" && result.data.terminationdate != "") {

        document.getElementById("day2").value = result.data.terminationdate.split("-")[2];
        document.getElementById("month2").value = result.data.terminationdate.split("-")[2];
        document.getElementById("year2").value = result.data.terminationdate.split("-")[2];
      }

        document.getElementById("htelephone").value = result.data.htelephone;
        document.getElementById("birthplace").value = result.data.birthplace;
        document.getElementById("marriageregistration").value = result.data.marriageregistration;
        document.getElementById("motherslastname").value = "";
        document.getElementById("mothersname").value = result.data.mothersname;
        document.getElementById("fatherslastname").value = "";
        document.getElementById("fathersname").value = result.data.fathersname;
        document.getElementById("fax").value = result.data.fax;
        document.getElementById("passportnumber").value = result.data.passportnumber;
        document.getElementById("eyescolour").value = result.data.eyescolour;
        document.getElementById("taxcode").value = result.data.taxcode;
        document.getElementById("quali").value = result.data.qualification;
        document.getElementById("profession").value = result.data.profession;
        document.getElementById("citizenship").value = result.data.citizenship;
        document.getElementById("height").value = result.data.height;

        if (result.data.released != "1970" && result.data.released != "") {
        document.getElementById("dayrel").value = result.data.released.split("-")[2];
        document.getElementById("monthrel").value = result.data.released.split("-")[1];
        document.getElementById("yearrel").value = result.data.released.split("-")[0];
        }
        document.getElementById("birthareacode").value = result.data.birthareacode;
        document.getElementById("mareacode").value = result.data.mareacode;

        if (result.data.maritalstatus == "SINGLE") {
          document.getElementById("marriageregistration").value = "";
          document.getElementById("mareacode").value = "";
          document.getElementById("marriageregistration").disabled = true;
          document.getElementById("mareacode").disabled = true;
        }
        document.getElementById("kinemail").value = result.data.kinemail;
        document.getElementById("kintelephone").value = result.data.kintelephone;
        document.getElementById("relationship").value = result.data.relationship;
        document.getElementById("nextofkin").value = result.data.nextofkin;
        document.getElementById("kinaddress").value = result.data.kinaddress;
        var imgtag = document.getElementById("userphoto");
        imgtag.src = "images/" + result.data.photofilename;
        document.getElementById("ftelephone").value = result.data.ftelephone;

    } else {
      resetForm();
      document.getElementById("userphoto").src = "";
      showResponse("no record found");
    }
  } catch ({ message: error }) {
    showResponse(error);
  } finally {
    loadingdata.classList.add("hide");
  }
};

removePersonnelProfile = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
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

  showLoader();
  request.open("POST", "scripts/removeprofile.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      hideLoader();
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
  paramstr.append("eyescolour", document.getElementById("eyescolour").value);
  paramstr.append("taxcode", document.getElementById("taxcode").value);
  paramstr.append("qualification", document.getElementById("quali").value);

  paramstr.append("profession", document.getElementById("profession").value);
  paramstr.append("citizenship", document.getElementById("citizenship").options[document.getElementById("citizenship").selectedIndex].value);
  paramstr.append("height", document.getElementById("height").value);

  paramstr.append("birthareacode", document.getElementById("birthareacode").value);
  paramstr.append("mareacode", document.getElementById("mareacode").value);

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
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

openPayrollEntry = function (e) {
  var maindiv = document.getElementById("sysmainpanel"); //var refereecounter = 1;

  var params = "menuitem=payroll";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "payrollmain.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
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
    } else {
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

savePayrollEntry = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  if (!validatePayrollEntry()) {
    return;
  }

  var ans = confirm(
    "Do you want to save this entry? If you already have an existing payroll entry for the specified month, saving this record may duplicate the records. Do you want to continue?"
  );
  if (ans == false) {
    return;
  }

  //var params = getParams();
  var request = getAjaxObject();

  // 		if(request.upload && document.getElementById('userphotoname').files[0].type == 'image/jpeg'){
  // 			document.getElementById('sysfootpanel').innerHTML = 'File type: ' + document.getElementById('userphotoname').files[0].type;

  // 		}
  showLoader();
  request.open("POST", "scripts/payrollscript.php", true);
  request.onreadystatechange = function (e) {
    if (request.readyState == 4 && request.status == 200) {
      var respstr = request.responseText;
      if (respstr == "Successful") {
        showResponse(request.responseText);
        hideLoader();
        resetForm();
      }
      showResponse(request.responseText);
    } else {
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
  var params = "menuitem=paytotal";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "viewpayrollamount.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", (e) => {
          e.preventDefault();
          savePayTotalReport("report");
        });

        var viewslip = document.getElementById("viewslip");
        viewslip.addEventListener("click", (e) => {
          e.preventDefault();
          savePayTotalReport("slip");
        });

        var printdoc = document.getElementById("printbutton");
        printdoc.addEventListener("click", printResult, false);

        var exportdoc = document.getElementById("exportbutton");
        exportdoc.addEventListener("click", (e) => {
          e.preventDefault();
          exportExcel("#resulttable", `payrolltotals`);
        });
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

async function savePayTotalReport(type) {
  const param = new FormData();
  param.append("currency", document.getElementById("currency").value);
  param.append("month", document.getElementById("month").options[document.getElementById("month").selectedIndex].value);
  param.append("year", document.getElementById("year").options[document.getElementById("year").selectedIndex].value);

  const url = type == "slip" ? "paymentslip.php" : "payrollamountscript.php";

  document.getElementById("resultdiv").innerHTML = await httpRequest(`scripts/${url}`, param);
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

async function openViewPersonnel() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewpersonnel.php");
  const viewbtn = document.getElementById("viewbtn");
  const printbtn = document.getElementById("printbtn");
  const exportbtn = document.getElementById("exportbtn");

  viewbtn.addEventListener("click", (e) => {
    e.preventDefault();
    viewPersonnel();
  });

  printbtn.addEventListener("click", (e) => {
    e.preventDefault();
    printResult();
  });
}

async function viewPersonnel() {
  const params = new FormData(document.getElementById("viewpersonnelform"));
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewpersonnelscript.php", params);
}

async function viewPersonnelData(staffid, location) {
  await openPersonnelProfile();
  document.getElementById("staffid").value = staffid;
  $(`#location option[value='${location}']`).prop("selected", true);
  retrievePersonnelProfile();
}
/***************End payroll report*******************************************************************************************************/

var newpersonnel = document.getElementById("personnelprofile");
if (newpersonnel) newpersonnel.addEventListener("click", openPersonnelProfile, false);

var newpayroll = document.getElementById("addpayroll");
if (newpayroll) newpayroll.addEventListener("click", openPayrollEntry, false);

var newpaytotal = document.getElementById("payrollreport");
if (newpaytotal) newpaytotal.addEventListener("click", openPayTotalReport, false);

var viewpersonnel = document.getElementById("viewpersonnel");
if (viewpersonnel) viewpersonnel.addEventListener("click", openViewPersonnel, false);
