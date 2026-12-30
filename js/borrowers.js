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

openBorrowers = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  var params = "menuitem=borrowers";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "borrowers.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;
        hideLoader();

        var individualbutton = document.getElementById("individualborrowerbutton");
        individualbutton.addEventListener("click", openPersonalDetail, false);

        var companiesbutton = document.getElementById("companyborrowerbutton");
        companiesbutton.addEventListener("click", openCompanyDetail, false);
      }
    } else {
      hideLoader();
    }
    e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

openPersonalDetail = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  var params = "menuitem=personaldetail";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "personaldetail.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;
        hideLoader();

        document.getElementById("buttonuserphotoname").onclick = function (event) {
          document.getElementById("userphotoname1").click();
        };
        document.getElementById("userphotoname1").onchange = function (event) {
          //var selectedfile = document.getElementById('photofile');

          var selectedfile = event.target.files[0];
          document.getElementById("sysfootpanel").innerHTML = selectedfile.name;
          var reader = new FileReader();

          var imgtag = document.getElementById("userphoto1");
          imgtag.title = selectedfile.name;

          reader.onload = function (event) {
            imgtag.src = event.target.result;
          };
          reader.readAsDataURL(selectedfile);
        };

        document.getElementById("buttonuserphotoname2").onclick = function (event) {
          document.getElementById("userphotoname2").click();
        };
        document.getElementById("userphotoname2").onchange = function (event) {
          //var selectedfile = document.getElementById('photofile');

          var selectedfile = event.target.files[0];
          document.getElementById("sysfootpanel").innerHTML = selectedfile.name;
          var reader = new FileReader();

          var imgtag = document.getElementById("userphoto2");
          imgtag.title = selectedfile.name;

          reader.onload = function (event) {
            imgtag.src = event.target.result;
          };
          reader.readAsDataURL(selectedfile);
        };

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", (e) => {
          if (!validatePersonalDetail()) {
            return;
          }
          alertConfirm();
        });

        var personaldetailconfirmbtn = document.getElementById("personaldetailconfirmbtn");
        personaldetailconfirmbtn.addEventListener("click", savePersonalDetail, false);

        var retrpdetail = document.getElementById("retrievebutton");
        retrpdetail.addEventListener("click", retrievePersonalDetail, false);

        const retrievedetails = document.getElementById("retrievedetails");
        retrievedetails.addEventListener("click", (e) => {
          e.preventDefault();
          autoPopulatePersonalDetail();
        });

        document.getElementById("resetbutton").addEventListener("click", (e) => {
          e.preventDefault();
          resetForm();
          document.getElementById("userphoto1").src = "";
          document.getElementById("userphoto2").src = "";
        });

        // BVN Verification Uncomment when demanded by clients
        const bvn = document.getElementById("idnumber");
        const confirmbvn = document.getElementById("confirmbvn");

        document.getElementById("verifybvnbtn").addEventListener("click", async (e) => {
          e.preventDefault();
          if (bvn.value.trim() === "") {
            toastr.error("please enter bvn to verify");
            return;
          }
          try {
            confirmbvn.classList.remove("hide");
            await verifyBvn(bvn.value);
            confirmbvn.classList.add("hide");
          } catch ({ message }) {
            console.error(message);
          } finally {
            confirmbvn.classList.add("hide");
          }
        });

        //var deluser = document.getElementById('deleteuser');
        //deluser.addEventListener('click',removeUser,false);
      }
    } else {
      hideLoader();
    }
    e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

savePersonalDetail = function (e) {
  if (!validatePersonalDetail()) {
    return;
  }
  //   var ccon = confirm("Saving this entry will over-write existing borrower detail if the BVN already exist. Do you want to continue?");
  //   if (!ccon) {
  //     return;
  //   }
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/personaldetailscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      var splitresponse = respstr.split("|");
      respstr = splitresponse[0];
      if (respstr.trim() === "Borrower created successfully" || respstr.trim() === "Update successful") {
        showResponse(request.responseText);
      } else {
        showResponse(request.responseText);
      }
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getPersonalDetailParams());
  resetForm();
};

async function retrievePersonalDetail () {
  if (document.getElementById("idnumber").value.length < 1) {
    toastr.error("please enter bvn to retrieve borrower details");
    return;
  }

  var params = new FormData();
  params.append("idnumber", document.getElementById("idnumber").value);

  try {
    const loadingdata = document.getElementById("loadingdata");
    loadingdata.classList.remove("hide");
    const result = await httpJsonRequest("scripts/getindividualborrowers.php", params);
    if (result.status) {
      document.getElementById("idnumber").value = result.data.idnumber;
      $(`#maritalstatus option[value='${result.data.maritalstatus}']`).prop("selected", true);
      $(`#gender option[value='${result.data.gender}']`).prop("selected", true);
      $(`#ownertenant option[value='${result.data.ownertenant}']`).prop("selected", true);
      document.getElementById("lastname").value = result.data.lastname;
      document.getElementById("firstname").value = result.data.firstname;
      document.getElementById("email").value = result.data.email;
      document.getElementById("mtelephone").value = result.data.mtelephone;
      document.getElementById("idtype").value = result.data.idtype;
      document.getElementById("identitynumber").value = result.data.identitynumber;
      document.getElementById("nametitle").value = result.data.nametitle;

      document.getElementById("dateofbirth").value = result.data.birthdate;

      document.getElementById("othernames").value = result.data.othernames;

      document.getElementById("residentialaddress").value = result.data.residentialaddress;
      document.getElementById("postaladdress").value = result.data.postaladdress;
      document.getElementById("employeraddress").value = result.data.employeraddress;

      document.getElementById("htelephone").value = result.data.htelephone;
      document.getElementById("wtelephone").value = result.data.wtelephone;

      document.getElementById("occupation").value = result.data.occupation;
      document.getElementById("nationality").value = result.data.nationality;
      document.getElementById("employer").value = result.data.employer;
      document.getElementById("nguarantors").value = result.data.guarantors;
      document.getElementById("userphoto1").src = "images/borrowers/" + result.data.userphotoname;
      document.getElementById("userphoto2").src = "images/borrowers/" + result.data.userphotoname2;

      try {
        const res = await fetch("scripts/retrievepersonaldetail.php", { method: "POST", headers: new Headers(), body: params });
        const backcheck = await res.text();
        var userdata = await $.parseXML(backcheck);

        var documentstring = "CUSTOMER DOCUMENTS <br /><br />";
        var documentss = userdata.getElementsByTagName("docs")[0].firstChild.nodeValue;
        var docarray = documentss.split("*****");
        for (var i = 0; i < docarray.length - 1; i++) {
          var adoc = docarray[i];
          var adocs = adoc.split("|");
          documentstring += "<a target='_blank' href='images/" + adocs[2] + "'>" + adocs[1] + "</a> <br />";
        }
        document.getElementById("documentdiv").innerHTML = documentstring;
        var guarantorstring = "<br /><br /><b><u>GUARANTORS</u></b><br />";
        guarantorstring += "<table cellspacing='0' border='1' cellpadding='0' style='font-size:10'>";
        guarantorstring += "<tr><td><b>ID</b></td><td><b>TYPE</b></td><td><b>TITLE</b></td><td><b>LAST NAME</b></td><td><b>FIRST NAME</b></td>";
        guarantorstring += "<td><b>OTHER NAMES</b></td><td><b>STATUS</b></td><td><b>BIRTHDATE</b></td><td><b>GENDER</b></td><td><b>PHONE</b></td>";
        guarantorstring += "<td><b>WORK PHONE</b></td><td><b>MOBILE</b></td><td><b>EMAIL</b></td><td><b>OCCUPATION</b></td><td><b>NATIONALITY</b></td>";
        guarantorstring += "<td><b>EMPLOYER</b></td><td><b>OWNER/TENANT</b></td><td><b>ADDRESS</b></td><td><b>POSTAL ADDR</b></td><td><b>EMPLOYER ADDR</b></td>";
        guarantorstring += "<td><b>CUSTOMER BVN</b></td><td><b>PASSPORT</b></td><td><b>SIGNATURE</b></td></tr>";
        var guarantorss = userdata.getElementsByTagName("guarantorlist")[0].firstChild.nodeValue;
        var guarray = guarantorss.split("*****");
        //alert(guarantorss);
        for (var i = 0; i < guarray.length - 1; i++) {
          var agua = guarray[i];
          var aguas = agua.split("|");
          guarantorstring += "<tr style='font-size:10;font-weight:normal'><td>" + aguas[0] + "</td><td>" + aguas[1] + "</td><td>" + aguas[2] + "</td><td>" + aguas[3] + "</td>";
          guarantorstring += "<td>" + aguas[4] + "</td><td>" + aguas[5] + "</td><td>" + aguas[6] + "</td><td>" + aguas[7] + "</td>";
          guarantorstring += "<td>" + aguas[9] + "</td><td>" + aguas[10] + "</td><td>" + aguas[11] + "</td><td>" + aguas[12] + "</td>";
          guarantorstring += "<td>" + aguas[13] + "</td><td>" + aguas[14] + "</td><td>" + aguas[15] + "</td><td>" + aguas[16] + "</td>";
          guarantorstring += "<td>" + aguas[17] + "</td><td>" + aguas[18] + "</td><td>" + aguas[19] + "</td><td>" + aguas[20] + "</td>";
          guarantorstring +=
            "<td>" +
            aguas[21] +
            "</td><td><a target='_blank' href='images/" +
            aguas[22] +
            "'>" +
            aguas[22] +
            "</a></td><td><a target='_blank' href='images/" +
            aguas[23] +
            "'>" +
            aguas[23] +
            "</a></td></tr>";
        }
        document.getElementById("documentdiv").innerHTML = document.getElementById("documentdiv").innerHTML + guarantorstring;
      } catch (error) {
        console.error(error);
      }
    } else {
      $(`#maritalstatus option[value='']`).prop("selected", true);
      $(`#gender option[value='']`).prop("selected", true);
      $(`#ownertenant option[value='']`).prop("selected", true);
      document.getElementById("userphoto1").src = "";
      document.getElementById("userphoto2").src = "";
      resetForm();
      showResponse("BVN does not match any borrower record");
    }
  } catch ({ message: error }) {
    showResponse(error);
  } finally {
    loadingdata.classList.add("hide");
  }
};

async function autoPopulatePersonalDetail() {
  if (document.getElementById("accountnumber").value.length < 1) {
    toastr.error("please enter accountnumber to auto fill form");
    return;
  }

  var params = new FormData();
  params.append("accountnumber", document.getElementById("accountnumber").value);
  const loadingdata = document.getElementById("loadingdetail");
  try {
    loadingdata.classList.remove("hide");
    const result = await httpJsonRequest("scripts/getcustomerdetails.php", params);
    if (result.status) {
      if (result.data.type == "savings" || result.data.type == "personalcurrent") {
        document.getElementById("idnumber").value = result.data.data.bvn;
        $(`#maritalstatus option[value='${result.data.data.maritalstatus}']`).prop("selected", true);
        $(`#gender option[value='${result.data.data.gender}']`).prop("selected", true);
        $(`#ownertenant option[value='']`).prop("selected", true);
        $(`#idtype option[value='']`).prop("selected", true);
        document.getElementById("lastname").value = result.data.data.lastname;
        document.getElementById("firstname").value = result.data.data.firstname;
        document.getElementById("email").value = result.data.data.email;
        document.getElementById("mtelephone").value = result.data.data.telephone;
        document.getElementById("identitynumber").value = "";
        document.getElementById("nametitle").value = "";
        document.getElementById("dateofbirth").value = result.data.data.dateofbirth;
        document.getElementById("othernames").value = result.data.data.othernames;
        document.getElementById("residentialaddress").value = result.data.data.contactaddress;
        document.getElementById("postaladdress").value = result.data.data.contactaddress;
        document.getElementById("employeraddress").value = "";
        document.getElementById("htelephone").value = "";
        document.getElementById("wtelephone").value = "";
        document.getElementById("occupation").value = result.data.data.occupation;
        document.getElementById("nationality").value = "";
        document.getElementById("employer").value = "";
        document.getElementById("nguarantors").value = "";
      }
      if (result.data.type == "groupcurrent") {
        document.getElementById("idnumber").value = result.data.data.bvn;
        $(`#maritalstatus option[value='${result.data.data.maritalstatus}']`).prop("selected", true);
        $(`#gender option[value='${result.data.data.gender}']`).prop("selected", true);
        $(`#ownertenant option[value='']`).prop("selected", true);
        $(`#idtype option[value='']`).prop("selected", true);
        document.getElementById("lastname").value = "";
        document.getElementById("firstname").value = "";
        document.getElementById("email").value = result.data.data.email;
        document.getElementById("mtelephone").value = result.data.data.telephone;
        document.getElementById("identitynumber").value = "";
        document.getElementById("nametitle").value = "";
        document.getElementById("dateofbirth").value = result.data.data.dateofbirth;
        document.getElementById("othernames").value = result.data.data.othernames;
        document.getElementById("residentialaddress").value = result.data.data.contactaddress;
        document.getElementById("postaladdress").value = result.data.data.contactaddress;
        document.getElementById("employeraddress").value = "";
        document.getElementById("htelephone").value = "";
        document.getElementById("wtelephone").value = "";
        document.getElementById("occupation").value = result.data.data.businessnature;
        document.getElementById("nationality").value = "";
        document.getElementById("employer").value = "";
        document.getElementById("nguarantors").value = "";
      }
    } else {
      document.getElementById("userphoto1").src = "";
      resetForm();
      showResponse("No matching record found");
    }
  
  } catch ({ message: error }) {
    showResponse(error);
  } finally {
    loadingdata.classList.add("hide");
  }
}

function validatePersonalDetail() {
  var flag = 1;
  var mssg = "";
  //used for BVN instead
  if (document.getElementById("idnumber").value.length < 1) {
    mssg += "BVN is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("nguarantors").value.length < 1 || isNaN(parseInt(document.getElementById("nguarantors").value))) {
    mssg += "Number of guarantors must be a number <br />";
    flag = 0;
  }
  if (document.getElementById("nametitle").value.length < 1) {
    mssg += "Title is invalid  <br />";
    flag = 0;
  }
  if (document.getElementById("idtype").options[document.getElementById("idtype").selectedIndex].value.length < 1) {
    mssg += "Please select type of ID <br />";
    flag = 0;
  }
  if (document.getElementById("maritalstatus").options[document.getElementById("maritalstatus").selectedIndex].value.length < 1) {
    mssg += "Please select marital status <br />";
    flag = 0;
  }

  if (document.getElementById("dateofbirth").value.length < 1) {
    mssg += "Please select date of birth <br />";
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
  //   if (document.getElementById("othernames").value.length < 1) {
  //     mssg += "Other Names is Invalid <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("residentialaddress").value.length < 1) {
  //     mssg += "Residential Address is Invalid <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("postaladdress").value.length < 1) {
  //     mssg += "Postal Address is Invalid <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("employeraddress").value.length < 1) {
  //     mssg += "Employer Address is Invalid <br />";
  //     //flag =0;
  //   }

  //  if(document.getElementById("email").value.length > 1) {
  //   var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  //   if (document.getElementById("email").value.length < 1 || !semail.test(document.getElementById("email").value)) {
  //     mssg += "Email is Invalid <br />";
  //     flag = 0;
  //   }
  //  }
  //   if (document.getElementById("htelephone").value.length < 1) {
  //     mssg += "Home Phone is Invalid <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("wtelephone").value.length < 1) {
  //     mssg += "Work Phone is Invalid <br />";
  //     //flag =0;
  //   }
  if (document.getElementById("mtelephone").value.length < 1) {
    mssg += "Mobile Phone is Invalid <br />";
    flag = 0;
  }

  //   if (document.getElementById("occupation").value.length < 1) {
  //     mssg += "occupation is Invalid <br />";
  //     //flag =0;
  //   }
  if (document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value.length < 1) {
    mssg += "Please select gender <br />";
    flag = 0;
  }

  //   if (document.getElementById("employer").value.length < 1) {
  //     mssg += "employer name is Invalid <br />";
  //     //flag =0;
  //   }
  if (document.getElementById("nationality").value.length < 1) {
    mssg += "nationality is Invalid <br />";
    flag = 0;
  }
  //   if (document.getElementById("ownertenant").value.length < 1) {
  //     mssg += "Owner-Tenant info is Invalid <br />";
  //     //flag =0;
  //   }

  if (flag == 0) {
    // document.getElementById("sysfootpanel").innerHTML = mssg;
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getPersonalDetailParams() {
  var paramstr = new FormData();

  paramstr.append("idnumber", document.getElementById("idnumber").value);
  paramstr.append("guarantors", document.getElementById("nguarantors").value);
  paramstr.append("nametitle", document.getElementById("nametitle").value);
  paramstr.append("idtype", document.getElementById("idtype").options[document.getElementById("idtype").selectedIndex].value);
  paramstr.append("dateofbirth", document.getElementById("dateofbirth").value);

  paramstr.append("lastname", document.getElementById("lastname").value);
  paramstr.append("firstname", document.getElementById("firstname").value);
  paramstr.append("othernames", document.getElementById("othernames").value);
  paramstr.append("identitynumber", document.getElementById("identitynumber").value);

  paramstr.append("residentialaddress", document.getElementById("residentialaddress").value);
  paramstr.append("postaladdress", document.getElementById("postaladdress").value);
  paramstr.append("employeraddress", document.getElementById("employeraddress").value);
  paramstr.append("email", document.getElementById("email").value);
  paramstr.append("htelephone", document.getElementById("htelephone").value);
  paramstr.append("wtelephone", document.getElementById("wtelephone").value);
  paramstr.append("mtelephone", document.getElementById("mtelephone").value);
  paramstr.append("occupation", document.getElementById("occupation").value);
  paramstr.append("gender", document.getElementById("gender").options[document.getElementById("gender").selectedIndex].value);

  paramstr.append("nationality", document.getElementById("nationality").value);
  paramstr.append("employer", document.getElementById("employer").value);
  paramstr.append("ownertenant", document.getElementById("ownertenant").value);
  paramstr.append("maritalstatus", document.getElementById("maritalstatus").value);

  try {
    paramstr.append("photofilename", document.getElementById("userphotoname1").files[0].name);
    paramstr.append("userphotoname", document.getElementById("userphotoname1").files[0]);
    paramstr.append("photofilename2", document.getElementById("userphotoname2").files[0].name);
    paramstr.append("userphotoname2", document.getElementById("userphotoname2").files[0]);

    paramstr.append("status", document.getElementById("userphotoname1").files[0].size);
  } catch (ex) {
    paramstr.append("photofilename", "-");
    paramstr.append("userphotoname", "-");
    paramstr.append("photofilename2", "-");
    paramstr.append("userphotoname2", "-");

    paramstr.append("status", "-");
  }

  return paramstr;
}

async function openBorrowersDetail() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewborrowers.php");

  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", e => {
    e.preventDefault();
    openBorrowersReport();
  });

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", printResult, false);

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `individualborrower`);
  // });
};

async function openBorrowersReport(pageno = 1) {
  var paramstr = new FormData();
  let listlimit = document.getElementById("listlimit");
  paramstr.append("limit", listlimit ? listlimit.value : 20);
  paramstr.append("bvn", document.getElementById("bvn").value);
  paramstr.append("pageno", pageno);
  paramstr.append("location", document.getElementById("location").options[document.getElementById("location").selectedIndex].value);
  document.getElementById("resultdiv").innerHTML = await httpRequest("scripts/viewborrowersscript.php", paramstr);
};

exportBorrowersReport = function (e) {
  var params =
    "bvn=" +
    document.getElementById("bvn").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value +
    "&day=" +
    document.getElementById("day").options[document.getElementById("day").selectedIndex].value +
    "&month=" +
    document.getElementById("month").options[document.getElementById("month").selectedIndex].value +
    "&year=" +
    document.getElementById("year").options[document.getElementById("year").selectedIndex].value +
    "&day1=" +
    document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value +
    "&month1=" +
    document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value +
    "&year1=" +
    document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value;

  window.open("scripts/viewborrowersexportscript.php?" + params, "_blank");
};

openCompanyDetail = function (e) {
  var maindiv = document.getElementById("sysmainpanel");

  var params = "menuitem=companydetail";
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "companydetail.php", true);
  request.onreadystatechange = function () {
    var fs = "";
    var sf = document.getElementById("sysfootpanel");
    if (request.readyState == 1) {
    }
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;
        hideLoader();
        document.getElementById("buttonuserphotoname1").onclick = function (event) {
          document.getElementById("userphotoname1").click();
        };

        document.getElementById("userphotoname1").onchange = function (event) {
          var selectedfile = event.target.files[0];
          var reader = new FileReader();

          var imgtag = document.getElementById("userphoto1");
          imgtag.title = selectedfile.name;

          reader.onload = function (event) {
            imgtag.src = event.target.result;
          };
          reader.readAsDataURL(selectedfile);
        };

        const bvn = document.getElementById("bvn");
        const confirmbvn = document.getElementById("confirmbvn");

        document.getElementById("verifybvnbtn").addEventListener("click", async (e) => {
          e.preventDefault();
          if (bvn.value.trim() === "") {
            toastr.error("please enter bvn to verify");
            return;
          }
          try {
            confirmbvn.classList.remove("hide");
            await verifyBvn(bvn.value);
            confirmbvn.classList.add("hide");
          } catch ({ message }) {
            console.error(message);
          } finally {
            confirmbvn.classList.add("hide");
          }
        });

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveCompanyDetail, false);

        var retrcompany = document.getElementById("retrievebutton");
        retrcompany.addEventListener("click", retrieveCompanyDetail, false);

        document.getElementById("resetbutton").addEventListener("click", (e) => {
          e.preventDefault();
          resetForm();
          document.getElementById("userphoto1").src = "";
        });
      }
    } else {
      hideLoader();
    }
    e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

saveCompanyDetail = function (e) {
  if (!validateCompanyDetail()) {
    return;
  }
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/companydetailscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      var splitresponse = respstr.split("|");
      respstr = splitresponse[0];
      if (respstr.trim() === "Company created successfully" || respstr.trim() === "Update successful") {
        showResponse(request.responseText);
      } else {
        showResponse(request.responseText);
      }
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getCompanyDetailParams());
  resetForm();
};

async function retrieveCompanyDetail() {
  if (document.getElementById("registrationnumber").value.length < 1) {
    showResponse("please enter registration number to retrieve");
    return;
  }

  var params = new FormData();
  params.append("registrationnumber", document.getElementById("registrationnumber").value);

  const loadingdata = document.getElementById("loadingdata");
  try {
    loadingdata.classList.remove("hide");
    const result = await httpJsonRequest("scripts/getcompanyborrowers.php", params);
    if (result.status) {
      document.getElementById("registrationnumber").value = result.data.registrationnumber;
      $(`#businesstype option[value='${result.data.businesstype}']`).prop("selected", true);
      $(`#industrysector option[value='${result.data.industrysector}']`).prop("selected", true);
      document.getElementById("bvn").value = result.data.bvn;
      document.getElementById("businessname").value = result.data.businessname;
      document.getElementById("tradingname").value = result.data.tradingname;
      document.getElementById("vatnumber").value = result.data.vatnumber;
      document.getElementById("taxnumber").value = result.data.taxnumber;
      document.getElementById("website").value = result.data.website;
      document.getElementById("initialsharecapital").value = result.data.initialsharecapital;
      document.getElementById("incorporationdate").value = result.data.incorporationdate;
      document.getElementById("commencementdate").value = result.data.commencementdate;

      document.getElementById("officeaddress").value = result.data.officeaddress;
      document.getElementById("postaladdress").value = result.data.postaladdress;
      document.getElementById("email").value = result.data.email;
      document.getElementById("telephone").value = result.data.telephone;
      document.getElementById("fax").value = result.data.fax;
      document.getElementById("directors").value = result.data.directors;
      document.getElementById("currentshare").value = result.data.currentshare;
      document.getElementById("sharecurrency").value = result.data.sharecurrency;
      document.getElementById("userphoto1").src = "images/borrowers/" + result.data.userphotoname;
    } else {
      $(`#businesstype option[value='']`).prop("selected", true);
      $(`#industrysector option[value='']`).prop("selected", true);
      $(`#ownertenant option[value='']`).prop("selected", true);
      document.getElementById("userphoto1").src = "";
      resetForm();
      showResponse("Registration number does not match any borrower record");
    }
  } catch ({ message: error }) {
    showResponse(error);
  } finally {
    loadingdata.classList.add("hide");
  }
};

function validateCompanyDetail() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("businessname").value.length < 1) {
    mssg += "Business Name is Invalid <br />";
    flag = 0;
  }
  if (document.getElementById("registrationnumber").value.length < 1) {
    mssg += "Invalid Business Registration Number <br />";
    flag = 0;
  }
  //used for BVN instead
  //if(document.getElementById('previousregnumber').value.length < 1){
  if (document.getElementById("bvn").value.length < 1) {
    mssg += "BVN is blank <br />";
    flag = 0;
  }
  //   if (document.getElementById("tradingname").value.length < 1) {
  //     mssg += "Trading Name is invalid  <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("taxnumber").value.length < 1) {
  //     mssg += "tax Number is invalid  <br />";
  //     //flag =0;
  //   }

  if (document.getElementById("businesstype").options[document.getElementById("businesstype").selectedIndex].value.length < 1) {
    mssg += "Please select type of business <br />";
    flag = 0;
  }
  //   if (document.getElementById("industrysector").options[document.getElementById("industrysector").selectedIndex].value.length < 1) {
  //     mssg += "Please select industry sector <br />";
  //     //flag =0;
  //   }

  //   if (document.getElementById("day").options[document.getElementById("day").selectedIndex].value.length < 1) {
  //     mssg += "Please select date <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("month").options[document.getElementById("month").selectedIndex].value.length < 1) {
  //     mssg += "Please select date <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("year").options[document.getElementById("year").selectedIndex].value.length < 1) {
  //     mssg += "Please select date <br />";
  //     //flag =0;
  //   }

  //   if (document.getElementById("day1").options[document.getElementById("day1").selectedIndex].value.length < 1) {
  //     mssg += "Please select date <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("month1").options[document.getElementById("month1").selectedIndex].value.length < 1) {
  //     mssg += "Please select date <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("year1").options[document.getElementById("year1").selectedIndex].value.length < 1) {
  //     mssg += "Please select date <br />";
  //     //flag =0;
  //   }

  if (document.getElementById("telephone").value.length < 1) {
    mssg += "Last Name is Invalid <br />";
    flag = 0;
  }
  //   if (document.getElementById("currentshare").value.length < 1) {
  //     mssg += "Current Share Capital is Invalid <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("sharecurrency").value.length < 1) {
  //     mssg += "Currency Of Share Capital is Invalid <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("officeaddress").value.length < 1) {
  //     mssg += "Office Address is Invalid <br />";
  //     //flag =0;
  //   }
  //   if (document.getElementById("postaladdress").value.length < 1) {
  //     mssg += "Postal Address is Invalid <br />";
  //     //flag =0;
  //   }

  //  if(document.getElementById("email").value.length > 1) {
  //   var semail = /^[\w]+(\.[\w]+)*@([\w]+\.)+[a-z]{2,7}$/i;
  //   if (document.getElementById("email").value.length < 1 || !semail.test(document.getElementById("email").value)) {
  //     mssg += "Email is Invalid <br />";
  //     flag = 0;
  //   }
  //  }

  if (document.getElementById("directors").value.length < 1 || isNaN(parseInt(document.getElementById("directors").value))) {
    mssg += "Directors must be a number <br />";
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

function getCompanyDetailParams() {
  var paramstr = new FormData();

  paramstr.append("registrationnumber", document.getElementById("registrationnumber").value);
  //paramstr.append('previousregnumber',document.getElementById('previousregnumber').value);
  paramstr.append("bvn", document.getElementById("bvn").value);
  paramstr.append("businessname", document.getElementById("businessname").value);
  paramstr.append("vatnumber", document.getElementById("vatnumber").value);
  paramstr.append("tradingname", document.getElementById("tradingname").value);
  paramstr.append("taxnumber", document.getElementById("taxnumber").value);
  paramstr.append("website", document.getElementById("website").value);
  paramstr.append("initialsharecapital", document.getElementById("initialsharecapital").value);
  paramstr.append("businesstype", document.getElementById("businesstype").options[document.getElementById("businesstype").selectedIndex].value);
  paramstr.append("industrysector", document.getElementById("industrysector").options[document.getElementById("industrysector").selectedIndex].value);
  paramstr.append("incorporationdate", document.getElementById("incorporationdate").value);
  paramstr.append("commencementdate", document.getElementById("commencementdate").value);

  paramstr.append("officeaddress", document.getElementById("officeaddress").value);
  paramstr.append("postaladdress", document.getElementById("postaladdress").value);
  paramstr.append("email", document.getElementById("email").value);
  paramstr.append("telephone", document.getElementById("telephone").value);
  paramstr.append("fax", document.getElementById("fax").value);
  paramstr.append("currentshare", document.getElementById("currentshare").value);
  paramstr.append("sharecurrency", document.getElementById("sharecurrency").value);

  paramstr.append("directors", document.getElementById("directors").value);

  try {
    paramstr.append("photofilename", document.getElementById("userphotoname1").files[0].name);
    paramstr.append("userphotoname", document.getElementById("userphotoname1").files[0]);

    paramstr.append("status", document.getElementById("userphotoname1").files[0].size);
  } catch (ex) {
    paramstr.append("photofilename", "-");
    paramstr.append("userphotoname", "-");

    paramstr.append("status", "-");
  }

  return paramstr;
}

openBorrowerGroup = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  var params = "menuitem=borrowergroup";
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "borrowergroup.php", true);
  request.onreadystatechange = function () {
    var fs = "";
    var sf = document.getElementById("sysfootpanel");
    if (request.readyState == 1) {
    }
    if (request.readyState == 4 && request.status == 200) {
      if (request.responseText != null) {
        maindiv.innerHTML = request.responseText;
        hideLoader();

        removeButton = function (event) {
          var ele = event.currentTarget.parentNode;
          var idvalue = event.currentTarget.parentNode.id;
          ele.parentNode.removeChild(ele);

          var leader = document.getElementById("groupleader");
          for (var i = 0; i < leader.options.length; i++) {
            if (leader.options[i].value === idvalue) {
              leader.options[i] = null;
            }
          }
        };
        document.getElementById("selectborrowers").onchange = function (event) {
          var selectedvalue = document.getElementById("selectborrowers").options[document.getElementById("selectborrowers").selectedIndex].value;
          if (selectedvalue === "") return;
          var valuearray = selectedvalue.split(" ");
          var itemexist = false;
          try {
            var ele = document.getElementById(valuearray[0]);
            ele.parentNode.removeChild(ele);

            var leader = document.getElementById("groupleader");
            for (var i = 0; i < leader.options.length; i++) {
              if (leader.options[i].value === valuearray[0]) {
                leader.options[i] = null;
              }
            }
            itemexist = true;
          } catch (ex) {
            itemexist = false;
          }
          if (!itemexist) {
            var addnewbutton =
              "<button type='button' id='" +
              valuearray[0] +
              "' name='selectedborrowersbutton[]' class='selectedborrowersbutton' style='background-color:#0c82c9;color:#fff;border: 1px;border-radius:2px;'> " +
              valuearray[1] +
              " " +
              valuearray[2] +
              "   <span name='closebutton[]' class='fa fa-close' onclick='removeButton(event)'></span></button>";
            document.getElementById("selectedborrowers").innerHTML += addnewbutton;

            var addnewoption = "<option value='" + valuearray[0] + "'> " + valuearray[1] + " " + valuearray[2] + "</option>";
            document.getElementById("groupleader").innerHTML += addnewoption;
          }
        };

        var saveaccount = document.getElementById("savebutton");
        saveaccount.addEventListener("click", saveGroupBorrower, false);

        var retrgroup = document.getElementById("retrievegroupbutton");
        retrgroup.addEventListener("click", retrieveGroupBorrower, false);
      }
    } else {
      hideLoader();
    }
    e.preventDefault();
    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

saveGroupBorrower = function (e) {
  if (!validateGroupBorrower()) {
    return;
  }
  var request = getAjaxObject();
  showLoader();
  request.open("POST", "scripts/groupborrowerscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;
      var splitresponse = respstr.split("|");
      respstr = splitresponse[0];
      if (respstr.trim() === "Group borrower created successfully" || respstr.trim() === "Update successful") {
        showResponse(request.responseText);
      } else {
        showResponse(request.responseText);
      }
    } else {
      hideLoader();
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Connection", "close");
  request.send(getGroupBorrowerParams());
  resetForm();
};

retrieveGroupBorrower = function (e) {
  if (document.getElementById("groupname").value.length < 1) {
    document.getElementById("groupname").style.borderColor = "red";
    return;
  }
  var params = "groupname=" + document.getElementById("groupname").value;
  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/retrievegroupborrower.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4) {
      if (request.status == 200) {
        hideLoader();
        if (request.responseText != null) {
          //maindiv.innerHTML = request.responseText;

          var userdata = JSON.parse(request.responseText);
          if (userdata["result"] === "SUCCESS") {
            document.getElementById("groupname").value = userdata["data"][0]["groupname"];
            var borrowers = userdata["data"][0]["borrowers"];
            var valuearray = borrowers.split("|");
            var addnewbutton = "";
            for (let i = 0; i < valuearray.length; i++) {
              addnewbutton +=
                "<button type='button' id='" +
                valuearray[i].split(" ")[0] +
                "' name='selectedborrowersbutton[]' class='selectedborrowersbutton' style='background-color:#0c82c9;color:#fff;border: 1px;border-radius:2px;'> " +
                valuearray[i].split(" ")[1] +
                " " +
                valuearray[i].split(" ")[2] +
                "   <span name='closebutton[]' class='fa fa-close' onclick='removeButton(event)'></span></button>";
            }
            document.getElementById("selectedborrowers").innerHTML = addnewbutton;

            var leader = document.getElementById("groupleader");
            leader.options.length = valuearray.length;
            leader.options[0].value = userdata["data"][0]["groupleader"];
            leader.options[0].innerHTML = userdata["data"][0]["groupleadername"];
            for (var i = 0; i < leader.options.length; i++) {
              let memberdata = valuearray[i].split(" ");
              if (userdata["data"][0]["groupleader"] == memberdata) {
                continue;
              }
              leader.options[i].value = memberdata[0];
              leader.options[i].innerHTML = memberdata[1] + " " + memberdata[2];
            }
            try {
              document.getElementById("groupleader").value = userdata["data"][0]["groupleader"];
              document.getElementById("collectorname").value = userdata["data"][0]["collectorname"];
              document.getElementById("meetingschedule").value = userdata["data"][0]["meetingschedule"];
              document.getElementById("description").value = userdata["data"][0]["description"];
            } catch (ex) {}
          }
        }
      } else {
        hideLoader();
      }
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

function validateGroupBorrower() {
  var flag = 1;
  var mssg = "";
  if (document.getElementById("groupname").value.length < 1) {
    mssg += "Group Name is Invalid <br />";
    flag = 0;
  }

  if (document.getElementById("selectborrowers").childNodes.length < 1) {
    mssg += "Select borrowers <br />";
    flag = 0;
  }

  if (flag == 0) {
    // document.getElementById("sysfootpanel").innerHTML = mssg;
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getGroupBorrowerParams() {
  var paramstr = new FormData();

  paramstr.append("groupname", document.getElementById("groupname").value);
  paramstr.append("location", document.getElementById("location").value);

  paramstr.append("collectorname", document.getElementById("collectorname").value);
  paramstr.append("description", document.getElementById("description").value);
  paramstr.append("meetingschedule", document.getElementById("meetingschedule").value);

  paramstr.append("groupleader", document.getElementById("groupleader").value);

  var borrowers = "";
  var selectedborrowers = document.querySelectorAll(".selectedborrowersbutton");

  selectedborrowers.forEach((borrower) => {
    borrowers += borrowers === "" ? borrower.id : "|" + borrower.id;
  });

  paramstr.append("selectedborrowers", borrowers);

  return paramstr;
}

async function openBorrowerGroupsDetail() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewgroupborrowers.php");
  var location = document.getElementById("location");
  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", openBorrowerGroupsReport, false);

  // var printdoc = document.getElementById("printbutton");
  // printdoc.addEventListener("click", printResult, false);

  // var exportdoc = document.getElementById("exportbutton");
  // exportdoc.addEventListener("click", (e) => {
  //   e.preventDefault();
  //   exportExcel("#resulttable", `GROUP_BORROWERS_${location.value}_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  // });
};

openBorrowerGroupsReport = function (e) {
  var maindiv = document.getElementById("sysmainpanel");
  var submaindiv = document.getElementById("resultdiv");
  // var printbutton = document.getElementById("printbutton");
  // var exportbutton = document.getElementById("exportbutton");
  var params =
    "groupname=" +
    document.getElementById("groupname").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value;

  var request = getAjaxObject();

  showLoader();
  request.open("POST", "scripts/viewborrowergroupsscript.php", true);
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      hideLoader();
      var respstr = request.responseText;

      submaindiv.style.visibility = "visible";
      submaindiv.innerHTML = request.responseText;
      // printbutton.style.visibility = "visible";
      // exportbutton.style.visibility = "visible";
    } else {
    }

    e.stopPropagation();
  };

  request.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  request.setRequestHeader("Content-length", params.length);
  request.setRequestHeader("Connection", "close");
  request.send(encodeURI(params));
};

exportBorrowerGroupsReport = function (e) {
  var params =
    "group=" +
    document.getElementById("group").value +
    "&location=" +
    document.getElementById("location").options[document.getElementById("location").selectedIndex].value;

  window.open("scripts/viewborrowergroupsexportscript.php?" + params, "_blank");
};

function getChecks() {
  let values = [];
  document.querySelectorAll(".form-check-input").forEach((checkbox) => {
    if (checkbox.checked) {
      if (!values.includes(checkbox.value)) {
        values.push(checkbox.value);
      }
    }
  });
  return values;
}

function validateBorrowerEmailParams() {
  var flag = 1;
  var mssg = "";
  var checked = 0;

  if (document.getElementById("subject").value.length < 1) {
    mssg += "Email subject is empty<br />";
    flag = 0;
  }

  if (document.getElementById("message").value.length < 1) {
    mssg += "Message is empty <br />";
    flag = 0;
  }

  document.querySelectorAll(".form-check-input").forEach((check) => {
    if (check.checked) {
      checked++;
    }
  });

  if (checked === 0) {
    mssg += "Please select a recipient <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function validateBorrowerSMSParams() {
  var flag = 1;
  var mssg = "";
  var checked = 0;

  if (document.getElementById("message").value.length < 1) {
    mssg += "Message is empty <br />";
    flag = 0;
  }

  document.querySelectorAll(".form-check-input").forEach((check) => {
    if (check.checked) {
      checked++;
    }
  });

  if (checked === 0) {
    mssg += "Please select a recipient <br />";
    flag = 0;
  }

  if (flag == 0) {
    toastr.error(mssg);
    return false;
  } else {
    return true;
  }
}

function getBorrowersEmailParams() {
  const params = new FormData();
  params.append("emails", getChecks());
  params.append("subject", document.querySelector("#subject").value);
  params.append("message", document.querySelector("#message").value);
  return params;
}

function getBorrowersSMSParams() {
  const params = new FormData();
  params.append("telephones", getChecks());
  params.append("message", document.querySelector("#message").value);
  return params;
}

function selectAll() {
  document.querySelectorAll(".form-check-input").forEach((checkbox) => (checkbox.checked = true));
}

function checkTab(target) {
  document.querySelectorAll(target).forEach((checkbox) => (checkbox.checked = true));
}

function resetTab(target) {
  document.querySelectorAll(target).forEach((checkbox) => (checkbox.checked = false));
}

async function openBorrowerEmail() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("borrowersemail.php");
  const selectall = document.getElementById("selectall");
  const resetall = document.getElementById("reset");
  const sendbtn = document.getElementById("send");
  const companyselect = document.getElementById("companyselect");
  const companyreset = document.getElementById("companyreset");
  const individualreset = document.getElementById("individualreset");
  const individualselect = document.getElementById("individualselect");
  const groupselect = document.getElementById("groupselect");
  const groupreset = document.getElementById("groupreset");

  $("#myTab a").on("click", function (e) {
    e.preventDefault();
    $(this).tab("show");
  });

  function reset() {
    document.querySelectorAll(".form-check-input").forEach((checkbox) => (checkbox.checked = false));
    document.querySelector("#subject").value = "";
    document.querySelector("#message").value = "";
  }

  selectall.addEventListener("change", (e) => {
    e.preventDefault();
    if (e.target.checked) {
      selectAll();
    }
  });
  resetall.addEventListener("click", (e) => {
    e.preventDefault();
    reset();
  });

  companyselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#company .form-check-input");
  });
  companyreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#company .form-check-input");
  });

  individualselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#individual .form-check-input");
  });
  individualreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#individual .form-check-input");
  });

  groupselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#group .form-check-input");
  });
  groupreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#group .form-check-input");
  });

  sendbtn.addEventListener("click", (e) => {
    e.preventDefault();
    sendBorrowersEmail();
  });
}

async function sendBorrowersEmail() {
  if (!validateBorrowerEmailParams()) return;
  const result = await httpRequest("scripts/sendgroupemail.php", getBorrowersEmailParams());
  showResponse(result);
}

async function sendBorrowersSMS() {
  if (!validateBorrowerSMSParams()) return;
  const result = await httpRequest("scripts/sendgroupsms.php", getBorrowersSMSParams());
  showResponse(result);
}

async function openBorrowerSMS() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("borrowerssms.php");
  const selectall = document.getElementById("selectall");
  const resetall = document.getElementById("reset");
  const sendbtn = document.getElementById("send");
  const companyselect = document.getElementById("companyselect");
  const companyreset = document.getElementById("companyreset");
  const individualreset = document.getElementById("individualreset");
  const individualselect = document.getElementById("individualselect");
  const groupselect = document.getElementById("groupselect");
  const groupreset = document.getElementById("groupreset");

  $("#myTab a").on("click", function (e) {
    e.preventDefault();
    $(this).tab("show");
  });

  function reset() {
    document.querySelectorAll(".form-check-input").forEach((checkbox) => (checkbox.checked = false));
    document.querySelector("#message").value = "";
  }

  selectall.addEventListener("change", (e) => {
    e.preventDefault();
    if (e.target.checked) {
      selectAll();
    }
  });
  resetall.addEventListener("click", (e) => {
    e.preventDefault();
    reset();
  });

  companyselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#company .form-check-input");
  });
  companyreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#company .form-check-input");
  });

  individualselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#individual .form-check-input");
  });
  individualreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#individual .form-check-input");
  });

  groupselect.addEventListener("click", (e) => {
    e.preventDefault();
    checkTab("#group .form-check-input");
  });
  groupreset.addEventListener("click", (e) => {
    e.preventDefault();
    resetTab("#group .form-check-input");
  });

  sendbtn.addEventListener("click", (e) => {
    e.preventDefault();
    sendBorrowersSMS();
  });
}

async function openCorperateBorrowers() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("viewcorperateborrowers.php");
  var location = document.getElementById("location");
  var saveaccount = document.getElementById("savebutton");
  saveaccount.addEventListener("click", openCorperateBorrowersReport, false);

  var printdoc = document.getElementById("printbutton");
  printdoc.addEventListener("click", printResult, false);

  var exportdoc = document.getElementById("exportbutton");
  exportdoc.addEventListener("click", (e) => {
    e.preventDefault();
    exportExcel("#resulttable", `CORPORATE_BORROWERS_${location.value}_${new Date().toLocaleString().split(",")[0].replace(/["/"]/g, "_")}`);
  });
}

async function openCorperateBorrowersReport() {
  const params = new FormData();
  params.append("bvn", document.getElementById("bvn").value);
  params.append("location", document.getElementById("location").options[document.getElementById("location").selectedIndex].value);
  const submaindiv = document.getElementById("resultdiv");

  submaindiv.innerHTML = await httpRequest("scripts/viewcorperateborrowersscript.php", params);
  submaindiv.style.visibility = "visible";
  // document.getElementById("printbutton").style.visibility = "visible";
  // document.getElementById("exportbutton").style.visibility = "visible";
}

async function openBorrowerLoanDetail() {
  document.getElementById("sysmainpanel").innerHTML = await httpRequest("borrowerloandetail.php");

  document.getElementById("borrower_search_text").addEventListener("input", (e) => {
    let searchterm = e.target.value;
    let borrowers = document.querySelectorAll(".borrower-title");
    if (e.target.value.trim() == "") {
      borrowers.forEach((borrower) => {
        borrower.parentElement.parentElement.parentElement.classList.remove("hide");
      });
    } else {
      borrowers.forEach((borrower) => {
        if (borrower.innerText.toLowerCase().includes(searchterm.toLowerCase())) {
          borrower.parentElement.parentElement.parentElement.classList.remove("hide");
        } else {
          borrower.parentElement.parentElement.parentElement.classList.add("hide");
        }
      });
    }
  });
}

function toggleBorrowerList() {
  document.querySelector("#borrower-list").classList.toggle("open");
}
async function displayBorrowerDetail(id) {
  toggleBorrowerList();
  const param = new FormData();
  param.append("borrowerid", id);
  document.getElementById("detail-area").innerHTML = await httpRequest("scripts/displayborrowersdetail.php", param);
}

async function displayBorrowerLoanDetail(id) {
  toggleBorrowerList();
  const param = new FormData();
  param.append("borrowerid", id);
  document.getElementById("detail-area").innerHTML = await httpRequest("scripts/displayborrowerloandetails.php", param);
}

var newborrowers = document.getElementById("addborrowers");
if (newborrowers) newborrowers.addEventListener("click", openBorrowers, false);

var newborrowergroup = document.getElementById("addborrowergroup");
if (newborrowergroup) newborrowergroup.addEventListener("click", openBorrowerGroup, false);

var newviewborrowers = document.getElementById("viewborrowers");
if (newviewborrowers) newviewborrowers.addEventListener("click", openBorrowersDetail, false);

var viewcorperateborrowers = document.getElementById("viewcorperateborrowers");
if (viewcorperateborrowers) viewcorperateborrowers.addEventListener("click", openCorperateBorrowers, false);

var newviewborrowergroups = document.getElementById("viewborrowergroup");
if (newviewborrowergroups) newviewborrowergroups.addEventListener("click", openBorrowerGroupsDetail, false);

var emailtoallborrowers = document.getElementById("emailtoallborrowers");
if (emailtoallborrowers) emailtoallborrowers.addEventListener("click", openBorrowerEmail, false);

var smstoallborrowers = document.getElementById("smstoallborrowers");
if (smstoallborrowers) smstoallborrowers.addEventListener("click", openBorrowerSMS, false);

const borrowerloandetail = document.getElementById("borrowerloandetail");
if (borrowerloandetail) borrowerloandetail.addEventListener("click", openBorrowerLoanDetail, false);